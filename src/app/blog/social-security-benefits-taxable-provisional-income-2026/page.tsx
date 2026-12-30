import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/social-security-benefits-taxable-provisional-income-2026';
const url = `https://usfinnexus.com${path}`;
const title = 'Is Social Security Taxable? Provisional Income Explained';
const description = 'Up to 85% of Social Security can be taxable. See the $25,000 and $32,000 base amounts, how provisional income works, and three worked examples.';
const image = '/images/social-security-benefits-taxable-provisional-income-2026.webp';
const alt = 'Retired couple reviewing a Social Security statement and tax forms at a kitchen table';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', title, description, url, publishedTime: '2026-12-30', modifiedTime: '2026-12-30', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['At what income is Social Security taxable?', 'It depends on provisional income: half your benefits plus all other income, including tax-exempt interest. The IRS base amount is $25,000 if single, head of household or qualifying surviving spouse, $32,000 if married filing jointly, and $0 if married filing separately and you lived with your spouse during the year.'],
  ['Is all of my Social Security taxed once I pass the base amount?', 'No. At most 85% of your benefits can be included in taxable income, and the actual share depends on how far your provisional income is above the thresholds. Many retirees with modest other income owe tax on none of their benefits.'],
  ['Does Social Security count as income for the thresholds?', 'Half of it does. The IRS test adds one-half of your benefits to all your other income, including tax-exempt interest. Roth IRA qualified distributions do not appear in adjusted gross income, so they do not add to your other income.'],
  ['Do I have to report Social Security if I am below the base amount?', 'Your benefit statement (Form SSA-1099) still arrives, and the amount goes on your Form 1040 even when none of it ends up taxable. Whether you must file at all depends on your total income and filing status.'],
  ['Can I have federal tax withheld from my benefits?', 'Yes. You can ask the Social Security Administration to withhold federal tax from your payments with Form W-4V. Otherwise you can make quarterly estimated payments. Ask the SSA or the IRS for the current withholding options.'],
  ['Do states tax Social Security benefits?', 'Some states tax benefits and many do not, each with its own exemptions. Check your state revenue department each year, because state rules change separately from the federal calculation.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2026-12-30" modified="2026-12-30" image={image} alt={alt} faqs={faqs}
      answer={<>Social Security can be taxed when your <strong>provisional income</strong> (half your benefits plus all other income, including tax-exempt interest) passes the IRS base amount: <strong>$25,000 if single, $32,000 if married filing jointly</strong>. At most 85% of your benefits is ever taxable. Below the base amount, none is taxed.</>}
    >
      <div className="not-prose my-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-slate-900"><p className="font-bold">Key takeaways</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm"><li>The test uses half of your benefits plus other income, not your whole benefit.</li><li>Two steps: 50% tier, then the 85% tier above $34,000 (single) or $44,000 (joint).</li><li>Check the base amounts and tiers each year in the Form 1040 instructions.</li><li>Tax-exempt interest counts toward the test even though it is not taxed.</li></ul></div>

      <h2>How is Social Security taxed?</h2>
      <p>The IRS uses a test often called provisional income or combined income. The IRS describes it as one-half of your benefits plus all of your other income, including tax-exempt interest. If that total is greater than the base amount for your filing status, some of your benefits become taxable.</p>
      <div className="overflow-x-auto"><table className="w-full text-sm"><caption>IRS base amounts and tiers by filing status</caption><thead><tr><th scope="col">Filing status</th><th scope="col">Base amount</th><th scope="col">Up to 50% taxable</th><th scope="col">Up to 85% taxable</th></tr></thead><tbody>
<tr><th scope="row">Single, head of household, qualifying surviving spouse</th><td>$25,000</td><td>$25,000 to $34,000</td><td>Over $34,000</td></tr>
<tr><th scope="row">Married filing jointly</th><td>$32,000</td><td>$32,000 to $44,000</td><td>Over $44,000</td></tr>
<tr><th scope="row">Married filing separately, lived apart all year</th><td>$25,000</td><td>$25,000 to $34,000</td><td>Over $34,000</td></tr>
<tr><th scope="row">Married filing separately, lived together at any time</th><td>$0</td><td>None</td><td>Up to 85% from the first dollar</td></tr>
</tbody></table></div>
      <p>The base amounts come from the IRS page on regular and disability benefits (last reviewed October 16, 2026). The $34,000 and $44,000 tiers come from an older IRS tax tip (February 2022) that the IRS now labels historical. Because we could not confirm the tiers on a current IRS page, check them in the current Form 1040 instructions and <a href="https://www.irs.gov/publications/p915">Publication 915</a> when you file.</p>

      <h2>How do I calculate provisional income?</h2>
      <ol className="list-decimal pl-5">
        <li>Take your total annual Social Security benefits (Box 5 of Form SSA-1099) and halve it.</li>
        <li>Add all other income: wages, pensions, interest, dividends, capital gains, IRA withdrawals and tax-exempt interest.</li>
        <li>Compare the total with your base amount. For joint filers, include your spouse&apos;s income even if the spouse receives no benefits.</li>
        <li>Use the worksheet in the Form 1040 instructions (or Publication 915) to find the taxable amount.</li>
      </ol>

      <h2>Worked examples</h2>
      <p>These examples apply the standard two-step formula, with 50% of the amount above the base, capped at 50% of benefits, then 85% of the amount above the upper tier plus the lesser of 50% of benefits or the first-tier amount. They are illustrations; the official worksheet governs your return.</p>
      <div className="overflow-x-auto"><table className="w-full text-sm"><caption>Three illustrations (all figures annual)</caption><thead><tr><th scope="col">Case</th><th scope="col">Benefits</th><th scope="col">Other income</th><th scope="col">Provisional income</th><th scope="col">Taxable benefits</th></tr></thead><tbody>
<tr><th scope="row">Single, low income</th><td>$20,000</td><td>$10,000</td><td>$20,000</td><td>$0 (under $25,000)</td></tr>
<tr><th scope="row">Single, mid income</th><td>$24,000</td><td>$20,000</td><td>$32,000</td><td>$3,500 (14.6% of benefits)</td></tr>
<tr><th scope="row">Single, higher income</th><td>$30,000</td><td>$40,000</td><td>$55,000</td><td>$22,350 (74.5% of benefits)</td></tr>
<tr><th scope="row">Married filing jointly</th><td>$36,000</td><td>$30,000</td><td>$48,000</td><td>$9,400 (26.1% of benefits)</td></tr>
</tbody></table></div>
      <p>How the mid-income case works: half of $24,000 is $12,000, so provisional income is $20,000 + $12,000 = $32,000, which is $7,000 above the $25,000 base. Half of $7,000 is $3,500, below the $12,000 cap, so $3,500 is taxable. In the higher-income case, provisional income is $40,000 + $15,000 = $55,000. That is $21,000 above $34,000, and 85% of it is $17,850. Add the lesser of $15,000 (half of benefits) or $4,500 (half of the $9,000 gap between $25,000 and $34,000), which is $4,500, for $22,350. The 85% cap would allow $25,500, so $22,350 stands. The taxable amount is added to your other income and taxed at your ordinary rates, not at a flat 85%.</p>

      <h2>Which income pushes me over the line?</h2>
      <ul className="list-disc pl-5">
        <li><strong>Traditional IRA and 401(k) withdrawals</strong> raise adjusted gross income and provisional income.</li>
        <li><strong>Roth conversions</strong> count in the year of conversion. See our <Link href="/blog/roth-conversion-tax-planning-2026">Roth conversion planning guide</Link>.</li>
        <li><strong>Qualified Roth distributions</strong> are not part of adjusted gross income. Check the <Link href="/blog/roth-ira-five-year-rule-qualified-distributions-2026">Roth IRA 5-year rule</Link> to see when withdrawals qualify.</li>
        <li><strong>Required minimum distributions</strong> are ordinary income. See <Link href="/blog/required-minimum-distributions-2026">RMD rules</Link>.</li>
        <li><strong>Tax-exempt interest</strong> is added back for the test even though it is not taxed.</li>
      </ul>

      <h2>Can I lower the tax on my benefits?</h2>
      <p>Common legal approaches include timing IRA withdrawals, spreading Roth conversions across years, and managing capital gains. The rules interact with other thresholds, so run the numbers first. Our <Link href="/blog/retirement-income-taxes-2026">retirement income tax guide</Link> and the <Link href="/blog/senior-tax-deduction-6000-2026-schedule-1a">senior deduction guide</Link> cover related provisions, and the <Link href="/blog/medicare-irmaa-brackets-2026">Medicare IRMAA brackets</Link> are a separate income test that can raise Part B and Part D premiums. Estimate the result with the <Link href="/calculators/income-tax">income tax calculator</Link>.</p>

      <h2>Should I have tax withheld?</h2>
      <p>You can ask for withholding with Form W-4V or make quarterly estimated payments. If your benefit grows with the 2027 cost-of-living adjustment, recheck both. Read our <Link href="/blog/social-security-cola-2027">2027 COLA guide</Link> for the increase, and the <Link href="/blog/social-security-earnings-test-2027">earnings test guide</Link> if you still work before full retirement age.</p>

      <h2>Sources</h2>
      <p>IRS, <a href="https://www.irs.gov/faqs/social-security-income/regular-disability-benefits">Social Security income FAQ: regular and disability benefits</a> (page last reviewed or updated October 16, 2026, read December 30, 2026); IRS tax tip <a href="https://www.irs.gov/newsroom/irs-reminds-taxpayers-their-social-security-benefits-may-be-taxable">&quot;IRS reminds taxpayers their Social Security benefits may be taxable&quot;</a> (February 9, 2022, marked historical by the IRS); and <a href="https://www.irs.gov/publications/p915">Publication 915</a>, which names the worksheet. We could not open Publication 915 during this review, so the formula in the examples is the standard worksheet method and should be checked against the current Form 1040 instructions. FAQ topics reflect common search questions, not a source for any rule here.</p>
    </ReviewedGuide>
  );
}
