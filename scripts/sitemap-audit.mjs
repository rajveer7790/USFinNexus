const origin = 'https://usfinnexus.com';
const shardFiles = ['sitemap-blog.xml', 'sitemap-calculators.xml', 'sitemap-pages.xml'];

export function auditSitemapFiles(read) {
  const issues = [];
  const getLocations = (file, root) => {
    const xml = read(file);
    if (!xml) { issues.push({ file, issue: 'missing' }); return []; }
    if (!new RegExp(`<${root}(?:\\s|>)`).test(xml) || !xml.includes(`</${root}>`)) {
      issues.push({ file, issue: 'wrong-xml-root' }); return [];
    }
    const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url.trim().replaceAll('&amp;', '&'));
    if (!urls.length) issues.push({ file, issue: 'empty' });
    const seen = new Set();
    for (const url of urls) {
      try {
        const parsed = new URL(url);
        if (url !== origin + parsed.pathname || (parsed.pathname !== '/' && parsed.pathname.endsWith('/'))) {
          issues.push({ file, issue: 'noncanonical-url', url });
        }
      } catch { issues.push({ file, issue: 'invalid-url', url }); }
      if (seen.has(url)) issues.push({ file, issue: 'duplicate', url });
      seen.add(url);
    }
    return urls;
  };

  const getDates = file => new Map([...(read(file) || '').matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, entry]) => [
    entry.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim().replaceAll('&amp;', '&'),
    entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim() || null,
  ]));
  const flat = new Set(getLocations('sitemap.xml', 'urlset'));
  const flatDates = getDates('sitemap.xml');
  const index = new Set(getLocations('sitemap-index.xml', 'sitemapindex'));
  const expected = new Set(shardFiles.map(file => `${origin}/${file}`));
  for (const url of expected) if (!index.has(url)) issues.push({ issue: 'missing-index-child', url });
  for (const url of index) if (!expected.has(url)) issues.push({ issue: 'unexpected-index-child', url });

  const shards = new Map();
  for (const file of shardFiles) {
    const dates = getDates(file);
    for (const url of new Set(getLocations(file, 'urlset'))) {
      const expectedFile = url.startsWith(origin + '/blog/') ? 'sitemap-blog.xml'
        : url.startsWith(origin + '/calculators/') ? 'sitemap-calculators.xml' : 'sitemap-pages.xml';
      if (file !== expectedFile) issues.push({ file, issue: 'wrong-segment', url });
      if (shards.has(url)) issues.push({ file, issue: 'overlapping-segments', url, prior: shards.get(url) });
      shards.set(url, file);
      if (!flat.has(url)) issues.push({ file, issue: 'absent-from-primary', url });
      else if ((flatDates.get(url) || null) !== (dates.get(url) || null)) issues.push({ file, issue: 'lastmod-mismatch', url });
    }
  }
  for (const url of flat) if (!shards.has(url)) issues.push({ issue: 'absent-from-segments', url });
  return issues;
}
