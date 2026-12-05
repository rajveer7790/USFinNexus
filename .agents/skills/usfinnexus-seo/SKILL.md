---
name: usfinnexus-seo
description: Audit USFinNexus crawlability, indexability, metadata, content quality, and organic search opportunities using static output and verified Search Console data.
---

# USFinNexus SEO checks

1. Run `npm ci` and `npm run verify`. Review `reports/seo-audit.json`: compare new findings with the baseline and distinguish blocking defects from advisory title-length and text-ratio heuristics. Run `node --test scripts/discovery-audit.test.mjs` to test the sitemap validator itself.
2. For a public deployment, verify robots.txt and the sitemap index, child files, canonical URL HTTP status and redirects, HTML title, description and canonical, indexability headers, contextual links, and structured data on representative pages. Local static verification does not establish Google indexation or search rankings.
3. Use the pinned [Ryze SEO playbooks](references/ryze/README.md) with verified exports. Start with `references/ryze/seo-audit.md`; choose the other references only if their data is available. For US click opportunities start with a recent and comparable prior period filtered to United States and Web. Check high-impression, low-CTR pages against queries filtered to those exact pages. To investigate content overlap use paired query and page data; separate website-wide tabs do not establish the pairing. Use position and impressions as evidence, not proof of causation.
4. Ryze's hosted MCP is separate. Until the correct site property and account are connected and permission is confirmed, do not claim access to live ranking, indexing, GA4, or backlink data. Do not put credentials in code, reports, or this skill.
5. For finance content, cross-check consequential claims against primary sources and make coverage dates and uncertainties clear. Keep ranking recommendations separate from published changes.
