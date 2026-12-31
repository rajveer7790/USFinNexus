# Daily blogs: December 31, 2026 (4 new, 4 improved)

Readings taken: Windsor.ai Search Console data (last 28 days) was available and used. Reddit could not be read directly (WebSearch with site:reddit.com returned no Reddit threads), so "real question" signals come from Search Console queries, People Also Ask style questions and search-result titles. No numbers from forum posts are used. Hero images: no image generator was available, so each new post reuses its category fallback from `src/lib/blog-editorial.ts`.

## Topics skipped
- Student loan wage garnishment and Treasury offset: studentaid.gov would not render for our fetch, and the only readable source was a secondary article. Not published, because status could not be verified from a primary source.
- "Changes on January 1, 2027" roundup: figures came from secondary syndicated articles, and most items already have dedicated posts. Skipped.

## New posts
| Slug | Demand signal | Primary sources |
|---|---|---|
| change-jobs-before-mortgage-closing-employment-verification | Common homebuyer question (search results); no existing post on job changes during underwriting | Fannie Mae Selling Guide B3-3.1-04 and B3-3.3-03 (versions dated Oct 7, 2026); CFPB |
| mortgage-apr-vs-interest-rate-which-to-compare | Common comparison question; no existing APR vs rate post | CFPB rate vs APR page (reviewed Aug 28, 2026); 12 CFR 1026.22 |
| 401k-vesting-schedule-what-happens-if-you-quit | Common job-change question; no vesting post | IRS Issue Snapshot (reviewed Jun 28, 2026) and Retirement Topics: vesting (reviewed Apr 8, 2026) |
| force-placed-insurance-mortgage-servicer-notice-refund | Servicer and insurance lapse questions; no existing post | 12 CFR 1024.37 (Regulation X); CFPB |

Worked examples were computed by running the arithmetic: APR example (payments $2,022.62 and $1,970.30, break-even about 92 months, APR estimates 6.59% and 6.49%); DTI example (37.3% vs 43.1%); vesting examples ($1,200, $2,880, $5,760 and the $5,867 wait-vs-leave case); force-placed refund illustration ($400) is hypothetical.

## Improved posts (same URL, same canonical, no redirects)
| Slug | Why chosen | Changes |
|---|---|---|
| credit-card-dispute-chargeback-2026 | Search Console: queries at positions 22 to 30, zero clicks | Added Regulation Z timeline table, no-collection and no-delinquency-report rule, claims-and-defenses ($50 and 100 miles), two FAQs, internal links, 12 CFR 1026.13 and 1026.12 sources; modified date set to Dec 31, 2026 |
| pay-off-student-loans-vs-invest-decision | Queries at positions 22 to 30, zero clicks | Verified 2026-27 rates (6.52%, 8.07%, 9.07%) against Department of Education announcement GENERAL-26-33; added $10,000 worked example, two FAQs, internal links to new vesting post and student-loan guides |
| hsa-medicare-when-to-stop-contributions | Query "hsa deadline" at position 17 | Added last-month-rule section and table, two FAQs, internal links, Pub 969 and Journal of Accountancy references |
| charitable-tax-deduction-2026 | Query "2026 charitable deduction for non-itemizers" at position 27; timely on Dec 31 | Added what-counts table, worked example, three FAQs including the donor-advised fund exclusion, IRS IR-2026-135 (Nov 10, 2026) source, internal links |

Not verified from a primary source this run: Pub 969 limits quoted in the HSA post were left as they were (already linked to IRS revenue procedures); the HSA post's six-month retroactive Part A statement remains as published and is supported only by a secondary source in this run.

## Checks
- `npx tsc --noEmit -p .`: pass
- ESLint: 0 errors (377 existing warnings)
- `npm run seo:test`: 72 pass
- `node scripts/audit-internal-links.mjs`: pass
- Production build (mocked Google Fonts), generate-discovery.mjs, npm run seo:audit: pass (0 broken internal links, 0 redirected internal links, 0 H1 errors, 0 canonical mismatches, 0 duplicate FAQ schema)
