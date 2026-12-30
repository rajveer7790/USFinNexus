import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/roth-ira-five-year-rule-qualified-distributions-2026';
const url = `https://usfinnexus.com${path}`;
const title = 'Roth IRA 5-Year Rule: Which Clock Applies to You?';
const description = 'The Roth IRA 5-year rule is really three tests. See which clock applies to contributions, conversions and earnings, with a worked example and IRS sources.';
const image = '/images/roth-ira-five-year-rule-qualified-distributions-2026.webp';
const alt = 'Calendar, retirement statement and calculator on a desk, illustrating Roth IRA five-year timing';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', title, description, url, publishedTime: '2026-12-30', modifiedTime: '2026-12-30', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['When does the Roth IRA 5-year clock start?', 'For the qualified-distribution test it starts with the first tax year for which you made a contribution to any Roth IRA of yours. A contribution made in early 2027 and designated for 2026 starts the period in 2026. Opening a second Roth IRA later does not start a new clock for this test.'],
  ['Can I withdraw Roth IRA contributions before five years?', 'Regular contributions come out first under IRS ordering rules, and they are your own after-tax money. Taking out only contributions does not trigger tax on earnings. The 5-year test matters once a withdrawal reaches earnings. Keep your own record of what you put in.'],
  ['Does each Roth conversion have its own 5-year clock?', 'Yes, for the 10% additional tax. IRS Publication 590-B says a separate 5-year period applies to each conversion and rollover. That clock starts on the first day of the tax year of the conversion, and it is separate from the qualified-distribution clock.'],
  ['Does the 5-year rule apply after age 59½?', 'The 10% additional tax on a converted amount applies only if you are under 59½ (or no exception applies). But earnings are tax-free only if the distribution is qualified, which needs both the 5-year period and a qualifying event such as age 59½. Over 59½ with less than five years can still make earnings taxable.'],
  ['Does the 5-year rule apply to inherited Roth IRAs?', 'Yes. Publication 590-B applies 5-year rules to Roth IRA distributions after the owner’s death. A beneficiary can generally take a distribution that is not taxable if the 5-year period has been met. Inherited accounts have separate payout deadlines, so check the beneficiary section.'],
  ['What is the first-home exception for a Roth IRA?', 'Up to $10,000 over your lifetime can be used toward buying, building or rebuilding a first home without the 10% additional tax. For earnings to be tax-free as well, the distribution must still be qualified, which includes the 5-year period.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2026-12-30" modified="2026-12-30" image={image} alt={alt} faqs={faqs}
      answer={<>The Roth IRA 5-year rule is <strong>three separate tests</strong>. One decides whether earnings come out tax-free: five tax years from your first Roth contribution, plus a qualifying event such as age 59½. A second decides the 10% additional tax on each conversion. Contributions you made yourself come out first and are not taxed again.</>}
    >
      <div className="not-prose my-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-slate-900"><p className="font-bold">Key takeaways</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm"><li>You have one clock for tax-free earnings, started by your first Roth contribution to any Roth IRA.</li><li>Every conversion has its own clock for the 10% additional tax.</li><li>Withdrawals follow an order: contributions, then conversions, then earnings.</li><li>Age 59½ alone is not enough for tax-free earnings. You also need the 5 years.</li></ul></div>

      <h2>What is the Roth IRA 5-year rule?</h2>
      <p>People use one phrase for several rules. <a href="https://www.irs.gov/publications/p590b">IRS Publication 590-B</a> (2025 edition, the current one for 2025 returns) separates them, and mixing them up is a common source of confusion in personal finance forums. Here is the short version.</p>
      <div className="overflow-x-auto"><table className="w-full text-sm"><caption>The three Roth IRA 5-year tests</caption><thead><tr><th scope="col">Test</th><th scope="col">What it decides</th><th scope="col">When the clock starts</th></tr></thead><tbody>
<tr><th scope="row">Qualified distribution</th><td>Whether earnings are tax-free</td><td>First tax year for which you made any Roth IRA contribution</td></tr>
<tr><th scope="row">Conversion and rollover</th><td>Whether the converted amount faces the 10% additional tax</td><td>First day of the tax year of that conversion; one clock per conversion</td></tr>
<tr><th scope="row">Beneficiary</th><td>Whether a distribution after the owner’s death is qualified</td><td>Generally follows the owner’s Roth IRA period under the publication’s rules</td></tr>
</tbody></table></div>
      <p>The publication says the 5-year period for the 10% tax &quot;isn&apos;t necessarily the same as&quot; the one that decides whether a distribution is qualified. Treat them as two calendars.</p>

      <h2>What makes a Roth IRA distribution qualified?</h2>
      <p>A distribution is qualified when two things are true. First, it comes after the 5-year period that begins with the first tax year for which you contributed to a Roth IRA. Second, it is made for a qualifying reason: you are 59½ or older, you are totally and permanently disabled, you are a beneficiary or estate after the owner&apos;s death, or it is a first-home distribution of up to $10,000 over your lifetime. A qualified distribution is not taxed at all.</p>
      <p>Because the clock begins with the tax year a contribution was <em>made for</em>, a contribution made in the spring and designated for the prior year can start the period a year earlier. Count the first year as year one. A first contribution for 2022 means the fifth tax year is 2026, so a distribution on or after January 1, 2027 passes the 5-year test.</p>

      <h2>What comes out first when you take money out?</h2>
      <p>Publication 590-B sets an order for Roth IRA distributions:</p>
      <ol className="list-decimal pl-5">
        <li><strong>Regular contributions</strong>, the money you put in directly.</li>
        <li><strong>Conversion and rollover contributions</strong>, first in, first out. Within a conversion, the taxable part comes out before the part that was already taxed.</li>
        <li><strong>Earnings</strong> on contributions.</li>
      </ol>
      <p>Because of this order, small early withdrawals usually touch only your contributions. The 5-year rule matters when a withdrawal is large enough to reach earnings, or when you are tapping converted money under age 59½.</p>

      <h2>Worked example: three people, three answers</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm"><caption>Example balances in a Roth IRA (illustrative numbers)</caption><thead><tr><th scope="col">Person</th><th scope="col">Setup</th><th scope="col">Withdrawal</th><th scope="col">Result</th></tr></thead><tbody>
<tr><th scope="row">Dana, age 45</th><td>$20,000 contributed, $5,000 earnings</td><td>$12,000</td><td>Comes entirely from contributions (first in the order). $0 of earnings are touched.</td></tr>
<tr><th scope="row">Lee, age 50</th><td>Converted $10,000 in 2024 (taxed that year)</td><td>$10,000 in 2026</td><td>Under 59½ and inside the conversion&apos;s 5-year period, which runs through 2028. The $10,000 included in income in 2024 faces the 10% additional tax: $1,000.</td></tr>
<tr><th scope="row">Priya, age 62</th><td>First Roth contribution for 2024; balance $60,000 with earnings</td><td>$15,000 in 2026</td><td>Over 59½, but 2026 is only the third tax year of her period. Any part of the $15,000 that is earnings is taxable, because the distribution is not qualified.</td></tr>
</tbody></table></div>
      <p>Check Lee&apos;s arithmetic: 10% of $10,000 is $1,000. Dana&apos;s $12,000 is below her $20,000 of contributions, so none of it reaches the $5,000 of earnings. Your own numbers will differ, and your custodian&apos;s Form 1099-R coding affects how a withdrawal is reported.</p>

      <h2>Does the 5-year rule apply after age 59½?</h2>
      <p>Yes, in one way. Once you are 59½ the 10% additional tax on converted money no longer applies, but earnings are still taxable if you have not met the 5-year period. That is why many people open a small Roth IRA early, before they need the money: the first contribution starts the one clock that applies to every Roth IRA you own. For contribution rules and income limits, see our <Link href="/blog/roth-ira-income-limits-2026">Roth IRA income limits guide</Link>.</p>

      <h2>What if I convert in several years?</h2>
      <p>Each conversion has its own 5-year period for the 10% tax, as the publication states. A staggered series of conversions therefore creates a staggered series of clocks, and the first-in, first-out order decides which one you draw on first. Our <Link href="/blog/roth-conversion-tax-planning-2026">Roth conversion tax planning guide</Link> covers how to size a conversion, and the <Link href="/blog/backdoor-roth-ira-pro-rata-rule-2026">backdoor Roth and pro-rata guide</Link> covers the related tax-basis rules. If you are moving leftover college savings, see the <Link href="/blog/529-to-roth-ira-rollover-rules">529-to-Roth rollover rules</Link>.</p>

      <h2>Which exceptions avoid the 10% additional tax?</h2>
      <p>Publication 590-B lists exceptions that include reaching 59½, being totally and permanently disabled, being the beneficiary of a deceased IRA owner and using up to $10,000 (lifetime) to buy, build or rebuild a first home. The publication defines disability as being unable to do any substantial gainful activity because of a physical or mental condition, and asks for proof. An exception to the 10% tax does not by itself make earnings tax-free. That still depends on the qualified-distribution test.</p>

      <h2>A simple checklist before you withdraw</h2>
      <ol className="list-decimal pl-5">
        <li>Find the tax year of your first Roth IRA contribution, at any custodian.</li>
        <li>List each conversion by tax year and amount.</li>
        <li>Total your regular contributions, since they come out first.</li>
        <li>Decide whether the withdrawal could reach conversions or earnings.</li>
        <li>Ask your custodian for the 1099-R code and keep your records. Form 8606 tracks basis.</li>
      </ol>
      <p>Plan how Roth money fits your wider retirement picture with the <Link href="/calculators/retirement">retirement calculator</Link>, and note the filing timeline in our <Link href="/blog/ira-contribution-deadline-2026-april-15-2027">IRA contribution deadline guide</Link>.</p>

      <h2>Sources</h2>
      <p>IRS <a href="https://www.irs.gov/publications/p590b">Publication 590-B, Distributions from Individual Retirement Arrangements (2025)</a>, including the sections on qualified distributions, additional tax on early distributions, ordering rules and first-home exceptions, read December 30, 2026. IRS pages on <a href="https://www.irs.gov/retirement-plans/roth-iras">Roth IRAs</a> and <a href="https://www.irs.gov/forms-pubs/about-form-8606">Form 8606</a> describe the same rules in outline. We could not open the Roth IRA page during this review, so the rules above rest on Publication 590-B. FAQ topics were chosen from common questions in search suggestions and public forum titles. They are not a source for any rule here.</p>
    </ReviewedGuide>
  );
}
