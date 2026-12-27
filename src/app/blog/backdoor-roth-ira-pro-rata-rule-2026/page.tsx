import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/backdoor-roth-ira-pro-rata-rule-2026';
const url = 'https://usfinnexus.com' + path;
const title = 'Backdoor Roth IRA and the Pro-Rata Rule (2026)';
const description = 'See how a backdoor Roth IRA works in 2026, how the pro-rata rule taxes your conversion, and how to avoid a surprise bill with a worked Form 8606 example.';
const image = '/images/backdoor-roth-ira-pro-rata-rule-2026.webp';
const alt = 'Two retirement account statements beside a calculator on a dark desk';
const limitsNews = 'https://irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500';
const pub590a = 'https://www.irs.gov/publications/p590a';
const pub590b = 'https://www.irs.gov/publications/p590b';
const pub590bDraft = 'https://www.irs.gov/pub/irs-dft/p590b--dft.pdf';
const form8606 = 'https://www.irs.gov/pub/irs-dft/i8606--dft.pdf';
const rolloverChart = 'https://irs.gov/pub/irs-tege/rollover_chart.pdf';

export const metadata: Metadata = completeEditorialMetadata({
  title, description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: {
    type: 'article', title, description, url, publishedTime: '2026-12-27', modifiedTime: '2026-12-27',
    images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['https://usfinnexus.com' + image] },
});

const faqs: [string, string][] = [
  ['What is the pro-rata rule for a backdoor Roth IRA?', 'When you convert, the IRS treats all your traditional, SEP and SIMPLE IRAs as one pool. The share of that pool that is after-tax basis is the share of any conversion that is tax-free. The rest is taxable income, even if you converted only the money you just contributed.'],
  ['Can I do a backdoor Roth if I already have a traditional IRA?', 'Yes. Pre-tax IRA money can make part of the conversion taxable under the pro-rata rule. The conversion is still allowed. The question is the tax bill. Check your December 31 balances across every traditional, SEP and SIMPLE IRA before you convert, then run the Form 8606 math.'],
  ['Does the pro-rata rule use my balance when I convert or on December 31?', 'Form 8606 starts with the December 31 value of your traditional, SEP and SIMPLE IRAs and any outstanding rollovers. The formula adds Roth conversions and other distributions included under the form instructions for that year.'],
  ['Does a 401(k) count in the pro-rata calculation?', 'No. The Form 8606 calculation covers traditional, SEP and SIMPLE IRAs. Pre-tax money in an employer 401(k) is left out. That is why some savers roll pre-tax IRA money into a 401(k) first. The plan must accept the rollover, because qualified plans are not required to.'],
  ['Do I need Form 8606 for a backdoor Roth IRA?', 'Yes. File Form 8606 for any year you make a nondeductible traditional IRA contribution or convert with basis. It tracks your after-tax basis and computes the taxable part of the conversion. The 2026 instructions list a $50 penalty for failing to file and $100 for overstating nondeductible contributions, absent reasonable cause.'],
  ['What is the 2026 income limit for a backdoor Roth IRA?', 'The Roth IRA contribution phase-out for 2026 is $153,000 to $168,000 for single filers and $242,000 to $252,000 for married couples filing jointly. Those limits apply to direct Roth contributions, which is why higher earners look at the conversion route. Compare your numbers in our income limits guide.'],
];

const scenarios = [
  { label: 'No other IRA money', other: 0 },
  { label: 'Some other pre-tax IRA money', other: 50000 },
  { label: 'Large other pre-tax IRA balance', other: 92500 },
].map(s => {
  const contribution = 7500;
  const total = s.other + contribution;
  const basisShare = contribution / total;
  const nontaxable = contribution * basisShare;
  return { ...s, total, basisShare, nontaxable, taxable: contribution - nontaxable };
});
const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: n % 1 ? 2 : 0 });

