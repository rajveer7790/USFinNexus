# Daily blog playbook (USFinNexus)

Every day: **publish 4 new blogs and improve 4 existing blogs**, then push to `main` only if every check passes.
Audience: U.S. readers. U.S. English, U.S. dollars, U.S. rules, U.S. dates (month day, year).
Read `docs/seo-toolkit.md` first (SEO, AEO and GEO rules, pinned upstream skills, finance acceptance rules).

## 0. Start

1. `git checkout main && git pull --ff-only`. Note the HEAD sha.
2. `npm ci` if `node_modules` is missing.
3. List existing slugs: `ls src/app/blog`. Never create a topic that already exists (check slug and intent).
4. Read the last two `reports/daily-blogs-*.md` files so you do not repeat topics.

## 1. Research (do this before writing anything)

Gather demand from several sources, then pick topics. Never invent search volume, virality or ranking numbers.

- **Search Console** (Windsor.ai `searchconsole` connector if available, property `sc-domain:usfinnexus.com`, last 28 days, page and query). Look for: impressions above 20 at positions 8 to 30, CTR under 2%, queries with no matching page.
- **Reddit questions.** Use WebSearch with `site:reddit.com` on U.S. finance communities: r/personalfinance, r/FirstTimeHomeBuyer, r/mortgages, r/RealEstate, r/tax, r/taxpros, r/Insurance, r/StudentLoans, r/CreditCards, r/Retirement, r/povertyfinance, r/Bogleheads, r/Economics. Collect the real questions, doubts and confusions people post, the answers that get upvoted, and the mistakes they describe. Paraphrase; never copy text or usernames.
- **Google test.** Search the target question in Google as a U.S. user. Read the top 5 results and the People Also Ask box. Note what they answer, what they miss, which numbers they date, and what format wins (table, steps, calculator).
- **News and rule changes.** IRS, CFPB, HUD, FHFA, Fannie Mae, Freddie Mac, SSA, Federal Reserve, Treasury, state agencies. Prefer events from the last 7 days.
- **Market data.** Freddie Mac PMMS is already in `src/lib/pmms-current.json` through `PMMS` in `@/lib/market-data`. Use `PMMS` for mortgage rate examples; never hardcode today's rate.

Record in the daily report: the query, source, date, and the decision for each topic.

## 2. Four new blogs

Pick the four topics with the highest demand and the clearest gap. Mix mortgage and housing with tax, savings, debt and benefits. At least two should be built from Reddit-style real questions.

### URL rules (important)

- The slug is the permanent URL: `src/app/blog/<slug>/page.tsx` and `/blog/<slug>`.
- Use a **complete, descriptive, keyword-first slug**: lowercase, hyphens, no truncation, no dangling words (for example `fha-loan-calculator-mip-down-payment-2027`, not `fha-loan-calc-mi`).
- Include a year only when the content is genuinely year-specific.
- Aim for 4 to 8 words and under 70 characters. The primary keyword must be in the slug, title and H1.
- Check the slug against `src/lib/editorial-topics.ts` patterns so the post lands in the right topic group (see section 5).
- Never reuse or rename the slug of another page.

### Page structure

Use the `ReviewedGuide` component (it adds Article schema, FAQ schema, breadcrumbs, the hero image and the automatic related-links block). Copy the shape of a recent post such as `src/app/blog/va-loan-benefits-2026-military-guide/page.tsx`.

Each post must have:

- One H1, matching the title. Title under 60 characters where possible. Meta description 140 to 160 characters, written as an answer plus a reason to click.
- A **Quick answer** (the `answer` prop): 40 to 60 words that directly answer the main question. This is the AEO and GEO extraction block.
- A "Key takeaways" box.
- 1,300 to 1,800 words of body (excluding FAQs and disclaimer). Question-style H2 and H3 headings that mirror real queries from the research.
- At least one **table** or step list, and one **worked example** with arithmetic that you checked by running it (use `calcMonthlyPI` from `@/lib/formulas` where relevant).
- Six FAQs from the real questions found in research (People Also Ask and Reddit). Each answer 40 to 80 words, plain and direct.
- At least five primary-source links (IRS, CFPB, HUD, FHFA, SSA, Freddie Mac, state agencies). Put each source at the sentence it supports.
- A link to the matching calculator in the body, and three or more **in-body links to existing blogs** that are related (descriptive anchor text, not "click here").
- Date every time-sensitive number ("as of December 26, 2026") and say where it comes from.
- Educational tone; no personalized advice; no guarantees; no fabricated reviews, quotes, testimonials or statistics.

