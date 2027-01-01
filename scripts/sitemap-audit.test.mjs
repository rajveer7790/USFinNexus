import test from 'node:test';
import assert from 'node:assert/strict';
import { auditSitemapFiles } from './sitemap-audit.mjs';

const base = 'https://usfinnexus.com';
const doc = (root, urls) => `<${root}>${urls.map(url => `<loc>${url}</loc>`).join('')}</${root}>`;
const files = ['sitemap-blog.xml', 'sitemap-calculators.xml', 'sitemap-pages.xml'];
const urls = [base + '/blog/a', base + '/calculators/a', base + '/'];
const good = () => ({
  'sitemap.xml': doc('urlset', urls),
  'sitemap-index.xml': doc('sitemapindex', files.map(file => base + '/' + file)),
  ...Object.fromEntries(files.map((file, i) => [file, doc('urlset', [urls[i]])])),
});
const audit = (f) => auditSitemapFiles(file => f[file]);
test('valid complete partition passes', () => assert.deepEqual(audit(good()), []));
test('missing flat sitemap or child cannot pass silently', () => {
  const f = good(); delete f['sitemap.xml']; delete f['sitemap-pages.xml'];
  assert.equal(audit(f).filter(x => x.issue === 'missing').length, 2);
});
test('catch host, protocol, duplicate URL and missing index child', () => {
  const f = good();
  f['sitemap.xml'] = doc('urlset', [...urls, urls[0], 'http://www.usfinnexus.com/foo']);
  f['sitemap-index.xml'] = doc('sitemapindex', [base + '/' + files[0]]);
  const issues = audit(f).map(x => x.issue);
  for (const key of ['noncanonical-url','duplicate','missing-index-child','absent-from-segments']) assert.ok(issues.includes(key));
});
test('catch wrong segment, overlap and stale child entries', () => {
  const f = good();
  f[files[1]] = doc('urlset', [urls[0], base + '/calculators/old']);
  const issues = audit(f).map(x => x.issue);
  for (const key of ['wrong-segment','overlapping-segments','absent-from-primary','absent-from-segments']) assert.ok(issues.includes(key));
});

test('flat and child sitemap date drift is detected', () => {
  const f = good();
  const entry = (url, date) => '<url><loc>' + url + '</loc><lastmod>' + date + '</lastmod></url>';
  f['sitemap.xml'] = '<urlset>' + entry(urls[0], '2026-12-31') + entry(urls[1], '2026-12-30') + entry(urls[2], '2026-12-01') + '</urlset>';
  f[files[0]] = '<urlset>' + entry(urls[0], '2026-12-30') + '</urlset>';
  assert.ok(audit(f).some(x => x.issue === 'lastmod-mismatch' && x.url === urls[0]));
});
