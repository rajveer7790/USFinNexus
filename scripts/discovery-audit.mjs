const ORIGIN = 'https://usfinnexus.com';
const SEGMENTS = ['blog', 'calculators', 'pages'];
const PRIMARY = 'sitemap.xml';
const INDEX = 'sitemap-index.xml';
const childName = (segment) => `sitemap-${segment}.xml`;
const segmentFor = (pathname) =>
  pathname.startsWith('/blog/') ? 'blog' : pathname.startsWith('/calculators/') ? 'calculators' : 'pages';
const pathnameCanonical = (canonical, pathname) =>
  pathname === '/' && canonical === ORIGIN ? `${ORIGIN}/` : canonical;
const decodeXml = (value) => value.replace(/&(amp|lt|gt|quot|apos);/g,
  (_, name) => ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" })[name]);

export function auditDiscovery(read, pages) {
  const issues = [];
  const add = (file, issue, url) => issues.push({ file, issue, ...(url === undefined ? {} : { url }) });
  function locations(file, root) {
    const xml = read(file);
    if (xml === undefined) { add(file, 'missing file'); return new Set(); }
    if (!new RegExp(`<${root}\\b[^>]*>[\\s\\S]*<\\/${root}>`).test(xml)) {
      add(file, `expected ${root}`);
      return new Set();
    }
    const values = new Set();
    for (const [, raw] of xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)) {
      const url = decodeXml(raw);
      if (values.has(url)) add(file, 'duplicate location', url);
      values.add(url);
    }
    if (values.size === 0) add(file, 'empty sitemap');
    return values;
  }
  const primary = locations(PRIMARY, 'urlset');
  const index = locations(INDEX, 'sitemapindex');
  const expected = new Set(SEGMENTS.map((segment) => `${ORIGIN}/${childName(segment)}`));
  for (const url of expected) if (!index.has(url)) add(INDEX, 'missing child sitemap', url);
  for (const url of index) if (!expected.has(url)) add(INDEX, 'unexpected child sitemap', url);

  function validatePage(file, loc) {
    let url;
    try { url = new URL(loc); } catch { add(file, 'invalid location', loc); return; }
    if (loc !== `${ORIGIN}${url.pathname}`) { add(file, 'noncanonical origin or URL format', loc); return; }
    const page = pages.get(url.pathname);
    if (!page) add(file, 'location has no exported canonical page', loc);
    else {
      // A bare origin and its slash form are equivalent for the home page.
      const canonical = pathnameCanonical(page.canonical, url.pathname);
      if (canonical !== loc) add(file, 'page canonical does not match location', loc);
      if (page.noindex) add(file, 'location is noindex', loc);
    }
    return url.pathname;
  }
  for (const loc of primary) validatePage(PRIMARY, loc);
  const seen = new Set();
  for (const segment of SEGMENTS) {
    const file = childName(segment);
    for (const loc of locations(file, 'urlset')) {
      const pathname = validatePage(file, loc);
      if (pathname && segmentFor(pathname) !== segment) add(file, 'location assigned to wrong segment', loc);
      if (!primary.has(loc)) add(file, 'location not present in primary sitemap', loc);
      if (seen.has(loc)) add(file, 'location also present in another child sitemap', loc);
      seen.add(loc);
    }
  }
  for (const loc of primary) if (!seen.has(loc)) add(INDEX, 'primary location missing from children', loc);
  const robots = read('robots.txt');
  if (!robots?.split(/\r?\n/).some((line) => line.trim() === `Sitemap: ${ORIGIN}/${INDEX}`)) {
    add('robots.txt', 'missing sitemap index directive');
  }
  for (const file of ['llms.txt', 'llms-full.txt']) {
    if (!read(file)?.trim()) add(file, 'missing or empty discovery file');
  }
  return issues;
}
