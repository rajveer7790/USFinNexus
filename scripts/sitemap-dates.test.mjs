import test from 'node:test';
import assert from 'node:assert/strict';
import { renderedModificationDate, reconcileSitemapDates } from './sitemap-dates.mjs';

const url = 'https://usfinnexus.com/calculators/test';
const today = '2027-01-01';
const schema = (date, target = url, type = 'WebPage') => '<script type="application/ld+json">' + JSON.stringify({'@type':type,url:target,dateModified:date}) + '</script>';
const sitemap = (date) => '<urlset><url><loc>' + url + '</loc>' + (date ? '<lastmod>' + date + '</lastmod>' : '') + '<priority>0.8</priority></url></urlset>';
test('explicit route schema fills missing date and replaces stale date', () => {
  for (const prior of [undefined, '2026-12-19']) {
    const r = reconcileSitemapDates(sitemap(prior), () => schema('2026-12-30'), today);
    assert.match(r.xml, /<lastmod>2026-12-30T00:00:00\.000Z<\/lastmod>/);
    assert.match(r.xml, /<priority>0\.8<\/priority>/);
    assert.equal(r.changed.length, 1);
  }
});
test('unchanged repeat builds and genuinely undated routes are stable', () => {
  const noDate = sitemap();
  assert.equal(reconcileSitemapDates(noDate, () => '', today).xml, noDate);
  assert.equal(reconcileSitemapDates(sitemap('2026-12-30'), () => schema('2026-12-30'), today).changed.length, 0);
  const r = reconcileSitemapDates(noDate, () => schema('2026-12-30'), today);
  assert.equal(reconcileSitemapDates(r.xml, () => schema('2026-12-30'), '2027-01-02').xml, r.xml);
});
test('only canonical route-level schema can determine date', () => {
  assert.equal(renderedModificationDate(schema('2026-12-30', 'https://usfinnexus.com/elsewhere') + schema('2026-12-30', url, 'Organization'), url, today), undefined);
  assert.equal(renderedModificationDate(schema('2026-12-31', url, 'BlogPosting'), url, today), '2026-12-31');
});
test('no invented, invalid, future, conflicting or downgraded date', () => {
  for (const invalid of ['2026-02-30','2027-01-02','not a date','2026-12-32']) assert.throws(() => renderedModificationDate(schema(invalid), url, today));
  assert.throws(() => renderedModificationDate(schema('2026-12-29') + schema('2026-12-30'), url, today), /Conflicting/);
  assert.throws(() => reconcileSitemapDates(sitemap('2026-12-31'), () => schema('2026-12-30'), today), /Review newer/);
});