export default function Page() {
  return <ReviewedGuide title={title} description={description} path={path} published="2026-12-27" modified="2026-12-27"
    image={image} alt={alt} faqs={faqs}
    answer={<>A backdoor Roth IRA means making a nondeductible traditional IRA contribution and then converting it to a Roth IRA. The pro-rata rule decides how much of the conversion is taxable. It counts all your traditional, SEP and SIMPLE IRA balances on December 31, so existing pre-tax IRA money can make most of the conversion taxable.</>}>
    <aside className="my-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 sm:px-5" aria-label="Key takeaways">
      <p className="!mt-0 font-semibold">Key takeaways</p>
      <ul className="!mb-0">
        <li>The 2026 IRA limit is $7,500, or $8,600 if you are 50 or older (IRS, Pub. 590-A).</li>
        <li>Form 8606 treats all traditional, SEP and SIMPLE IRAs as one pool, measured on December 31.</li>
        <li>Employer 401(k) balances are not part of that pool.</li>
        <li>Rolling pre-tax IRA money into a plan that accepts it, before year-end, is the standard way to shrink the pool.</li>
        <li>Report every nondeductible contribution on Form 8606, even in years with no conversion.</li>
      </ul>
    </aside>
    <h2>How does a backdoor Roth IRA work?</h2>
    <p>The Roth IRA has an income ceiling for direct contributions. For 2026 the phase-out runs from $153,000 to $168,000 for single and head-of-household filers and from $242,000 to $252,000 for married couples filing jointly, according to the <a href={limitsNews}>IRS announcement of 2026 retirement limits</a>. Our <Link href="/blog/roth-ira-income-limits-2026">2026 Roth IRA income limits guide</Link> walks through how modified adjusted gross income is figured.</p>
    <p>A backdoor Roth uses a different route. There are three steps:</p>
    <ol>
      <li>Contribute to a traditional IRA and do not deduct it. The 2026 limit is $7,500, or $8,600 if you are 50 or older, per <a href={pub590a}>IRS Publication 590-A</a>.</li>
      <li>Convert that money to a Roth IRA. Pub. 590-A describes a conversion as moving traditional IRA assets into a Roth IRA, which is a different transaction from a contribution.</li>
      <li>File Form 8606 with your return so the IRS knows the converted dollars were already taxed.</li>
    </ol>
    <p>Done in a clean account with no other pre-tax IRA money, the conversion is mostly or entirely tax-free. The complication is the pro-rata rule. If you also hold other pre-tax IRA money, the IRS does not let you pick which dollars you convert. Our <Link href="/blog/mega-backdoor-roth-ira-guide-2026">mega backdoor Roth guide</Link> covers a different technique, after-tax 401(k) contributions, which has its own rules.</p>
    <h2>What is the pro-rata rule, and which accounts count?</h2>
    <p>When you have after-tax basis in a traditional IRA, each conversion is partly basis and partly pre-tax money. The split is set by a ratio. The IRS Form 8606 instructions explain that "traditional IRA" generally includes traditional SEP and SIMPLE IRAs, and the <a href={pub590bDraft}>Pub. 590-B worksheet</a> treats all of them as one IRA. The calculation goes like this:</p>
    <ol>
      <li>Add your total basis (after-tax contributions) to date.</li>
      <li>Add the December 31 value of all traditional, SEP and SIMPLE IRAs, plus any rollover still outstanding, to your Roth conversions and other distributions included under Form 8606 line 7. Check the line instructions for exclusions.</li>
      <li>Divide basis by that total. The result is the nontaxable fraction.</li>
      <li>Multiply the fraction by the amount converted or withdrawn. That is the tax-free part. The rest is taxable.</li>
    </ol>
    <p>Which accounts count matters as much as the math. Rollover IRAs from old employers, SEP IRAs from freelance income and SIMPLE IRAs all go in the pool. A current employer 401(k) or 403(b), and a Roth IRA, do not.</p>
    <h2>How much of my backdoor Roth is taxable? A worked example</h2>
    <p>Assume a single filer makes a $7,500 nondeductible contribution in 2026 and has no earlier basis. The filer converts the full $7,500 shortly after. The only variable is how much other pre-tax IRA money remains on December 31, 2026. The converted contribution is no longer in a traditional IRA at year-end, so the year-end balance in the table is the other pre-tax money alone. Form 8606 then adds back the $7,500 conversion to get the total.</p>
    <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
      <table className="my-0 w-full text-sm">
        <caption className="px-3 py-3 text-left">Illustrative 2026 pro-rata results for a $7,500 nondeductible contribution, fully converted</caption>
        <thead><tr>
          <th scope="col" className="px-3 py-2">Scenario</th>
          <th scope="col" className="px-3 py-2">Other pre-tax IRAs on Dec. 31</th>
          <th scope="col" className="px-3 py-2">Total pool (line 9)</th>
          <th scope="col" className="px-3 py-2">Tax-free share</th>
          <th scope="col" className="px-3 py-2">Tax-free</th>
          <th scope="col" className="px-3 py-2">Taxable</th>
        </tr></thead>
        <tbody>{scenarios.map(s => <tr key={s.label}>
          <th scope="row" className="px-3 py-2">{s.label}</th>
          <td className="px-3 py-2">{usd(s.other)}</td>
          <td className="px-3 py-2">{usd(s.total)}</td>
          <td className="px-3 py-2">{(s.basisShare * 100).toFixed(2)}%</td>
          <td className="px-3 py-2">{usd(Math.round(s.nontaxable * 100) / 100)}</td>
          <td className="px-3 py-2">{usd(Math.round(s.taxable * 100) / 100)}</td>
        </tr>)}</tbody>
      </table>
    </div>
    <p>Take the last row. With $92,500 of other pre-tax IRA money, the pool is $92,500 plus the $7,500 conversion, or $100,000. Basis of $7,500 divided by $100,000 is 0.075. Multiply by the $7,500 conversion and $562.50 is tax-free. The other $6,937.50 is ordinary income. At a hypothetical 24% federal bracket, that is about $1,665 of tax, using our assumption only. In the first row, with no other IRA money, the whole $7,500 is basis and nothing is taxable. All figures were computed in code and illustrate the method, not your return.</p>
    <p>The leftover basis does not disappear. In the third row, $6,937.50 of basis remains and carries forward on Form 8606 to reduce tax on future IRA withdrawals. It is real, but it will be tracked inside the pool rather than coming out tax-free right away. As of December 27, 2026, the figures above use the 2026 IRA limit confirmed in IRS Publication 590-A.</p>
    <h2>How can I avoid the pro-rata rule?</h2>
    <p>The common fix is to shrink the pool before December 31. If your current employer plan accepts roll-ins, you can move the pre-tax IRA balance into the 401(k). The IRS <a href={rolloverChart}>rollover chart</a> shows a traditional IRA can roll into a qualified plan for pre-tax money. Pub. 590-A explains that only the otherwise taxable amount counts as rolled over, provided the money left in your IRAs is at least equal to your basis. Qualified plans may, but are not required to, accept these rollovers, so ask your plan administrator first. Our <Link href="/blog/roth-401k-catch-up-rule-2026">Roth 401(k) catch-up guide</Link> is a good companion if you also use a Roth account at work.</p>
    <h3>Other ways people reduce the pool</h3>
    <p>Some savers convert the whole pre-tax balance to Roth and pay the tax in a lower-income year. That can work when a large conversion is paired with deliberate bracket planning; see our <Link href="/blog/roth-conversion-tax-planning-2026">Roth conversion tax planning guide</Link>. Others simply accept the pro-rata result when the pre-tax balance is small. A tax professional can compare these paths against your actual brackets, state taxes and other income.</p>
    <h2>What is the December 31 timing trap?</h2>
    <p>Many people read "convert right away" as the whole answer. The IRS looks at December 31, not the day you convert. Per the Form 8606 instructions, line 6 is the total value of all traditional IRAs as of December 31, plus any outstanding rollovers. Three timing mistakes follow from that:</p>
    <ul>
      <li><strong>Converting in January.</strong> A conversion made in January 2027 belongs to tax year 2027 and is measured on December 31, 2027. It does not cure a 2026 balance that is still in the pool on December 31, 2026.</li>
      <li><strong>Leaving the contribution unconverted.</strong> If you contributed $7,500 in 2026 and did not convert it by December 31, the $7,500 sits in the pool at year-end and is counted there.</li>
      <li><strong>Starting a rollover too late.</strong> A rollover into a 401(k) must be completed by year-end to keep the balance out of the pool. Plan administrators can take days or weeks. Today is December 27, 2026, so a rollover not yet started may land in 2027.</li>
    </ul>
    <p>Contributions for 2026 are allowed until the filing deadline, not including extensions. Pub. 590-A says this is April 15 for most people, which for 2026 means April 15, 2027. The December 31 test still applies to the tax year of the conversion itself.</p>
    <h2>What are the common Form 8606 mistakes?</h2>
    <ul>
      <li><strong>Not filing it at all.</strong> A required Form 8606 that is not filed carries a $50 penalty, unless you show reasonable cause, per the <a href={form8606}>2026 draft instructions</a>.</li>
      <li><strong>Forgetting the Dec. 31 balance.</strong> Line 6 needs every traditional, SEP and SIMPLE IRA, including small old accounts.</li>
      <li><strong>Overstating basis.</strong> Reporting nondeductible contributions you did not make carries a $100 penalty without reasonable cause.</li>
      <li><strong>Ignoring prior-year basis.</strong> Basis from earlier years carries forward. Keep copies of every Form 8606 you ever filed.</li>
      <li><strong>Mixing up the tax year.</strong> Contributions made between January 1 and the April filing deadline can be treated as nondeductible for the prior year, but the instructions say they are not included in figuring the nontaxable part of distributions you received in that earlier year.</li>
      <li><strong>Reporting only the 1099-R.</strong> The conversion shows up on a Form 1099-R, but Form 8606 is what tells the IRS that part of it was basis. Without it, the whole amount can look taxable.</li>
    </ul>
    <p>Use the <Link href="/calculators/retirement">retirement calculator</Link> to see how tax-free Roth growth could affect long-run savings. It does not compute Form 8606, so use the steps above or tax software for the actual return.</p>
    <h2>Does the pro-rata rule apply to me and my spouse together?</h2>
    <p>Form 8606 is generally completed per person, so the pool is built from your own IRAs. A spouse's IRA balances are not added to yours, and each spouse who made a nondeductible contribution or converted files a separate form. Check the instructions for your filing situation. This is also why a household can end up with different results: one spouse with a large rollover IRA faces the pro-rata rule, while the other, with no pre-tax IRA money, may convert with little or no tax.</p>
    <p>Before you act, list every traditional, SEP and SIMPLE IRA you own, with its December 31 value. Add the basis from your past Form 8606 filings. Then run the three-line check from the table above for your own numbers. If the taxable part is larger than you want, the plan-rollover route or a smaller conversion may be worth a conversation with your tax preparer before year-end.</p>
    <h2>Is it worth doing a backdoor Roth IRA?</h2>
    <p>It depends on three factors: how much pre-tax IRA money you hold, whether your employer plan can absorb it, and whether you expect higher tax rates in retirement. For someone with no IRAs and a $7,500 contribution, the effort is a few forms. For someone with a six-figure pre-tax IRA and no way to move it, the same conversion may create a bill larger than expected. This article is educational, not personal tax advice. Confirm the current instructions in <a href={pub590b}>Publication 590-B</a> and talk with a tax professional before acting.</p>
  </ReviewedGuide>;
}
