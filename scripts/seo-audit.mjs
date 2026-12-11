import fs from 'node:fs';
import path from 'node:path';
import { auditDiscovery } from './discovery-audit.mjs';
import { auditSitemapFiles } from './sitemap-audit.mjs';

const outDir = path.resolve('out');
if (!fs.existsSync(outDir)) {
  console.error('Missing out/. Run npm run build first.');
  process.exit(2);
}

const htmlFiles = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
};
walk(outDir);

const routeFor = (file) => {
  const rel = path.relative(outDir, file).replaceAll(path.sep, '/');
  if (rel === 'index.html') return '/';
  return `/${rel.replace(/\/index\.html$/, '').replace(/\.html$/, '')}`;
};

const redirectsPath = path.resolve('public/_redirects');
const redirectSources = new Set(fs.existsSync(redirectsPath)
  ? fs.readFileSync(redirectsPath, 'utf8').split(/\r?\n/).map((line) => line.trim()).filter((line) => line && !line.startsWith('#')).map((line) => line.split(/\s+/)[0])
  : []);
const permanentAliases = new Set(fs.existsSync(redirectsPath)
  ? fs.readFileSync(redirectsPath, 'utf8').split(/\r?\n/).map(line => line.trim().split(/\s+/))
    .filter(([source, target, status]) => source?.startsWith('/') && target?.startsWith('/') && status === '301' && !source.includes('*'))
    .map(([source]) => source)
  : []);
const routeFiles = new Map(htmlFiles.map((file) => [routeFor(file), file]).filter(([route]) => !redirectSources.has(route)));
const decodeEntities = (value) => value
  .replaceAll('&amp;', '&')
  .replaceAll('&quot;', '"')
  .replaceAll('&#39;', "'")
  .replaceAll('&lt;', '<')
  .replaceAll('&gt;', '>');
const normalizeInternal = (href) => {
  try {
    const url = new URL(href, 'https://usfinnexus.com');
    if (url.hostname !== 'usfinnexus.com' && url.hostname !== 'www.usfinnexus.com') return null;
    let pathname = url.pathname.replace(/\/$/, '') || '/';
    return pathname;
  } catch {
    return null;
  }
};

const findings = {
  pages: routeFiles.size,
  missingTitle: [],
  emptyHtml: [],
  longTitles: [],
  titleLikelyClipped: [],
  missingDescription: [],
  missingOpenGraphImage: [],
  brokenOpenGraphImages: [],
  h1NotOne: [],
  missingCanonical: [],
  canonicalMismatch: [],
  duplicateH1Title: [],
  matchingTitleAndH1: [],
  lowTextHtmlRatio: [],
  thinBody: [],
  missingSourceLink: [],
  brokenInternalLinks: [],
  brokenInternalImages: [],
  invalidApplicationSchema: [],
  duplicateFaqSchema: [],
  sitemapBadUrls: [],
  sitemapFileIssues: [],
  sitemapCanonicalMismatches: [],
  sitemapNoindex: [],
  discoveryIssues: [],
  notFoundRobotsIssues: [],
  redirectedInternalLinks: [],
  missingPriorityLinks: [],
  oneIncomingInternalLink: [],
  depthOver3: [],
  missingHstsRule: [],
};

const pageInfo = new Map();
const headingRoutes = new Map();
const titleRoutes = new Map();
const editorialRoute = (route) => /^\/(?:blog|articles|guides)\//.test(route);
const htmlText = (value) => decodeEntities(value
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/\s+/g, ' ')
  .trim());
