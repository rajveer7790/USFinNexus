import assert from 'node:assert/strict';
import test from 'node:test';
import { auditDiscovery } from './discovery-audit.mjs';

const host = 'https://usfinnexus.com';
const originFiles = ['blog', 'calculators', 'pages'].map(x => `sitemap-${x}.xml`);
const routes = ['/blog/test', '/calculators/test', '/'];
const loc = (root, entry, urls) => `<${root}>${urls.map(url => `<${entry}><loc>${url}</loc></${entry}>`).join('')}</${root}>`;
const urlset = (...urls) => loc('urlset', 'url', urls);
const fixture = () => {
  const pages = new Map(routes.map(route => [route, {canonical: host + route, noindex:false}]));
  const files = new Map(originFiles.map((name, i) => [name, urlset(host + routes[i])]));
  files.set('sitemap.xml', urlset(...routes.map(route => host + route)));
  files.set('sitemap-index.xml', loc('sitemapindex', 'sitemap', originFiles.map(file => host + '/' + file)));
  files.set('robots.txt', 'User-agent: *\r\nSitemap: ' + host + '/sitemap-index.xml\r\n');
  for (const file of ['llms.txt','llms-full.txt']) files.set(file, '# USFinNexus\n');
  return {pages, files, check: () => auditDiscovery(name => files.get(name), pages)};
};

test('accepts matching primary, index, and child sitemaps', () => assert.deepEqual(fixture().check(), []));
test('accepts a bare canonical origin on the home page', () => {
  const {pages, check} = fixture();
  pages.get('/').canonical = host;
  assert.deepEqual(check(), []);
});
test('missing primary sitemap or discovery artifact cannot pass', () => {
  const {files, check} = fixture();
  files.delete('sitemap.xml');
  files.delete('llms-full.txt');
  assert.ok(check().some(x => x.file === 'sitemap.xml' && x.issue === 'missing file'));
  assert.ok(check().some(x => x.file === 'llms-full.txt'));
});
test('rejects duplicate, noncanonical, noindex, and misplaced sitemap entries', () => {
  const {files, pages, check} = fixture();
  pages.get('/blog/test').noindex = true;
  pages.get('/calculators/test').canonical = host + '/different';
  files.set('sitemap-calculators.xml', urlset(host + '/blog/test', host + '/blog/test', host + '/calculators/test', 'http://www.usfinnexus.com/'));
  const issues = check().map(x => x.issue);
  for (const expected of ['duplicate location', 'location also present in another child sitemap',
    'noncanonical origin or URL format', 'location is noindex', 'page canonical does not match location',
    'location assigned to wrong segment']) assert.ok(issues.includes(expected), expected);
});
test('reports missing child and missing robots index directive', () => {
  const {files, check} = fixture();
  files.delete('sitemap-blog.xml');
  files.set('sitemap-index.xml', loc('sitemapindex','sitemap', [host + '/sitemap-pages.xml']));
  files.set('robots.txt','User-agent: *');
  const issues = check().map(x => x.issue);
  assert.ok(issues.includes('missing child sitemap'));
  assert.ok(issues.includes('primary location missing from children'));
  assert.ok(issues.includes('missing sitemap index directive'));
});
