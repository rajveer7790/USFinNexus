import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import QmFeeTest from './QmFeeTest';

const path = '/blog/qualified-mortgage-points-and-fees-limits-2027';
const url = 'https://usfinnexus.com' + path;
const title = '2027 QM Points and Fees Limits: Chart, Calculator, Examples';
const description = 'See the 2027 qualified mortgage points and fees limits by loan amount, test your Loan Estimate with a free calculator, and learn which fees count.';
const image = '/images/qualified-mortgage-points-and-fees-limits-2027.webp';
const alt = 'Chart of the 2027 qualified mortgage points and fees limits by total loan amount';
const date = '2026-12-15';
const rule = 'https://www.govinfo.gov/content/pkg/FR-2026-12-10/html/2026-25165.htm';
const regZ32 = 'https://www.consumerfinance.gov/rules-policy/regulations/1026/32/';
const regZ43 = 'https://www.consumerfinance.gov/rules-policy/regulations/1026/43/';

export const metadata: Metadata = completeEditorialMetadata({
  title, description, alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, publishedTime: date, modifiedTime: date, images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [{ url: 'https://usfinnexus.com' + image, alt }] },
});

const faqs: [string, string][] = [
  ['What is the 2027 points and fees limit for a qualified mortgage?', 'For a total loan amount of $143,215 or more, points and fees generally cannot exceed 3% of the total loan amount. The cap is $4,296 for loans from $85,929 to $143,214, 5% from $28,643 to $85,928, $1,432 from $17,902 to $28,642, and 8% below $17,902.'],
  ['When do the 2027 QM points and fees limits take effect?', 'The CFPB final rule published December 10, 2026 takes effect January 1, 2027. If your loan closes near the year-end, ask the lender which year’s limits its points-and-fees test used.'],
  ['Why did the QM points and fees limits go up for 2027?', 'Regulation Z adjusts the dollar amounts every year for inflation. The 2027 amounts reflect a 3.8% increase in the Consumer Price Index for All Urban Consumers from April 2025 to April 2026.'],
  ['Do discount points count toward the 3% cap?', 'Sometimes. Up to two bona fide discount points are excluded if the interest rate before the discount is no more than one percentage point above the average prime offer rate. If it is more than one but no more than two points above, up to one bona fide discount point is excluded. Points that do not buy a lower rate are counted.'],
  ['Does title insurance count as points and fees?', 'A bona fide third-party charge that the lender, loan originator or an affiliate does not keep is generally excluded. Title and other real-estate-related fees paid to an affiliate of the lender are counted unless the rule’s exceptions apply.'],
  ['Does loan officer compensation count toward points and fees?', 'Compensation a lender pays its own employee loan officer is excluded. Compensation paid to a mortgage broker counts, whether you pay it or the lender pays it, but a fee you pay a broker is not counted twice.'],
  ['Does mortgage insurance count toward the QM limit?', 'FHA, VA, USDA and other federal or state agency guaranty or insurance premiums are excluded. Private mortgage insurance paid monthly after closing is excluded. An upfront private premium is excluded only up to the FHA upfront amount and only if it is refundable pro rata.'],
  ['Are prepaid interest and escrow deposits included?', 'No. Interest is excluded, and amounts held for future payment of taxes are excluded. Those items still raise your cash to close, so compare them separately.'],
  ['What happens if my loan goes over the points and fees limit?', 'The loan cannot be a qualified mortgage. The lender may lower fees, change the pricing, offer a different loan, or decline to make it. Ask for the itemized test before you lock or sign.'],
  ['Is the QM points and fees limit the same as the HOEPA high-cost trigger?', 'No. The QM cap is generally 3% for larger loans. The HOEPA high-cost test uses a higher 5% trigger for loans of $28,643 or more in 2027, or the lesser of 8% and $1,432 for smaller loans. A loan can pass one test and fail the other.'],
];

