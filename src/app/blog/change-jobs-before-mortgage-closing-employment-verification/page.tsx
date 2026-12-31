import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/change-jobs-before-mortgage-closing-employment-verification';
const url = `https://usfinnexus.com${path}`;
const title = 'Changing Jobs Before Mortgage Closing: What Lenders Check';
const description = 'Can a new job derail your mortgage? See how lenders re-verify employment before closing, what an offer letter can and cannot do, and what to do first.';
const image = '/images/change-jobs-before-mortgage-closing-employment-verification.webp';
const alt = 'Two document folders, a house key and a pen on a desk before a mortgage closing';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', title, description, url, publishedTime: '2026-12-31', modifiedTime: '2026-12-31', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['Can I change jobs after mortgage preapproval?', 'You can, but the approval was based on the job and pay you showed the lender. A new employer, a different pay structure or a gap in pay can change the file. Tell your loan officer before you accept an offer, not after, so the lender can tell you what it would need.'],
  ['Does the lender check my job again before closing?', 'Yes. For employment income, Fannie Mae generally uses a 10-business-day window ending on the note date, with a 15-business-day alternative for eligible recent-pay-period documentation. Its guide also permits verification after closing but before loan delivery. Lenders may impose stricter timing.'],
  ['What happens if I quit my job before closing on a house?', 'Most lenders will stop or pause the loan, because the income used to qualify is gone. If you start a new job, the lender may be able to requalify you using the new offer, but that depends on the loan type, the pay and your reserves.'],
  ['Can I use a job offer letter to qualify for a mortgage?', 'Sometimes. Fannie Mae allows an accepted, fully executed, non-contingent offer or contract for future employment. For a start on or after the note date, the lender can sometimes confirm unchanged offer terms directly with the employer instead of obtaining a pay stub. Some paths require fixed-base pay and additional financial resources. Not every lender offers it.'],
  ['Is a job change in the same field a problem?', 'It is usually easier. A move to a similar role with equal or higher base pay often needs a new pay stub and a verification call. A move to commission, bonus or self-employment income is harder, because lenders look for a stable record of that income.'],
  ['What if I get laid off or lose hours before closing?', 'Tell your lender right away. Lenders must resolve employment changes and discrepancies, and a layoff usually stops a conventional approval until you have new documented income. A signed offer from a new employer may restart the process.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2026-12-31" modified="2026-12-31" image={image} alt={alt} faqs={faqs}
      answer={<>Yes, a job change before closing can matter. Lenders re-verify employment shortly before the note date, and a new employer, lower base pay or a gap can force a new review. <strong>Tell your loan officer before you accept an offer.</strong> A signed offer letter can sometimes keep the loan alive.</>}
    >
      <div className="not-prose my-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-slate-900"><p className="font-bold">Key takeaways</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm"><li>Employment is checked again close to closing, not just at preapproval.</li><li>A lender can lean on a signed offer letter in some cases, but it may need additional documented financial resources.</li><li>Pay type matters: fixed salary is easier than bonus, commission or self-employment income.</li><li>Ask your loan officer first. The wrong move at the wrong time can end the approval.</li></ul></div>

      <h2>Will changing jobs ruin my mortgage approval?</h2>
      <p>Not always, but it can. A mortgage approval rests on income that is stable and likely to continue. When the job behind that income changes, the lender has to decide again whether you still qualify. A new job at the same or higher fixed pay in the same field is often manageable. A gap in pay, a drop in base pay, a switch to commission or a move into self-employment is far harder to approve quickly.</p>
      <p>If you are still shopping, see our guide on <Link href="/blog/mortgage-preapproval-prequalification">mortgage preapproval vs. prequalification</Link> to see what a lender actually reviewed on the first pass.</p>

      <h2>How do lenders re-verify employment before closing?</h2>
      <p>Fannie Mae&apos;s <a href="https://selling-guide.fanniemae.com/sel/b3-3.1-04/verbal-verification-employment">Selling Guide section on verbal verification of employment</a> sets the timing most conventional lenders follow. As of its October 7, 2026 version:</p>
      <div className="overflow-x-auto"><table className="w-full text-sm [&_caption]:text-left [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]"><caption>When employment must be verified, by income type (Fannie Mae Selling Guide)</caption><thead><tr><th scope="col">Income type</th><th scope="col">Verification window before the note date</th></tr></thead><tbody>
<tr><th scope="row">Employment income (pay stubs, W-2)</th><td>No more than 10 business days; up to 15 business days when documentation dated within 15 business days shows the most recent completed pay period</td></tr>
<tr><th scope="row">Self-employment or Schedule K-1 under 25% ownership</th><td>No more than 120 calendar days</td></tr>
<tr><th scope="row">Military service members</th><td>A Leave and Earnings Statement dated within 120 days may be used</td></tr>
</tbody></table></div>
      <p>These are standard pre-note timing windows. The Fannie Mae guide also permits verbal verification after closing and before loan delivery, and DU-validated employment follows its specific close-by date. The guide requires lenders to identify and resolve employment changes or discrepancies. Some lenders check again on the day of closing, so do not assume your last check was the final one. FHA, VA and USDA lenders follow their own program rules, so ask which ones apply to you.</p>

      <h2>Can a job offer letter replace a pay stub?</h2>
      <p>For a new job, Fannie Mae&apos;s <a href="https://selling-guide.fanniemae.com/sel/b3-3.3-03/employment-offers-or-contracts">rules on employment offers or contracts</a> describe two paths:</p>
      <ul className="list-disc pl-5">
        <li><strong>Option 1 (pay stub before delivery):</strong> the lender generally obtains a recent pay stub supporting the income in the offer, plus employment verification, before delivering the loan. For a job starting on or after the note date, direct confirmation from the employer that the offer terms remain unchanged is an alternative. The qualifying income is the monthly pay stated in the offer.</li>
        <li><strong>Option 2 (no pay stub before delivery):</strong> limited to purchases of a one-unit principal residence with fixed base pay. The start date must be within 30 days before or 90 days after the note date. The lender must confirm any employment conditions are satisfied before closing and obtain the required employment verification or eligible employer confirmation. Additional documented resources must cover either six months of the new home&apos;s PITIA (principal, interest, taxes, insurance and applicable association dues), or DTI-counted monthly obligations for the gap until the start date plus one month. Eligible current net income may count toward the second test, in addition to reserves.</li>
      </ul>
      <p>Both paths require a fully executed, accepted, non-contingent offer or contract identifying the employer, borrower, job, type and rate of pay, and start date. The additional Option 2 resources are on top of normal reserve requirements. Neither path applies if the employer is a family member or an interested party to the sale. A lender may also set stricter rules than Fannie Mae. Treat the offer letter as a way to ask, not a promise.</p>

      <h2>How do I check the math before I accept an offer?</h2>
      <p>Lenders compare monthly debts to gross monthly income. Here is a worked example with numbers we checked by running them. A buyer qualifies with a new house payment (principal, interest, taxes and insurance) of $2,300 and other debts of $500 a month:</p>
      <div className="overflow-x-auto"><table className="w-full text-sm [&_caption]:text-left [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]"><caption>Example: how a pay change moves the debt-to-income ratio</caption><thead><tr><th scope="col">Scenario</th><th scope="col">Gross monthly income</th><th scope="col">Total monthly debts</th><th scope="col">Debt-to-income</th></tr></thead><tbody>
<tr><th scope="row">Current job</th><td>$7,500</td><td>$2,800</td><td>37.3%</td></tr>
<tr><th scope="row">New job, $12,000 less a year</th><td>$6,500</td><td>$2,800</td><td>43.1%</td></tr>
<tr><th scope="row">New job, $12,000 more a year</th><td>$8,500</td><td>$2,800</td><td>32.9%</td></tr>
</tbody></table></div>
      <p>$2,800 divided by $7,500 is 37.3%, and $2,800 divided by $6,500 is 43.1%. A lender may allow higher ratios for some loans, but the change shows why a lower paycheck can stop a loan that was fine last week. Try your own numbers in the <Link href="/calculators/dti">debt-to-income calculator</Link> and read <Link href="/blog/front-end-vs-back-end-dti-2026">front-end vs. back-end DTI</Link> for the limits lenders use. The <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-why-is-the-43-debt-to-income-ratio-important-en-1791/">CFPB explains the debt-to-income ratio</a> in plain language.</p>

      <h2>Which job changes are easier, and which are harder?</h2>
      <ul className="list-disc pl-5">
        <li><strong>Easier:</strong> same field, same or higher fixed salary, signed offer, no gap in pay.</li>
        <li><strong>Harder:</strong> a pay cut, a move from salary to commission or bonus, a new field, a long gap before the first paycheck.</li>
        <li><strong>Hardest:</strong> leaving to start a business or become self-employed. Lenders look for a track record of that income. See <Link href="/blog/schedule-k1-income-mortgage">how lenders treat Schedule K-1 income</Link> for the related rules.</li>
      </ul>

      <h2>What should I do before I give notice?</h2>
      <ol className="list-decimal pl-5">
        <li><strong>Call your loan officer first</strong> and ask exactly what they would need from the new employer.</li>
        <li><strong>Get the offer in writing</strong> with title, pay, start date and any conditions.</li>
        <li><strong>Ask whether your start date matters.</strong> The timing against the note date can decide which path applies.</li>
        <li><strong>Check your cash.</strong> Some paths require reserves. Our guide to <Link href="/blog/mortgage-cash-reserves-after-closing-2026">cash reserves after closing</Link> shows how lenders count them.</li>
        <li><strong>Avoid new debt.</strong> Do not finance a car or open cards until after you close.</li>
        <li><strong>Plan for a delay.</strong> If your rate lock could run out, read <Link href="/blog/mortgage-rate-lock-expires-before-closing">what happens if a rate lock expires before closing</Link>.</li>
      </ol>

      <h2>What if the lender will not approve me with the new job?</h2>
      <p>You have a few choices: wait to start the job until after closing, ask the employer to delay the start date, ask another lender whether its rules differ, bring in a co-borrower, or pause the purchase. Check the contract before you move. Earnest money can be at risk if a financing contingency runs out, so ask your agent about the dates. Our <Link href="/blog/closing-disclosure-three-day-rule-2026">closing disclosure timing guide</Link> shows how late changes can reset the schedule.</p>

      <h2>What happens if I take temporary leave or lose hours?</h2>
      <p>A job change is not the only employment event a lender cares about. Fannie Mae&apos;s verification rules say that if an employer confirms a borrower is on temporary leave, the borrower is considered employed, but the lender still has to look at what income you will actually receive and when you return. Reduced hours, an unpaid leave of absence or a switch from full time to part time can change the income the lender may count. If any of these are possible before closing, raise them with your loan officer early rather than waiting for the verification call.</p>
      <h2>What mistakes make a job change worse?</h2>
      <ul className="list-disc pl-5">
        <li><strong>Quitting first and telling the lender later.</strong> The lender may not be able to count income that has already stopped.</li>
        <li><strong>Opening new credit.</strong> A new car loan or store card adds to your monthly debts and can push the ratio above the limit, as the example above shows.</li>
        <li><strong>Moving large sums of cash around.</strong> Unexplained deposits and transfers trigger extra document requests. See <Link href="/blog/gifted-down-payment-rules-documentation">gifted down payment documentation</Link> if family is helping.</li>
        <li><strong>Assuming a verbal promise is enough.</strong> Lenders want a written, signed offer with clear terms. Conditions such as a probation period or a background check can matter.</li>
        <li><strong>Ignoring the closing calendar.</strong> A new start date that lands after the note date can change which documents the lender accepts.</li>
      </ul>
      <h2>What documents should I gather after a job change?</h2>
      <p>Ask your loan officer for the exact list, but expect some combination of the signed offer letter, your first pay stub, a recent bank statement showing the deposit, a letter or call from the new employer confirming terms and, for the previous job, a final pay stub. If part of your pay is bonus or commission, expect the lender to ask for tax returns or a history of that income. Keep digital copies together so you can respond the same day, because slow replies are one of the most common reasons a closing date slips.</p>
      <p>If you are earlier in the process and still deciding how much house you can afford, our <Link href="/blog/how-much-house-can-i-afford-2026">how much house can you afford guide</Link> and the <Link href="/blog/debt-to-income-ratio-dti-calculator-2026">DTI guide</Link> show how lenders turn income into a maximum payment.</p>
      <h2>Sources</h2>
      <p>Fannie Mae Selling Guide <a href="https://selling-guide.fanniemae.com/sel/b3-3.1-04/verbal-verification-employment">verbal verification of employment</a> and <a href="https://selling-guide.fanniemae.com/sel/b3-3.3-03/employment-offers-or-contracts">employment offers or contracts</a> (versions dated October 7, 2026), the CFPB&apos;s <a href="https://www.consumerfinance.gov/owning-a-home/">Owning a Home tools</a>, its explanation of <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-a-closing-disclosure-en-1949/">the Closing Disclosure</a> and its <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-why-is-the-43-debt-to-income-ratio-important-en-1791/">debt-to-income guide</a>. Checked December 31, 2026. Lender rules differ, and this page uses Fannie Mae as a common example. We chose some questions from titles and previews of public search results and forum posts. They are not a source for any rule on this page.</p>
    </ReviewedGuide>
  );
}
