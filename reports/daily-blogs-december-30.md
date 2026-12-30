# Daily blogs, December 30, 2026

**Reading taken:** the run was unattended, so I did not ask questions. Many primary-source fetches (IRS Pub 15, Pub 915, Topic 413, the Roth IRA page, SSA payment dates and COLA, Federal Reserve Financial Services holiday page) were refused at the permission step and nothing was read. I did not work around that or fill gaps from memory. So the job is **3 new and 4 lightly improved**, not 4 and 4.

## Research and decisions

| Source | Query or data | Decision |
|---|---|---|
| Search Console (Windsor, sc-domain:usfinnexus.com, last 28 days, impressions over 15, positions 8 to 30) | page and query | Blog pages with impressions and zero clicks: credit-card dispute time limit queries (positions 16 to 30), 529-to-Roth (positions 11 to 26), Social Security payment schedule 2027 (positions 8 to 15), Loan Estimate comparison (positions 10 to 12). Chosen for improvement. |
| WebSearch (Reddit and news, standard mode) | site:reddit.com personal finance, IRS news | Results were mostly news and tool pages. No Reddit threads were opened, so no post is built from Reddit text. Topics came from library gaps and search-engine demand. |
| Library gap check | `ls src/app/blog` | No existing posts on the Roth 5-year rule, Social Security taxation, or New Year's Day 2027 deposits. |

## New posts

1. `/blog/roth-ira-five-year-rule-qualified-distributions-2026` (1,479 rendered words). Sources read: IRS Publication 590-B (2025 edition).
2. `/blog/social-security-benefits-taxable-provisional-income-2026` (1,231 words). Sources read: IRS Social Security FAQ (reviewed October 16, 2026) and the 2022 IRS tax tip, which the IRS marks historical. The formula in the worked examples is the standard worksheet method; Publication 915 could not be opened, and the post says so. Arithmetic checked by script.
3. `/blog/new-years-day-2027-direct-deposit-payday-friday` (1,246 words). Source read: Federal Reserve K.8 (updated July 8, 2026). The frbservices.org and SSA pages could not be read, and the post says so. The post has fewer than five verified primary links, and its Monday, January 4 expectation is labeled as reasoning.

Not published: a bonus-withholding post (supplemental wage rates). IRS Topic 413 and Publication 15 were blocked, so no figure could be verified.

Images: no image generator was available. Each new post uses a copy of the closest existing editorial image (Roth income limits, Social Security earnings test, Christmas Eve direct deposit) saved under its own slug.

The new posts are shorter than the 1,300 to 1,800 word target in places (two are under 1,300) and have fewer than five primary links where sources were blocked.

## Improved posts (same URLs, no redirect or canonical changes)

- `/blog/credit-card-dispute-chargeback-2026`: fixed a garbled sentence about withholding disputed amounts; modified date set to December 30.
- `/blog/529-to-roth-ira-rollover-rules`: added links to the Roth 5-year rule, conversion planning and income limits guides; modified date set.
- `/blog/loan-estimate-comparison-checklist-2026`: added a "what to read after you pick a Loan Estimate" section with related guides and the calculator; modified date set.
- `/blog/social-security-payment-schedule-2027`: added related-guide links to the new New Year's Day and Social Security taxation posts.

These are internal-link and clarity edits only. No new facts were added, because the primary sources needed to re-verify figures were not reachable. Google tests of the top results were not run for the improved posts.

## Checks

- `npx tsc --noEmit -p .`: passed.
- ESLint: 0 errors (377 existing warnings).
- `npm run seo:test`: 72 passed.
- `node scripts/audit-internal-links.mjs`: 358 blogs, 0 missing the block, 0 under one automatic incoming link.
- Production build (mock Google Fonts): passed.
- `generate-discovery.mjs` and `npm run seo:audit`: broken internal links 0, redirected internal links 0, H1 count errors 0, duplicate FAQ schema 0, sitemap errors 0. The three new URLs appear in `public/sitemap-blog.xml`.
- A first audit found two redirected links in my Loan Estimate edit; I fixed them and re-ran.