const counts: [string, string, string][] = [
  ['Origination and underwriting fees (Section A)', 'Counted', 'Lender charges in the finance charge are points and fees.'],
  ['Discount points (Section A)', 'Partly', 'Up to two bona fide points may be excluded, depending on how the undiscounted rate compares with APOR.'],
  ['Mortgage broker compensation', 'Counted', 'Counted whether you or the lender pays it, once.'],
  ['Lender’s own loan officer pay', 'Not counted', 'Compensation a creditor pays its own employee is excluded.'],
  ['Title, appraisal or credit report from an independent company (Sections B and C)', 'Not counted', 'Bona fide third-party charges the lender and its affiliates do not keep are excluded.'],
  ['Title or settlement fees paid to a lender affiliate', 'Counted', 'Affiliate charges are counted unless the rule’s narrow exceptions apply.'],
  ['FHA, VA or USDA guarantee and insurance premiums', 'Not counted', 'Federal and state agency program premiums are excluded.'],
  ['Prepaid interest, homeowners insurance, escrow for taxes (Sections F and G)', 'Not counted', 'Interest and amounts held for future taxes are excluded.'],
  ['Upfront credit life or debt cancellation premiums', 'Counted', 'Premiums paid at or before closing are included.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published={date} modified={date} image={image} alt={alt} faqs={faqs}
      answer={<>From January 1, 2027, a qualified mortgage’s points and fees generally cannot exceed <strong>3% of the total loan amount for loans of $143,215 or more</strong>. Smaller loans get a higher cap: <strong>$4,296</strong> for $85,929 to $143,214, <strong>5%</strong> for $28,643 to $85,928, <strong>$1,432</strong> for $17,902 to $28,642, and <strong>8%</strong> below $17,902.</>}>

      <h2 id="qm-points-and-fees-chart">2027 QM points and fees chart, compared with 2026</h2>
      <p>The Consumer Financial Protection Bureau published its <a href={rule}>annual Regulation Z threshold adjustment</a> on December 10, 2026. Every loan-size cutoff and dollar cap rose about 3.8%, in line with consumer prices. The percentage caps did not change.</p>
      <div className="overflow-x-auto">
        <table>
          <caption>Qualified mortgage points and fees limits, all QM categories</caption>
          <thead><tr><th scope="col">2027 total loan amount</th><th scope="col">2027 limit</th><th scope="col">2026 loan amount</th><th scope="col">2026 limit</th></tr></thead>
          <tbody>
            <tr><td>$143,215 or more</td><td>3% of loan</td><td>$137,958 or more</td><td>3% of loan</td></tr>
            <tr><td>$85,929 to $143,214</td><td>$4,296</td><td>$82,775 to $137,957</td><td>$4,139</td></tr>
            <tr><td>$28,643 to $85,928</td><td>5% of loan</td><td>$27,592 to $82,774</td><td>5% of loan</td></tr>
            <tr><td>$17,902 to $28,642</td><td>$1,432</td><td>$17,245 to $27,591</td><td>$1,380</td></tr>
            <tr><td>Under $17,902</td><td>8% of loan</td><td>Under $17,245</td><td>8% of loan</td></tr>
          </tbody>
        </table>
      </div>
      <p>The tiers fit together without a jump. At $143,215, 3% works out to $4,296.45, almost exactly the flat $4,296 cap below it. At $85,929, 5% is also $4,296.45. So a slightly larger loan never gets a sharply lower dollar limit.</p>
      <p>One loan size shows why the update matters. A $140,000 loan fell in the 3% tier in 2026, a $4,200 cap. In 2027 it falls in the flat tier, so the cap is $4,296. The same $4,250 of fees fails the 2026 test and passes the 2027 test.</p>

      <h2 id="calculator">Check your Loan Estimate: QM points and fees test calculator</h2>
      <p>Use the fees from page 2 of your Loan Estimate. Pick an example to see a pass, a fail and a year-to-year change, then enter your own numbers. Nothing you type leaves your browser.</p>
      <QmFeeTest />

      <h2 id="what-counts">What counts as points and fees? Tap each fee</h2>
      <p>The definition is in <a href={regZ32}>12 CFR 1026.32(b)(1)</a>, and the QM rule in <a href={regZ43}>12 CFR 1026.43(e)(3)</a> uses it. It is narrower than your closing costs. Open each line to see how it is treated.</p>
      <div className="not-prose my-6 space-y-2">
        {counts.map(([fee, verdict, why]) => (
          <details key={fee} className="group rounded-xl border border-slate-200 bg-white text-slate-900 open:shadow-sm">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
              <span className="flex-1">{fee}</span>
              <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-black ${verdict === 'Counted' ? 'bg-rose-100 text-rose-900' : verdict === 'Partly' ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-900'}`}>{verdict}</span>
              <span aria-hidden="true" className="shrink-0 text-slate-400 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none">▾</span>
            </summary>
            <p className="animate-fade-in border-t border-slate-100 px-4 py-3 text-sm text-slate-700 motion-reduce:animate-none">{why}</p>
          </details>
        ))}
      </div>
      <p>The rule also counts the maximum prepayment penalty the loan allows, and a prepayment penalty you would pay if the same lender or its affiliate refinances your existing loan. Separately, the “total loan amount” the test divides by is not always your note amount. It is the amount financed minus certain financed items that are already counted as points and fees.</p>

      <h2 id="examples">Three worked 2027 examples</h2>
      <h3>1. $350,000 purchase: discount points decide the result</h3>
      <p>The limit is 3%, or $10,500. The lender charges $4,200 in origination fees and two discount points, $7,000. If those points are bona fide and the undiscounted rate is within one percentage point of APOR, all $7,000 is excluded. Counted fees are $4,200, leaving $6,300 of room. If the points do not qualify for the exclusion, counted fees are $11,200 and the loan is $700 over the limit.</p>
      <h3>2. $140,000 refinance: the 2027 update helps</h3>
      <p>Fees are a $1,650 origination charge, $1,900 of broker compensation and a $700 title fee paid to the lender’s affiliate, for $4,250 counted. The 2027 cap of $4,296 leaves $46 of room. Under the 2026 cap of $4,200, the same loan would have been $50 over.</p>
      <h3>3. $60,000 loan: small fees, small margin</h3>
      <p>The 5% tier allows $3,000. A $1,800 origination fee, a $600 discount point that is not excluded and a $750 affiliate settlement fee add up to $3,150, so the loan is $150 over. Removing the affiliate fee or the point would bring it under.</p>
      <p>These figures are illustrations. A lender’s test can include items not shown here, so ask for its written points-and-fees calculation.</p>

      <h2 id="price-test">2027 QM rate-spread limits (APR over APOR)</h2>
      <p>A General QM must also pass a pricing test. The loan fails it if the APR exceeds the average prime offer rate by these amounts or more when the rate is set:</p>
      <div className="overflow-x-auto">
        <table>
          <caption>2027 General QM APR-APOR spread thresholds</caption>
          <thead><tr><th scope="col">Loan type and 2027 amount</th><th scope="col">Fails at</th></tr></thead>
          <tbody>
            <tr><td>First lien, $143,215 or more</td><td>2.25 points or more</td></tr>
            <tr><td>First lien, $85,929 to $143,214</td><td>3.5 points or more</td></tr>
            <tr><td>First lien, under $85,929</td><td>6.5 points or more</td></tr>
            <tr><td>Manufactured home, first lien, under $143,215</td><td>6.5 points or more</td></tr>
            <tr><td>Subordinate lien, $85,929 or more</td><td>3.5 points or more</td></tr>
            <tr><td>Subordinate lien, under $85,929</td><td>6.5 points or more</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="before-you-sign">What to ask your lender before you lock</h2>
      <ol>
        <li>Is this loan intended to be a qualified mortgage, and under which QM category?</li>
        <li>What total loan amount and which 2027 tier did your points-and-fees test use?</li>
        <li>Which fees did you count, and which discount points did you exclude as bona fide?</li>
        <li>What is the undiscounted interest rate, and how does it compare with APOR?</li>
        <li>Are any title, settlement or appraisal providers affiliated with you?</li>
      </ol>
      <p>Compare the answers with your Loan Estimate using our <Link href="/blog/loan-estimate-comparison-checklist-2026">Loan Estimate comparison checklist</Link>, total your cash to close with the <Link href="/calculators/closing-costs">closing cost calculator</Link>, and decide whether points pay off with the <Link href="/calculators/points-buydown">discount points break-even calculator</Link>. For the separate high-cost test, see the <Link href="/blog/hoepa-high-cost-mortgage-thresholds-2027">2027 HOEPA thresholds guide</Link>.</p>
      <p>Sources: <a href={rule}>CFPB final rule, 91 FR 80837 (December 10, 2026)</a>; <a href={regZ32}>Regulation Z §1026.32</a>; <a href={regZ43}>Regulation Z §1026.43</a>.</p>
    </ReviewedGuide>
  );
}
