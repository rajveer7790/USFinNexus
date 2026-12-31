import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/mortgage-apr-vs-interest-rate-which-to-compare';
const url = `https://usfinnexus.com${path}`;
const title = 'Mortgage APR vs. Interest Rate: Which One to Compare';
const description = 'The rate sets your payment; the APR adds fees. See a worked example, where each number sits on your Loan Estimate, and when APR can mislead you.';
const image = '/images/mortgage-apr-vs-interest-rate-which-to-compare.webp';
const alt = 'Two mortgage estimate forms beside a calculator and a house key';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', title, description, url, publishedTime: '2026-12-31', modifiedTime: '2026-12-31', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['Is APR or interest rate more important on a mortgage?', 'Both matter. The interest rate sets your monthly principal and interest payment. The APR folds in points, broker fees and other finance charges, so it helps you compare total cost across lenders. If you plan to keep the loan a short time, the upfront fees in the APR matter more.'],
  ['Why is my mortgage APR higher than my interest rate?', 'The APR includes costs such as discount points, mortgage broker fees and other charges on top of the interest. Because it spreads those costs over the loan, it is usually higher than the rate. A large gap between the two usually signals large upfront fees or points.'],
  ['Where do I find the APR on my Loan Estimate?', 'The CFPB says the interest rate is on page 1 under Loan Terms, and the APR is on page 3 under Comparisons. Use page 3 to compare lenders side by side, and keep the same loan type and term in each quote.'],
  ['Does the APR include all closing costs?', 'No. The APR reflects the interest rate, points, mortgage broker fees and certain other finance charges. Costs such as an appraisal, title insurance and property taxes are generally not part of it. Always compare the full cash to close on the Loan Estimate too.'],
  ['Can I compare an adjustable-rate mortgage by APR?', 'Be careful. The CFPB notes that for an adjustable-rate loan, the APR does not reflect the maximum interest rate of the loan. Compare the rate caps, how often the rate adjusts and the worst-case payment as well, not only the APR.'],
  ['Should I pay points to lower my rate?', 'It depends on how long you keep the loan. Divide the cost of the points by the monthly savings to find the break-even month. If you may sell or refinance before that month, you may lose money. The example on this page shows a break-even of about 92 months.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2026-12-31" modified="2026-12-31" image={image} alt={alt} faqs={faqs}
      answer={<>The interest rate is the yearly cost of borrowing and sets your monthly principal and interest. The APR is broader: it adds points, broker fees and other finance charges, so it is usually higher. <strong>Use the APR to compare lenders, and use the rate to see your payment.</strong> Then check your break-even if you pay points.</>}
    >
      <div className="not-prose my-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-slate-900"><p className="font-bold">Key takeaways</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm"><li>Your payment depends on the rate, not the APR.</li><li>A lower rate with big fees can still be the costlier loan if you move or refinance early.</li><li>Compare quotes for the same loan type, term and day, using page 3 of each Loan Estimate.</li><li>APR leaves out costs like appraisal and title insurance, and it does not show an ARM&apos;s maximum rate.</li></ul></div>

      <h2>What is the difference between a mortgage APR and an interest rate?</h2>
      <p>The CFPB describes the <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-mortgage-interest-rate-and-an-apr-en-135/">interest rate as the yearly cost of borrowing, shown as a percentage, that does not reflect fees or other charges</a>. The APR is a broader measure: it reflects the interest rate, any points, mortgage broker fees and other charges, and it is usually higher than your rate.</p>
      <div className="overflow-x-auto"><table className="w-full text-sm [&_caption]:text-left [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]"><caption>Interest rate vs. APR at a glance</caption><thead><tr><th scope="col"></th><th scope="col">Interest rate</th><th scope="col">APR</th></tr></thead><tbody>
<tr><th scope="row">What it measures</th><td>Cost of the loan balance</td><td>Rate plus certain finance charges</td></tr>
<tr><th scope="row">Sets your monthly payment?</th><td>Yes</td><td>No</td></tr>
<tr><th scope="row">Includes points and broker fees?</th><td>No</td><td>Yes</td></tr>
<tr><th scope="row">Where on the Loan Estimate</th><td>Page 1, Loan Terms</td><td>Page 3, Comparisons</td></tr>
</tbody></table></div>
      <p>The federal Truth in Lending rules require lenders to disclose an APR so you can compare loans on a common basis. The rule is in <a href="https://www.law.cornell.edu/cfr/text/12/1026.22">12 CFR 1026.22</a>.</p>

      <h2>Worked example: lower rate or lower APR?</h2>
      <p>Two lenders quote the same $320,000, 30-year fixed loan. The payments below are principal and interest only, and we calculated them with the standard amortization formula and checked them by running the numbers. The APRs are our own estimates that treat the listed fees as prepaid finance charges. Your lender&apos;s Loan Estimate shows the official figure.</p>
      <div className="overflow-x-auto"><table className="w-full text-sm [&_caption]:text-left [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]"><caption>Example: two offers on a $320,000 30-year loan (illustrative)</caption><thead><tr><th scope="col"></th><th scope="col">Offer A</th><th scope="col">Offer B</th></tr></thead><tbody>
<tr><th scope="row">Interest rate</th><td>6.50%</td><td>6.25%</td></tr>
<tr><th scope="row">Finance charges paid upfront</th><td>$3,000</td><td>$7,800 (1.5 points of $4,800 plus $3,000)</td></tr>
<tr><th scope="row">Monthly principal and interest</th><td>$2,022.62</td><td>$1,970.30</td></tr>
<tr><th scope="row">Estimated APR</th><td>about 6.59%</td><td>about 6.49%</td></tr>
</tbody></table></div>
      <p>Offer B has the lower rate and APR. Its payment is about $52.32 lower each month, with $4,800 more due upfront. That gives a simple payment-based break-even of about 92 months. If you expect to sell or refinance, also compare the loan balances at that point. Test your own numbers in our <Link href="/calculators/points-buydown">points and buydown calculator</Link> and read <Link href="/blog/mortgage-points-buydown-calculator">how discount points work</Link>.</p>
      <h3>Compare costs at your expected payoff date</h3>
      <p>At payoff, your borrowing cost in this example equals the upfront charges plus interest paid by that date. Equivalently, add the upfront charges, payments made and remaining balance, then subtract the $320,000 borrowed. The scenarios assume scheduled payments and no taxes, insurance, payoff fees or time-value adjustment.</p>
      <div className="overflow-x-auto"><table className="w-full text-sm"><caption>Illustrative borrowing cost by payoff date, rounded to the nearest dollar</caption><thead><tr><th scope="col">When you pay off the loan</th><th scope="col">Offer A</th><th scope="col">Offer B</th></tr></thead><tbody>
        <tr><th scope="row">After 3 years</th><td>$64,349</td><td>$66,742</td></tr>
        <tr><th scope="row">After 5 years</th><td>$103,912</td><td>$104,697</td></tr>
        <tr><th scope="row">After 8 years</th><td>$160,873</td><td>$159,255</td></tr>
      </tbody></table></div>
      <p>Offer A costs about $785 less if you pay it off in five years. Offer B costs about $1,618 less after eight years. Your APR comparison and your planned payoff date can point to different offers, so run both checks before choosing a rate and fee combination.</p>

      <h2>How do I compare two mortgage offers correctly?</h2>
      <ol className="list-decimal pl-5">
        <li><strong>Match the loan.</strong> Same amount, term, loan type and lock period.</li>
        <li><strong>Get Loan Estimates the same day.</strong> Rates move daily. Our <Link href="/blog/loan-estimate-comparison-checklist-2026">Loan Estimate comparison checklist</Link> walks through each page.</li>
        <li><strong>Read page 1</strong> for rate and payment, <strong>page 2</strong> for closing costs and cash to close, and <strong>page 3</strong> for the APR.</li>
        <li><strong>Calculate break-even</strong> on any points or lender credits.</li>
        <li><strong>Ask for the loan to be re-quoted</strong> if a fee looks high. Our <Link href="/blog/closing-costs-itemized-breakdown-2026">itemized closing costs guide</Link> shows which fees are flexible.</li>
      </ol>
      <p>Use the CFPB&apos;s <a href="https://www.consumerfinance.gov/owning-a-home/">Owning a Home tools</a> and the weekly average in the <a href="https://www.freddiemac.com/pmms">Freddie Mac Primary Mortgage Market Survey</a> to see whether a quote is near the market.</p>

      <h2>When can APR mislead you?</h2>
      <ul className="list-disc pl-5">
        <li><strong>You will move or refinance soon.</strong> APR spreads upfront costs over the full term, so it understates their weight on a short hold.</li>
        <li><strong>Adjustable-rate loans.</strong> The CFPB notes that the APR does not reflect the maximum interest rate of the loan. See <Link href="/blog/adjustable-rate-mortgage-trends-2026">adjustable-rate mortgage trends</Link> for how caps work.</li>
        <li><strong>Different loan types.</strong> FHA loans include mortgage insurance costs and conventional loans handle private mortgage insurance differently, which can move the APR. Use total monthly payment and cash to close as well.</li>
        <li><strong>Costs left out.</strong> Appraisal, title insurance and prepaid taxes and insurance are generally not part of the APR.</li>
      </ul>
      <p>Lender credits work in the other direction: they can lower your cash to close and raise your rate. If you plan to stay a short time, a credit may be worth it. For how rates and the Fed relate, see <Link href="/blog/fed-vs-mortgage-rates-10-year-treasury-2026">the Fed vs. mortgage rates guide</Link>.</p>

      <h2>Can I use APR to compare a refinance?</h2>
      <p>Yes, with the same caution. A refinance has closing costs that the APR spreads over the whole new term, so check the break-even too. Our <Link href="/blog/mortgage-refinance-break-even-2026">refinance break-even guide</Link> shows how.</p>

      <h2>How do lender credits and no-cost loans change the comparison?</h2>
      <p>Some lenders offer a higher rate in exchange for a credit that offsets your closing costs. The credit lowers your cash to close but raises your monthly payment, and the APR usually looks lower than a loan with points because there are fewer upfront finance charges. That is the mirror image of the example above. If you expect to keep the loan for many years, a lower rate with points can win. If you expect to sell or refinance within a few years, a credit may cost less overall. Decide how long you expect to keep the home before you choose.</p>
      <h2>What mistakes do borrowers make with APR?</h2>
      <ul className="list-disc pl-5">
        <li><strong>Comparing a 15-year APR to a 30-year APR.</strong> The terms differ, so the numbers do not line up. Compare like terms only.</li>
        <li><strong>Choosing by APR alone.</strong> A lender with a slightly higher APR may have a lower payment you can afford, or lower cash to close that matters more to you.</li>
        <li><strong>Mixing quotes from different days.</strong> Rates change, so a quote from last week is not a fair comparison.</li>
        <li><strong>Confusing mortgage APR with credit card APR.</strong> A credit card APR is simply the yearly interest rate on the balance. A mortgage APR is a cost measure that folds in fees.</li>
        <li><strong>Ignoring the lock.</strong> A quote without a rate lock can move before closing. Read <Link href="/blog/mortgage-rate-lock-before-fed-meeting-2026">when to lock your rate</Link>.</li>
      </ul>
      <h2>Quick checklist for reading a Loan Estimate</h2>
      <ol className="list-decimal pl-5">
        <li>Confirm the loan amount, term and loan type match your other quotes.</li>
        <li>Note the interest rate and monthly principal and interest on page 1.</li>
        <li>Add up origination charges and points on page 2, and note the total cash to close.</li>
        <li>Check the APR on page 3, and use the comparison section to see total paid over five years if shown.</li>
        <li>Calculate break-even on any points, as in the example above.</li>
      </ol>
      <p>Once you pick a lender, make sure the final numbers match what you were quoted. Our guide to <Link href="/blog/closing-disclosure-three-day-rule-2026">the Closing Disclosure three-day rule</Link> explains when changes to the APR can reset the waiting period. To see how a payment is split between interest and principal, use the <Link href="/calculators/amortization">amortization calculator</Link>.</p>
      <h2>Does APR change if I buy points later or refinance?</h2>
      <p>Yes. The APR on a Loan Estimate describes that specific loan with those specific fees. If you refinance in three years, the new loan has its own rate, fees and APR, and the old APR no longer describes what you pay. That is why the break-even month, not the APR, is the better test for a loan you may not keep. A borrower who plans to stay in the home for a decade or more may care more about the long-run total interest. Our <Link href="/blog/mortgage-amortization-schedule-guide">amortization schedule guide</Link> shows how much of each payment goes to interest in the early years. In the example above, Offer A pays $2,022.62 a month on $320,000, so its first month of interest is about $1,733 ($320,000 x 6.50% / 12), and Offer B&apos;s first month is about $1,667 ($320,000 x 6.25% / 12). Those figures were checked by running the arithmetic.</p>
      <h2>Sources</h2>
      <p>CFPB: <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-mortgage-interest-rate-and-an-apr-en-135/">interest rate vs. APR</a> (last reviewed August 28, 2026), <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-an-apr-on-a-mortgage-en-135/">what is an APR on a mortgage</a> and <a href="https://www.consumerfinance.gov/compliance/compliance-resources/mortgage-resources/tila-respa-integrated-disclosures/tila-respa-integrated-disclosure-faqs/">the TILA-RESPA integrated disclosure FAQs</a>. Regulation Z, <a href="https://www.law.cornell.edu/cfr/text/12/1026.22">12 CFR 1026.22</a>. <a href="https://www.freddiemac.com/pmms">Freddie Mac PMMS</a>. Checked December 31, 2026. The example is illustrative and not an offer. We chose some questions from titles and previews of public search results and forum posts. They are not a source for any rule on this page.</p>
    </ReviewedGuide>
  );
}
