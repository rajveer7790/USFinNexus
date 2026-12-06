# USFinNexus SEO toolkit

This project skill works with local build artifacts and authorized exports. It does not need a hosted SEO plan and does not send property data anywhere.

## Reviewed upstreams

| Source | Pinned revision | Best use |
| --- | --- | --- |
| [Ryze Open SEO](https://github.com/Ryze-AI-Adgent/open-seo-mcp-claude-skills/tree/8a417253da24e8378b609f71fd68411e42d7da7f/skills) | `8a417253da24e8378b609f71fd68411e42d7da7f` (2026-12-03) | Search Console triage, competitor gaps, briefs, backlinks and AI referrals when supported data is available |
| [Corey Haines Marketing Skills](https://github.com/coreyhaines31/marketingskills/tree/7f27586ad939437a79600c5643278073cdbc089d/skills) | `7f27586ad939437a79600c5643278073cdbc089d` (2026-12-04) | Technical audits, AI-readable content, schema, and competitor research |
| [Google Search generative AI guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | Living official documentation | Ground truth for Google: no special markup or format guarantees AI feature inclusion |

Ryze offers an optional [hosted MCP](https://connector.get-ryze.ai/mcp) with property access, user sign-in and a plan or trial. Its Claude installer is not a Codex project install. Do not use hosted connectors until the user has authorized the right service and selected the intended account/property. Do not store exports or credentials in this public code repository.

## Choose the right evidence

- **Local:** `npm run verify` runs the static build and built-in audit. Validate the main sitemap, segmented index, robots policy, final host/time-sensitive response headers separately where needed. For Cloudflare behavior, compare production or authorized preview responses; a local exported file does not prove a deployed redirect.
- **Competitor pages:** Public SERP and official page checks are free to review. Compare equivalent pages and document query, date, location, destination and observations. [Ahrefs Content Gap](https://help.ahrefs.com/en/articles/9025740-how-to-use-content-gap-to-find-keyword-ideas-from-competitor-websites) or [Semrush Keyword Gap](https://www.semrush.com/kb/28-keyword-gap) can add estimates with authorized accounts; their values are not your Search Console metrics. Ryze can use DataForSEO for competitor keyword, SERP and backlink datasets where enabled.
- **Ranking and indexing:** Compare matched Search Console windows. Typical Ryze triage flags: >30% click decline, high impressions at positions 8–20, or CTR <2% at positions ≤5; context and sample size matter. Query/page pairs are necessary for cannibalization. Only authorized URL Inspection can verify Google indexing; HTML and sitemap checks only establish technical eligibility.
- **AEO/GEO:** Review eligibility, answer accuracy and source quality. Track GA4 AI referrals separately from actual observed citations; a session source does not identify every cited page or prove an AI answer cited it.

## Finance editorial acceptance

Manually verify new thresholds against authoritative data and date rules. A year change isn't evidence that a URL needs a redirect. Preserve working canonicals unless content intent changes; test the host/path migration end to end if approved. Avoid mass title rewrites, synthetic reviews, fabricated ranking metrics, and unsupported claims about FAQ snippets. Keep a per-URL record of evidence, changes, tests and blockers.
