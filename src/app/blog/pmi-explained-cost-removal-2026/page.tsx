import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import PmiRemovalCheck from './PmiRemovalCheck';

const path = '/blog/pmi-explained-cost-removal-2026';
const url = `https://usfinnexus.com${path}`;
const title = 'How Much Is PMI and When Does It Go Away?';
const description = 'PMI often costs 0.46% to 1.5% of your loan a year. See when it ends at 80% or 78%, how a higher home value can help, and what to do if you are refused.';
const image = '/images/pmi-explained-cost-removal-2026.webp';
const alt = 'PMI milestones: ask at 80 percent of original value, automatic end at 78 percent, or halfway through the loan';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', title, description, url, publishedTime: '2026-05-26', modifiedTime: '2026-12-23', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['How much is PMI on a $300,000 loan?', 'Using a typical range of 0.46% to 1.50% of the loan a year, PMI on a $300,000 loan is about $115 to $375 a month. Your credit score, down payment and lender decide where you land in that range.'],
  ['Does PMI go away automatically at 78%?', 'Usually, yes. For most mortgages on a single-family main home that closed on or after July 29, 1999, the servicer must end PMI on the date the balance is scheduled to reach 78% of the original value, as long as you are current.'],
  ['Does PMI go away after 5 years?', 'Not by itself. Five years matters only if you use a higher home value. On a Fannie Mae loan older than five years, you can ask to remove PMI when the balance is 80% or less of the current value.'],
  ['Can I remove PMI if my home value went up?', 'Often, but only if you ask. For a one-unit home with a Fannie Mae loan, the balance must be 75% or less of today\'s value when the loan is two to five years old, or 80% or less after five years. The servicer orders the valuation.'],
  ['Why did my servicer refuse to remove PMI?', 'Common reasons are a loan that is too new, a recent late payment, a second mortgage, or a valuation that came in low. Ask for the reason and the value used in writing, then fix that one item.'],
  ['Is PMI tax deductible in 2026?', 'It can be again, starting with 2026 premiums, if you itemize. The deduction shrinks by 10% for each $1,000 of adjusted gross income over $100,000, so it is gone at just over $109,000.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2026-05-26" modified="2026-12-23" image={image} alt={alt} faqs={faqs}
      answer={<>PMI usually costs about <strong>0.46% to 1.50% of your loan each year</strong>. That is roughly $153 to $500 a month on a $400,000 loan. You can ask to cancel it when your balance reaches <strong>80% of the home&apos;s original value</strong>. It should end on its own when the balance is scheduled to reach <strong>78%</strong>, if your payments are current.</>}
    >
      <div className="not-prose my-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-slate-900"><p className="font-bold">Key takeaways</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm"><li>PMI protects the lender, not you. It does not cover your payments if you lose your job.</li><li>You must ask at 80%. You do not have to ask at 78%, but check that it happened.</li><li>A higher home value can remove PMI sooner. The rules are stricter in the first five years.</li><li>FHA mortgage insurance follows different rules and often lasts for the life of the loan.</li></ul></div>
      <PmiRemovalCheck />

      <h2>What is PMI?</h2>
      <p>Private mortgage insurance (PMI) is insurance you pay for that protects your lender if you stop paying a conventional home loan. Lenders usually ask for it when you put down less than 20%. It lets you buy sooner with less cash, but it adds a monthly cost and builds no equity.</p>

      <h2>How much does PMI cost a month?</h2>
      <p>The Urban Institute puts typical premiums at 0.46% to 1.50% of the original loan each year, as <a href="https://www.bankrate.com/mortgages/basics-of-private-mortgage-insurance-pmi/">reported by Bankrate</a>. A higher credit score and a larger down payment push you toward the low end.</p>
      <div className="overflow-x-auto"><table className="min-w-[560px] text-sm [&_caption]:text-left [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]"><caption>Monthly PMI by loan size at the low and high end of the range</caption><thead><tr><th scope="col">Loan amount</th><th scope="col">At 0.46% a year</th><th scope="col">At 1.50% a year</th></tr></thead><tbody>
<tr><th scope="row">$200,000</th><td>$77</td><td>$250</td></tr>
<tr><th scope="row">$300,000</th><td>$115</td><td>$375</td></tr>
<tr><th scope="row">$400,000</th><td>$153</td><td>$500</td></tr>
<tr><th scope="row">$500,000</th><td>$192</td><td>$625</td></tr>
</tbody></table></div>
      <p>Your real number is on page 1 of the Loan Estimate, on the mortgage insurance line. Compare it between lenders, since PMI prices differ. The <Link href="/calculators/mortgage-calculator">mortgage calculator</Link> shows the full payment with PMI included.</p>

      <h2>When does PMI go away?</h2>
      <p>There are four ways it can end. The first three come from federal law and apply to most single-family main homes with loans that closed on or after July 29, 1999, according to the <a href="https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/">Consumer Financial Protection Bureau</a>.</p>
      <div className="overflow-x-auto"><table className="min-w-[560px] text-sm [&_caption]:text-left [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]"><caption>Four ways PMI can end on a conventional loan</caption><thead><tr><th scope="col">When</th><th scope="col">What you do</th><th scope="col">Main conditions</th></tr></thead><tbody>
<tr><th scope="row">Balance reaches 80% of original value</th><td>Ask the servicer in writing</td><td>Good payment history, no second mortgage, value has not dropped</td></tr>
<tr><th scope="row">Balance is scheduled to reach 78%</th><td>Nothing</td><td>Payments are current</td></tr>
<tr><th scope="row">Halfway through the loan term</th><td>Nothing</td><td>Payments are current; year 15 of a 30-year loan</td></tr>
<tr><th scope="row">Your home value rose</th><td>Ask the servicer</td><td>Investor rules on loan age, value and late payments</td></tr>
</tbody></table></div>
      <p>&ldquo;Original value&rdquo; means the lower of the price you paid and the appraisal when you bought. If you refinanced, it is the appraisal from the refinance.</p>

      <h2>Can I remove PMI because my home went up in value?</h2>
      <p>Yes, in many cases, but this path depends on who owns your loan. For a one-unit main home or second home, <a href="https://servicing-guide.fanniemae.com/svc/b-8.1-04/termination-conventional-mortgage-insurance">Fannie Mae&apos;s servicing rules</a> say:</p>
      <ul>
        <li><strong>Loan is two to five years old:</strong> the balance must be 75% or less of the current value.</li>
        <li><strong>Loan is more than five years old:</strong> the balance must be 80% or less of the current value.</li>
        <li><strong>Loan is under two years old:</strong> a rising market is not enough. Major improvements, such as a remodeled kitchen or added space, can qualify at 80%.</li>
      </ul>
      <p>Do not order your own appraisal first. The servicer has to get the valuation through its own process, so a report you bought may not count. See <Link href="/blog/pmi-removal-appraisal-value">what appraisal value you need</Link> before you pay for one.</p>

      <h2>My servicer refused to remove PMI. What can I do?</h2>
      <p>Homeowners often report being turned down even with a lot of equity. Usually one rule is not met yet. Work through these in order:</p>
      <ol className="list-decimal pl-5">
        <li><strong>Ask which path they reviewed.</strong> Original value and current value have different limits. A request can be judged under the wrong one.</li>
        <li><strong>Ask for the denial in writing.</strong> On a Fannie Mae loan, the servicer must give the reason and the value it used.</li>
        <li><strong>Check your payment record.</strong> Fannie Mae looks for no payment 30 days late in the past 12 months and none 60 days late in the past 24.</li>
        <li><strong>Fix the gap.</strong> A small extra principal payment may be cheaper than waiting. The tool above shows the amount.</li>
        <li><strong>Escalate.</strong> Send a written notice of error, then file a complaint with the <a href="https://www.consumerfinance.gov/complaint/">CFPB</a> if the servicer ignores a legal deadline. Our <Link href="/blog/mortgage-servicer-error-letter">servicer error letter guide</Link> explains what to write.</li>
      </ol>

      <h2>Is removing PMI worth it?</h2>
      <p>Compare the cost with the months it saves. Suppose a valuation costs $500 and your PMI is $150 a month. You break even in a little over three months. If your loan would drop PMI in two months anyway, wait. Refinancing only to remove PMI is harder to justify, because closing costs are much higher and your new rate could be worse.</p>

      <h2>PMI vs. FHA mortgage insurance: what is the difference?</h2>
      <p>PMI is for conventional loans and can be cancelled. FHA loans have a mortgage insurance premium (MIP) instead. For most FHA loans since June 2013, annual MIP lasts 11 years if you put down 10% or more, and for the life of the loan if you put down less. Homeowners with enough equity often refinance into a conventional loan to end it. Compare both in the <Link href="/calculators/fha">FHA loan calculator</Link>.</p>

      <h2>Can I avoid PMI without 20% down?</h2>
      <ul>
        <li><strong>VA loan:</strong> no monthly mortgage insurance for eligible service members and veterans, though most pay a one-time funding fee.</li>
        <li><strong>Second mortgage (80-10-10):</strong> a second loan covers part of the down payment. Check its rate, and see how a <Link href="/blog/piggyback-mortgage-80-10-10-strategy">piggyback loan</Link> works.</li>
        <li><strong>Lender-paid PMI:</strong> you take a higher rate instead of a monthly premium. The higher rate stays until you refinance or sell. See <Link href="/blog/lender-paid-pmi-vs-borrower-paid">lender-paid vs. borrower-paid PMI</Link>.</li>
      </ul>
      <p>Waiting to save 20% is not always better. If prices or rents rise while you save, paying PMI for a few years can cost less.</p>

      <h2>Can I deduct PMI on my taxes?</h2>
      <p>Starting with 2026, mortgage insurance premiums count as home mortgage interest again under <a href="https://www.law.cornell.edu/uscode/text/26/163">federal tax law</a>. You must itemize to benefit. The deduction drops by 10% for each $1,000, or part of $1,000, that your adjusted gross income is over $100,000. For a married person filing separately, the steps are $500 over $50,000. If you take the standard deduction, PMI does not change your tax.</p>

      <h2>Sources</h2>
      <p><a href="https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/">CFPB: when you can remove PMI</a>, last reviewed August 28, 2026. <a href="https://servicing-guide.fanniemae.com/svc/b-8.1-04/termination-conventional-mortgage-insurance">Fannie Mae Servicing Guide B-8.1-04</a>. <a href="https://www.law.cornell.edu/uscode/text/26/163">26 U.S.C. 163(h)</a> for the tax rule. <a href="https://www.bankrate.com/mortgages/basics-of-private-mortgage-insurance-pmi/">Bankrate</a>, citing the Urban Institute, for the cost range. We read public homeowner forums to find common questions, not to source rules.</p>
    </ReviewedGuide>
  );
}
