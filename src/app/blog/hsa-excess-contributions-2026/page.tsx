import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/hsa-excess-contributions-2026';
const url = 'https://usfinnexus.com' + path;
const title = 'Excess HSA Contributions in 2026: How to Fix Them';
const description = 'Find your actual HSA excess, request a return of excess and earnings, and match the correction to Forms 8889 and 5329 before filing your 2026 taxes.';
const image = '/images/hsa-excess-contributions-2026.webp';
const alt = 'Hands reviewing health savings account paperwork beside a calculator and notebook';
const pub = 'https://www.irs.gov/publications/p969';
const form = 'https://www.irs.gov/instructions/i8889';
const excise = 'https://www.irs.gov/instructions/i5329';
const limits = 'https://www.irs.gov/pub/irs-drop/rp-25-19.pdf';
const pub2026 = 'https://www.irs.gov/pub/irs-dft/p969--dft.pdf';
const form2026 = 'https://www.irs.gov/pub/irs-pdf/i8889.pdf';

export const metadata: Metadata = completeEditorialMetadata({
  title, description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: {
    type: 'article', title, description, url, publishedTime: '2026-12-22', modifiedTime: '2026-12-27',
    images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['https://usfinnexus.com' + image] },
});

const faqs: [string, string][] = [
  ['Can I simply spend the extra money on medical care?', 'A normal HSA distribution does not automatically correct an excess contribution. Ask your custodian about its return-of-excess process and the attributable earnings before taking money out.'],
  ['Does an employer deposit count toward my HSA limit?', 'Yes. Employer deposits and your own eligible contributions generally share the annual limit. Include payroll contributions only once when adding up your deposits.'],
  ['What if I already filed my return?', 'If you timely filed, the IRS instructions describe a possible six-month correction window measured from the return due date without extensions. An amended return and any necessary revised forms are required for that procedure. Check the instructions with your tax preparer.'],
  ['Will I owe a tax if I leave the excess in the account?', 'Generally, a 6% excise tax can apply for each year an excess remains. Form 5329 calculates the amount, subject to its rules and account-value limit. A later eligible contribution year may allow you to absorb some excess.'],
  ['What is the deadline to remove an excess HSA contribution for 2026?', 'To avoid the 6% tax on the amount withdrawn, remove the excess and its earnings by the due date of your 2026 return, including extensions. For most filers the unextended date is April 15, 2027. Ask your custodian how early it needs your request so the correction posts in time.'],
  ['How much is the HSA contribution limit for 2026?', 'For 2026, the IRS limit is $4,400 for self-only HDHP coverage and $8,750 for family coverage. People age 55 or older can add a $1,000 catch-up. Employer deposits and your own contributions count toward the same limit, and partial-year eligibility can lower it.'],
];

