# Daily blogs, December 28, 2026

Reading taken: unattended run. Topics come from year-end timing, Search Console data and common question themes. Most web page fetches were refused in this run (IRS Pub 936, Topic 503, Schedule A instructions, CFPB and Fannie Mae/HUD pages: PROVENANCE_REQUIRED). Only the Form 1098 instructions (irs.gov/node/40166) were read, and only partly verbatim. WebSearch returned links without snippets, and Reddit searches returned no usable threads. FAQs therefore follow common question themes, not copied text.

## Evidence
- Search Console (Windsor, sc-domain:usfinnexus.com, last 28 days, blog pages): christmas-eve-direct-deposit-2026 had 20,836 impressions, 40 clicks, 0.19% CTR, position 6.4. credit-card-dispute-chargeback-2026 had 1,184 impressions at position 21.6 and 0 clicks. credit-card-refund-pending-payment-due had 426 at 12.8. sipc-vs-fdic-protection-2026 had 373 at 24.9.
- Searches run: "pay January mortgage payment in December deduct interest", "prepay property taxes before December 31 2026 SALT", "Form 1098 mortgage interest doesn't match", "IRS 2027 filing season start". Results were link lists only.

## New posts
1. /blog/pay-january-mortgage-payment-in-december-tax-deduction-2026 (year-end timing; PMMS rate, standard deduction figures reused from the repo's 2026 tax brackets post)
2. /blog/form-1098-mortgage-interest-statement-mismatch-2026 (Form 1098 instructions read; January 31 / February 1, 2027 due date from general rule, not the page)
3. /blog/earnest-money-deposit-how-much-refundable-2026 (no fetched sources; Fannie Mae and HUD documentation rules described only in general terms)
4. /blog/mortgage-payment-on-400000-home-2026 (all payment figures computed from PMMS 7.21% / 6.59% via calcMonthlyPI; the 1% property tax and $1,800 insurance are labeled assumptions)

## Improved posts (same URLs, no redirects, canonicals unchanged)
- /blog/christmas-eve-direct-deposit-2026: title and description rewritten (old description said "historical"); added New Year's Eve / Day 2027 section and table, 3 FAQs (SSI January 2027 payment date taken from the existing SSI post), links to SSA and Fed holiday pages.
- /blog/credit-card-dispute-chargeback-2026: added credit vs debit vs app table (Reg Z / Reg E), worked date example, 2 FAQs, 4 internal links.
- /blog/credit-card-refund-pending-payment-due: FAQs 4 to 6, holiday returns and BNPL section, links.
- /blog/sipc-vs-fdic-protection-2026: worked coverage example table, 2 FAQs, 5 internal links.

## Needs a human spot-check (not verified against a fetched primary page this run)
- Pub 936 timing rule for paid interest, $750,000 / $375,000 debt limit, and points treatment (new posts 1 and 2).
- Form 1098 furnish deadline (Jan 31, next business day when it falls on a weekend) and Box 5, 6 and 10 descriptions (from a model summary of the instructions).
- Fannie Mae and HUD 4000.1 earnest money / large deposit rules (stated generally, no thresholds given).
- Reg E liability tiers ($50 / $500 / unlimited) and Reg Z details in the dispute post.
- Several external link URLs (CFPB owning-a-home pages, HUD handbook page, FTC root, Fannie Mae root) were chosen as stable landing pages and were not opened.
- Images: no generator available; new posts reuse copies of existing category images.
- Word counts: new posts are roughly 1,100 to 1,400 words; some are slightly below the 1,300 target.

## Gates
tsc clean. eslint 0 errors (380 pre-existing warnings). seo:test 67 pass. audit-internal-links passes (351 blogs, 0 without block, 0 under one incoming link). next build passed with mocked Google Fonts. generate-discovery ran. seo:audit: 0 broken or redirected internal links after fixing two redirected slugs. /blog sitemap date set to 2026-12-28.