### Image

Each post needs `public/images/<slug>.webp` (1200 by 630, WebP). If an image generator is available, create an original, photorealistic editorial image with no text, logos, brands or real people, and keep the alt text descriptive. If none is available, reuse the closest category fallback listed in `src/lib/blog-editorial.ts` and say so in the report. Never use copyrighted or stock photos.

## 3. Four improved blogs

Choose four existing posts, in this order of preference:

1. Posts with impressions above 50 and average position 8 to 30 and low CTR.
2. Posts with dates, rates, limits or rules that may be stale (look for 2026 figures and "as of" dates).
3. Posts with fewer than six FAQs, no table, no worked example, or under 1,200 words.

For each:

1. Run the Google test for its main query. List what the top results cover that this post does not.
2. Check every number and date against its primary source. Fix stale ones.
3. Add the missing questions (from Reddit and People Also Ask) as headings and FAQs. Add a Quick answer if there is none, a table or example if there is none, and more primary sources.
4. Add or fix in-body links to related blogs and calculators. Link to new posts from the same topic.
5. Sharpen the title and meta description only when the current ones are weak. Do not mass-rewrite titles.
6. Set `modified` / `modifiedTime` to today's date. Keep `published` unchanged.

### Same-URL rule

- **Never change the URL of an improved post.** Same folder, same slug, same canonical.
- **Do not add redirects for improved posts.** Redirects belong only to a merge of two duplicate pages, and only with a note in the report. Do not edit `public/_redirects` for ordinary improvements.
- Do not change `alternates.canonical`, the `path` constant or the folder name.

## 4. Quality gates before pushing

Run all of these. If a gate fails, fix it. If you cannot fix it, drop that post from today's commit and say so in the report. Never push a failing tree.

```bash
npx tsc --noEmit -p .
ESLINT_USE_FLAT_CONFIG=false npx eslint src
npm run seo:test
node scripts/audit-internal-links.mjs
NEXT_FONT_GOOGLE_MOCKED_RESPONSES=$PWD/scripts/mock-google-fonts.cjs npx next build   # only if Google Fonts is unreachable; otherwise npm run build
node scripts/generate-discovery.mjs
npm run seo:audit
```

Also check for each new post: single H1, canonical, six FAQs matching the FAQ schema, image exists, no broken internal links, listed in the sitemap output.

## 5. Automatic internal linking

Linking is automatic, so every new post is linked from older posts and links back, with no manual edits:

- `ReviewedGuide` renders `ContextualInternalLinks`, which shows related guides (by topic and slug terms), more posts on the same topic, and matching calculators.
- `src/app/blog/layout.tsx` shows the newest guides (last 30 days) on every blog page.
- `scripts/audit-internal-links.mjs` fails if any blog page lacks the block or has zero incoming automatic links.
- `scripts/add-auto-links.mjs` repairs any page that is missing the block. Run it if the audit reports a page without one.

To make sure a new post lands in the right group, include a topic word in the slug (see `editorialTopic` in `src/lib/editorial-topics.ts`: `mortgage`, `fha`, `va`, `tax`, `401k`, `student`, `credit-card`, `savings`, and so on).

You still add three or more in-body links by hand in each new and improved post, because contextual anchor text carries the most weight.

## 6. Publish

1. Write `reports/daily-blogs-<month>-<day>.md`: topics chosen with sources, queries used, what changed in each improved post, checks run and results, anything skipped and why. No unverifiable claims.
2. Update `lastModified` for `/blog` in `src/app/sitemap.ts` to today.
3. Commit the content, images, report and sitemap date in one commit: `Daily blogs <date>: 4 new, 4 improved`.
4. `git pull --rebase origin main`, re-run `npx tsc --noEmit -p .`, then `git push origin HEAD:main`. If the push is rejected, rebase once and retry. Do not force-push.
5. If the day's checks fail and nothing can be saved, push nothing and write the report only to explain what blocked it.

## Do not

- Do not edit `src/lib/pmms-current.json` unless a new Freddie Mac release is verified.
- Do not change URLs, canonicals or `public/_redirects` for improvements.
- Do not fabricate data, quotes, reviews or rankings. Do not claim a post will rank, be indexed or be cited by AI.
- Do not copy Reddit posts or competitor text. Paraphrase and cite primary sources.
- Do not store credentials or exports in the repository.