export default function Page() {
  return <ReviewedGuide title={title} description={description} path={path} published="2026-12-22" modified="2026-12-27"
    image={image} alt={alt} faqs={faqs}
    answer={<>If you put too much into your HSA for 2026, first calculate your actual annual limit and total deposits. Contact the custodian for a return of excess contributions and attributable earnings by the tax return due date, including extensions. An ordinary withdrawal may leave the excess unresolved.</>}>
    <h2>Start by checking whether you actually have an excess</h2>
    <p>It is easy to spot a large deposit in your HSA and assume something went wrong. The deposit alone cannot tell you whether you exceeded your limit. Your allowable amount depends on your coverage and eligibility during the year, and your employer may have contributed on your behalf. Before moving money, put your records together and calculate the difference.</p>
    <p>For 2026, the basic annual limits are $4,400 for self-only coverage and $8,750 for family coverage for someone eligible all year. The IRS published these amounts in <a href={limits}>Revenue Procedure 2025-19</a>, and the <a href={pub2026}>2026 draft of Publication 969</a> repeats them as of December 27, 2026. An eligible account holder age 55 or older can generally add a $1,000 catch-up contribution. The catch-up belongs to that person and must go into an HSA in their name. Partial-year eligibility and a spouse sharing the family limit can change the calculation.</p>
    <h3>Gather deposits from every source</h3>
    <p>Download your HSA transaction history and look for the tax year assigned to each contribution. Check your final pay stub for payroll deductions and employer deposits. If you changed jobs, ask the former employer for its year-to-date figures too. A transfer between your own HSAs is different from a new contribution, so keep transfer records separate. Check whether a personal deposit made early in the following year was designated for the prior tax year.</p>
    <p>Be careful with the W-2. Box 12 code W generally includes employer contributions and contributions made through a cafeteria plan. Adding the entire code W amount to all payroll deductions from your pay stub can count the same money twice. Compare the forms with the actual account history and ask payroll to explain discrepancies. The <a href={form}>IRS instructions for Form 8889</a> explain which amounts belong on each line.</p>
    <h2>Three examples of checking the limit</h2>
    <p>These examples assume full-year eligibility, no catch-up and no other contributions. They are planning illustrations, not individual tax calculations. Employer deposits include any payroll contributions counted in that column. Subtract the applicable limit from total contributions to find an excess, if any.</p>
    <div className="overflow-x-auto">
      <table>
        <caption>Illustrative 2026 HSA deposits and excess, in dollars</caption>
        <thead><tr><th scope="col">Coverage</th><th scope="col">Employer / payroll</th><th scope="col">Personal</th><th scope="col">Limit</th><th scope="col">Excess</th></tr></thead>
        <tbody>
          <tr><th scope="row">Self-only</th><td>$1,000</td><td>$3,800</td><td>$4,400</td><td>$400</td></tr>
          <tr><th scope="row">Family</th><td>$1,500</td><td>$7,600</td><td>$8,750</td><td>$350</td></tr>
          <tr><th scope="row">Self-only</th><td>$600</td><td>$3,800</td><td>$4,400</td><td>$0</td></tr>
        </tbody>
      </table>
    </div>
    <figure>
      <svg role="img" aria-labelledby="chart-title chart-desc" viewBox="0 0 440 150" className="w-full max-w-xl">
        <title id="chart-title">Illustrative excess contributions in dollars</title>
        <desc id="chart-desc">Example one has 400 dollars excess, example two has 350 dollars, and example three has zero dollars.</desc>
        <g fill="currentColor" fontSize="13"><text x="0" y="29">Example 1</text><text x="0" y="74">Example 2</text><text x="0" y="119">Example 3</text></g>
        <g fill="#137c83"><rect x="85" y="12" width="280" height="24" rx="3"/><rect x="85" y="57" width="245" height="24" rx="3"/></g>
        <g fill="currentColor" fontSize="13"><text x="372" y="29">$400</text><text x="337" y="74">$350</text><text x="90" y="119">$0</text></g>
      </svg>
      <figcaption>Excess dollars in the three examples above. Source: illustrative deposits and IRS limits in Revenue Procedure 2025-19; checked December 27, 2026.</figcaption>
    </figure>
    <p>In the first example, the account received $4,800, which is $400 above the limit. In the second, $9,100 exceeds $8,750 by $350. In the third, $4,400 exactly matches the limit. If you have money in more than one HSA, the limit still applies across your accounts. Use the <Link href="/blog/hsa-contribution-limits-2026">2026 HSA eligibility and limits guide</Link> to check the coverage rules before relying on a full-year example. If you are planning ahead, our <Link href="/blog/hsa-contribution-limits-2027">2027 HSA contribution limits guide</Link> lists next year's room.</p>
    <h2>Ask the custodian for a return of excess</h2>
    <p>If you confirm an excess, contact the HSA custodian and ask specifically for its return-of-excess contribution procedure. Explain the tax year and amount. The custodian may need a form and will calculate the net income attributable to the amount being returned. That calculation can reflect investment gains or losses. Ask how it will document the transaction and when it needs your request to complete the correction on time.</p>
    <p>Under <a href={pub}>IRS Publication 969</a>, a timely withdrawal of excess contributions can avoid the excise tax on the amount withdrawn if you meet the conditions. The deadline is generally the due date of your return, including extensions, for the year the contribution was made. You must also withdraw the income earned on the excess and include those earnings in income for the year received. Check your actual filing deadline, particularly if you have an extension or disaster-related relief.</p>
    <h3>Why an ordinary withdrawal can cause confusion</h3>
    <p>Taking a distribution through the debit card or paying yourself back for a medical expense does not automatically designate a return of excess. A normal distribution and a corrective distribution have different reporting rules. If you already withdrew money, tell the custodian exactly what happened before submitting another request. Ask your tax preparer whether the transaction can be corrected and how it should appear on your return.</p>
    <h2>Match the correction to your tax forms</h2>
    <p>Form 8889 reports HSA contributions and distributions. Employer contributions above the allowable limit are generally taxable. If the excess is already included in box 1 of your W-2, do not add it to income again. If it is not included, the IRS says to report the excess as other income. Personal excess contributions are not deductible. Check the actual forms and payroll records before entering an adjustment.</p>
    <p>The <a href={form}>Form 8889 instructions</a> (see also the <a href={form2026}>2026 version</a>) explain how to report returned excess and related earnings. Keep the custodian confirmation and any tax documents it issues. The year you receive the earnings may differ from the year of the contribution. If the correction happens after you file, discuss whether an amended return is needed before changing your records.</p>
    <h3>When Form 5329 matters</h3>
    <p>The <a href={excise}>Form 5329 instructions</a> describe the excise tax on excess HSA contributions. Generally, the tax is 6% and can recur while an excess remains. The form applies its own calculation, including an account-value limit. A $400 excess would produce $24 at 6% before that limit and other adjustments. A timely qualifying correction can change the result, so do not treat that illustration as your tax bill.</p>
    <h2>What if you missed the correction deadline?</h2>
    <p>There may still be a way to address the excess. If you timely filed your return, the IRS instructions describe a procedure to withdraw the excess within six months of the due date without extensions and file an amended return with a specified statement. The procedure has conditions. Have a preparer review your filing dates and the instructions before relying on it.</p>
    <p>Publication 969 also explains that an excess left in the HSA may be deductible in a later year to the extent you have unused contribution room. You need to be eligible in that later year. If you contribute the full new limit, there is no unused room to absorb the old excess. Track the carryover and use Form 5329 to calculate any remaining excise tax. Avoid making an unplanned distribution simply to clear the balance on your statement.</p>
    <h2>How does the last-month rule and testing period affect an excess?</h2>
    <p>If you are an eligible individual on December 1, the first day of the last month of a calendar tax year, the last-month rule can treat you as eligible for the whole year and let you contribute the full annual limit. <a href={pub}>Publication 969</a> attaches a testing period to that rule. For 2026 it runs from December 1, 2026 through December 31, 2027. If you stop being eligible during the testing period, other than because of death or disability, you must include in income the contributions that would not otherwise have been allowed, and a 10% additional tax applies. That calculation is made on Part III of Form 8889, separately from the 6% excise tax on an ordinary excess. Do not rely on the full-year limit if you expect to enroll in Medicare or change plans in 2027.</p>
    <h2>Prevent the next payroll deposit from adding to the problem</h2>
    <p>If payroll is still depositing money, contact the benefits team now. Ask when a change to your election takes effect and whether another employer deposit is scheduled. A payroll cutoff can mean one more deposit arrives after you change the election. Ask for the expected total in writing, then revisit the amount to be corrected after the final deposit posts.</p>
    <p>If your coverage changed during the year, list each month and the coverage in force on its first day. Medicare enrollment, other health coverage and changes between self-only and family coverage can affect eligibility. If Medicare is the reason your eligibility changed, read <Link href="/blog/hsa-medicare-when-to-stop-contributions">when to stop HSA contributions before Medicare</Link>. Ask a tax professional to check the month-by-month calculation rather than assuming the annual maximum applies.</p>
    <p>For next year, subtract expected employer deposits from your confirmed limit and divide the remaining room by the pay periods left. If your employer contribution is variable, leave some room and check again after each deposit. The <Link href="/calculators/income-tax">income tax calculator</Link> can help you explore how a change in taxable income affects a broader budget. It cannot determine HSA eligibility or prepare the correction forms.</p>
    <h2>Keep a simple correction record</h2>
    <p>Save the contribution history, coverage dates, payroll totals, custodian request and confirmation together. Note the year of the original contribution, the date of the corrective payment and the earnings reported. When you prepare your return, reconcile those records with the W-2 and HSA tax forms. If something does not match, contact the custodian or payroll team before filing. A clear record makes it easier to explain why a contribution appears on one form and a correction appears on another.</p>
  </ReviewedGuide>;
}