const wordCount = (value) => htmlText(value).split(/\s+/).filter(Boolean).length;
const metaContent = (html, key, attribute) => html.match(new RegExp(`<meta[^>]+${attribute}=["']${key}["'][^>]+content=["']([^"']+)`, 'i'))?.[1]
  || html.match(new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+${attribute}=["']${key}["']`, 'i'))?.[1];

for (const file of routeFiles.values()) {
  const html = fs.readFileSync(file, 'utf8');
  const route = routeFor(file);
  if (html.trim().length === 0) {
    findings.emptyHtml.push(route);
    continue;
  }
  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.replace(/<[^>]+>/g, '').trim();
  if (!title) findings.missingTitle.push(route);
  else if (decodeEntities(title).length > 75) findings.longTitles.push({ route, length: decodeEntities(title).length, title: decodeEntities(title) });
  if (title && decodeEntities(title).length > 60) findings.titleLikelyClipped.push({ route, length: decodeEntities(title).length, title: decodeEntities(title) });
  if (!/<meta[^>]+name=["']description["'][^>]+content=["'][^"']+/i.test(html) &&
      !/<meta[^>]+content=["'][^"']+["'][^>]+name=["']description["']/i.test(html)) {
    findings.missingDescription.push(route);
  }
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  if (h1Count !== 1) findings.h1NotOne.push({ route, count: h1Count });
  const h1 = decodeEntities(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() || '');
  const canonical = decodeEntities(html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)/i)?.[1] || html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical/i)?.[1] || '');
  if (route !== '/404' && !canonical) findings.missingCanonical.push(route);
  else if (route !== '/404' && normalizeInternal(canonical) !== route) findings.canonicalMismatch.push({ route, canonical });
  const normalizeText = (value) => value.toLowerCase().replace(/\s*[|—–-]\s*usfinnexus.*$/, '').replace(/[^a-z0-9]+/g, ' ').trim();
  // A matching title and H1 on one page is normal. Detect duplicates across
  // canonical routes instead of requiring artificial wording differences.
  if (title && h1 && normalizeText(decodeEntities(title)) === normalizeText(h1)) findings.matchingTitleAndH1.push({ route, title: decodeEntities(title), h1 });
  for (const [map, value] of [[headingRoutes, h1], [titleRoutes, title && decodeEntities(title)]]) {
    if (value && route !== '/404') map.set(normalizeText(value), [...(map.get(normalizeText(value)) || []), route]);
  }
  const body = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] || html;
  const textChars = htmlText(body).length;
  const ratio = html.length ? Math.round((textChars / html.length) * 10000) / 100 : 0;
  if (ratio < 10) findings.lowTextHtmlRatio.push({ route, ratio, textChars, htmlBytes: html.length });

  const mainContent = html.match(/<main\b[^>]*\bid=["']main-content["'][^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
  const mainWords = wordCount(mainContent);
  if (editorialRoute(route) && mainWords < 500) findings.thinBody.push({ route, words: mainWords });

  const ogImage = metaContent(html, 'og:image', 'property');
  if (!ogImage) findings.missingOpenGraphImage.push(route);
  else if (!/^https?:\/\//i.test(ogImage) && !fs.existsSync(path.join(outDir, ogImage.replace(/^\//, '').split(/[?#]/)[0]))) {
    findings.brokenOpenGraphImages.push({ route, image: ogImage });
  } else if (/^https?:\/\/usfinnexus\.com\//i.test(ogImage)) {
    const asset = new URL(ogImage).pathname.replace(/^\//, '');
    if (!fs.existsSync(path.join(outDir, asset))) findings.brokenOpenGraphImages.push({ route, image: ogImage });
  }
  if (editorialRoute(route) && ![...html.matchAll(/<a\b[^>]*href=["']([^"']+)["']/gi)].some(([, href]) => /^https:\/\/(?!usfinnexus\.com)/i.test(href))) {
    findings.missingSourceLink.push(route);
  }

  const targets = new Set();
  const mainTargets = new Set();
  const main = html.match(/<main\b[^>]*\bid=["']main-content["'][^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
  for (const [, href] of main.matchAll(/<a\b[^>]*href=["']([^"']+)["']/gi)) {
    if (!href.startsWith('#')) {
      const target = normalizeInternal(href);
      if (target) mainTargets.add(target);
    }
  }
  for (const match of html.matchAll(/<a\b[^>]*href=["']([^"']+)["']/gi)) {
    const href = match[1];
    if (/^(#|mailto:|tel:|javascript:)/i.test(href)) continue;
    const target = normalizeInternal(href);
    if (target) targets.add(target);
    if (target && permanentAliases.has(target)) findings.redirectedInternalLinks.push({ route, href, target });
    if (target && !routeFiles.has(target) && !fs.existsSync(path.join(outDir, target.slice(1)))) {
      findings.brokenInternalLinks.push({ route, href, target });
    }
  }
  const robots = [...html.matchAll(/<meta\b[^>]*>/gi)].flatMap(([meta]) => {
    const name = meta.match(/\bname=["']([^"']+)["']/i)?.[1]?.toLowerCase();
    const content = meta.match(/\bcontent=["']([^"']+)["']/i)?.[1]?.toLowerCase();
    return ['robots', 'googlebot'].includes(name) && content ? content.split(/[\s,]+/) : [];
  });
  const noindex = robots.includes('noindex') || robots.includes('none');
  if (route === '/404') {
    if (!noindex) findings.notFoundRobotsIssues.push('404 page lacks noindex');
    if (robots.includes('index') || robots.includes('all')) findings.notFoundRobotsIssues.push('404 page explicitly permits indexing');
  }
  pageInfo.set(route, { canonical, targets, mainTargets, noindex });
  for (const match of html.matchAll(/<img\b[^>]*src=["']([^"']+)["']/gi)) {
    const src = match[1];
    if (/^(https?:|data:|blob:)/i.test(src)) continue;
    const asset = src.split(/[?#]/)[0].replace(/^\//, '');
    if (asset && !fs.existsSync(path.join(outDir, asset))) findings.brokenInternalImages.push({ route, src });
  }
  let faqSchemaCount = 0;
  for (const match of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const data = JSON.parse(match[1].replaceAll('&quot;', '"').replaceAll('&amp;', '&'));
      const nodes = Array.isArray(data) ? data : data['@graph'] || [data];
      for (const node of nodes) {
        if (node?.['@type'] === 'FAQPage') faqSchemaCount++;
        if (!['WebApplication', 'SoftwareApplication'].includes(node?.['@type'])) continue;
        const missing = ['name', 'description', 'url', 'applicationCategory', 'operatingSystem', 'offers']
          .filter((key) => !node[key]);
        if (node.offers && (node.offers.price === undefined || !node.offers.priceCurrency)) missing.push('offers.price/priceCurrency');
        if (missing.length) findings.invalidApplicationSchema.push({ route, missing });
      }
    } catch {
      findings.invalidApplicationSchema.push({ route, missing: ['valid JSON-LD'] });
    }
  }
  if (faqSchemaCount > 1) findings.duplicateFaqSchema.push({ route, count: faqSchemaCount });
}

for (const [kind, groups] of [['h1', headingRoutes], ['title', titleRoutes]]) {
  for (const [text, routes] of groups) if (routes.length > 1) findings.duplicateH1Title.push({ kind, text, routes });
}
const sitemapPath = path.join(outDir, 'sitemap.xml');
if (fs.existsSync(sitemapPath)) {
  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const target = normalizeInternal(loc);
    if (!target || !routeFiles.has(target)) findings.sitemapBadUrls.push(loc);
    else if (pageInfo.get(target)?.canonical && normalizeInternal(pageInfo.get(target).canonical) !== target) findings.sitemapCanonicalMismatches.push({ loc, canonical: pageInfo.get(target).canonical });
    if (target && pageInfo.get(target)?.noindex) findings.sitemapNoindex.push(loc);
  }
}

findings.sitemapFileIssues = auditSitemapFiles(file => {
  const full = path.join(outDir, file);
  return fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : undefined;
});

findings.discoveryIssues = auditDiscovery(file => {
  const full = path.join(outDir, file);
  return fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : undefined;
}, pageInfo);

const priorityLinks = [
  ['/calculators', '/calculators/paycheck'],
  ['/calculators/income-tax', '/calculators/paycheck'],
  ['/calculators/budget', '/calculators/paycheck'],
  ['/blog/tax-withholding-w4-2026', '/calculators/paycheck'],
  ['/calculators/paycheck', '/blog/tax-withholding-w4-2026'],
  ['/blog/rent-vs-buy-calculator-2026-housing-market', '/calculators/rent-vs-buy'],
  ['/blog/debt-payoff-avalanche-vs-snowball-method', '/calculators/debt-payoff'],
  ['/blog/credit-card-payoff-calculator-strategies', '/calculators/credit-card'],
  ['/blog/va-loan-benefits-2026-military-guide', '/calculators/va'],
  ['/blog/heloc-vs-home-equity-loan-2026', '/calculators/heloc'],
];
for (const [source, target] of priorityLinks) {
  if (!pageInfo.get(source)?.mainTargets.has(target) || !pageInfo.has(target) || permanentAliases.has(target)) {
    findings.missingPriorityLinks.push({ source, target });
  }
}

const incoming = new Map([...routeFiles.keys()].map((route) => [route, 0]));
for (const { targets } of pageInfo.values()) for (const target of targets) if (incoming.has(target)) incoming.set(target, incoming.get(target) + 1);
findings.oneIncomingInternalLink = [...incoming].filter(([route, count]) => route !== '/' && route !== '/404' && count <= 1).map(([route, count]) => ({ route, count }));
const depth = new Map([['/', 0]]);
const queue = ['/'];
while (queue.length) {
  const route = queue.shift();
  for (const target of pageInfo.get(route)?.targets || []) {
    if (routeFiles.has(target) && !depth.has(target)) {
      depth.set(target, depth.get(route) + 1);
      queue.push(target);
    }
  }
}
findings.depthOver3 = [...routeFiles.keys()].filter((route) => route !== '/404' && (!depth.has(route) || depth.get(route) > 3)).map((route) => ({ route, depth: depth.get(route) ?? null }));
const headersPath = path.resolve('public/_headers');
if (!fs.existsSync(headersPath) || !/Strict-Transport-Security:\s*max-age=/i.test(fs.readFileSync(headersPath, 'utf8'))) findings.missingHstsRule.push('public/_headers');

for (const key of Object.keys(findings)) {
  if (key === 'pages') continue;
  if (Array.isArray(findings[key])) {
    const seen = new Set();
    findings[key] = findings[key].filter((item) => {
      const encoded = JSON.stringify(item);
      if (seen.has(encoded)) return false;
      seen.add(encoded);
      return true;
    });
  }
}

const counts = Object.fromEntries(Object.entries(findings).map(([key, value]) => [key, Array.isArray(value) ? value.length : value]));
const baselineArg = process.argv.find((arg) => arg.startsWith('--baseline='))?.slice('--baseline='.length) || process.env.SEO_AUDIT_BASELINE
  || (fs.existsSync('reports/seo-audit-baseline.json') ? 'reports/seo-audit-baseline.json' : undefined);
let baseline;
if (baselineArg) {
  try {
    const baselineReport = JSON.parse(fs.readFileSync(path.resolve(baselineArg), 'utf8'));
    const baselineFindings = baselineReport.findings || {};
    baseline = { path: baselineArg, newFindings: {} };
    for (const [key, current] of Object.entries(findings)) {
      if (!Array.isArray(current)) continue;
      const prior = new Set((baselineFindings[key] || []).map((item) => JSON.stringify(item)));
      const added = current.filter((item) => !prior.has(JSON.stringify(item)));
      if (added.length) baseline.newFindings[key] = added;
    }
  } catch (error) {
    console.error(`Could not read audit baseline ${baselineArg}: ${error.message}`);
    process.exitCode = 2;
  }
}
fs.mkdirSync('reports', { recursive: true });
fs.writeFileSync('reports/seo-audit.json', `${JSON.stringify({ counts, findings, ...(baseline ? { baseline } : {}) }, null, 2)}\n`);
console.log(JSON.stringify(counts, null, 2));
const blocking = ['emptyHtml', 'missingTitle', 'missingDescription', 'h1NotOne', 'missingCanonical', 'canonicalMismatch', 'duplicateH1Title', 'brokenInternalLinks', 'brokenInternalImages', 'invalidApplicationSchema', 'duplicateFaqSchema', 'sitemapBadUrls', 'sitemapFileIssues', 'sitemapCanonicalMismatches', 'sitemapNoindex', 'discoveryIssues', 'notFoundRobotsIssues', 'redirectedInternalLinks', 'missingPriorityLinks', 'depthOver3', 'missingHstsRule'];
if (baseline) blocking.push('titleLikelyClipped', 'missingOpenGraphImage', 'brokenOpenGraphImages', 'thinBody', 'missingSourceLink');
const blockingFindings = baseline ? baseline.newFindings : findings;
if (blocking.some((key) => blockingFindings[key]?.length)) process.exitCode = 1;
