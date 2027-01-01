// The final static HTML is the source of reviewed dateModified values.
// Never use file mtimes or the current build date to make a page look fresh.
const editorialTypes = new Set(['WebPage', 'Article', 'BlogPosting', 'NewsArticle']);

function calendarDate(value, today) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new Error('Expected an explicit ISO calendar date: ' + value);
  }
  const d = new Date(value + 'T00:00:00.000Z');
  if (!Number.isFinite(d.getTime()) || d.toISOString().slice(0,10) !== value || value > today) {
    throw new Error('Invalid or future modification date: ' + value);
  }
  return value;
}

export function renderedModificationDate(html, url, today) {
  const dates = new Set();
  for (const match of html.matchAll(/<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    const parsed = JSON.parse(match[1]);
    // The site's route-level schemas are top-level objects. Do not pick up
    // dates from an unrelated publisher, nested entity or referenced URL.
    const items = Array.isArray(parsed) ? parsed : [parsed];
    for (const item of items) {
      if (item && item.url === url && editorialTypes.has(item['@type']) && item.dateModified !== undefined) {
        dates.add(calendarDate(item.dateModified, today));
      }
    }
  }
  if (dates.size > 1) throw new Error('Conflicting route-level dates: ' + url);
  return [...dates][0];
}

export function reconcileSitemapDates(xml, readHtml, today = new Date().toISOString().slice(0,10)) {
  const changed = [];
  const result = xml.replace(/<url>([\s\S]*?)<\/url>/g, (entry) => {
    const loc = entry.match(/<loc>([^<]+)<\/loc>/)?.[1];
    if (!loc) throw new Error('Sitemap entry has no location');
    const html = readHtml(loc);
    const previous = entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
    if (previous) calendarDate(previous.slice(0,10), today);
    const modified = renderedModificationDate(html, loc, today);
    if (!modified || previous?.slice(0,10) === modified) return entry;
    // A newer prior signal may indicate an editorial date was not updated.
    // Fail rather than quietly replacing it with an older schema date.
    if (previous && previous.slice(0,10) > modified) {
      throw new Error('Review newer sitemap date vs schema: ' + loc + ' ' + previous + ' > ' + modified);
    }
    changed.push({ url: loc, previous: previous || null, modified });
    const date = '<lastmod>' + modified + 'T00:00:00.000Z</lastmod>';
    return previous ? entry.replace(/<lastmod>[^<]+<\/lastmod>/, date) : entry.replace('</loc>', '</loc>' + date);
  });
  return { xml: result, changed };
}
