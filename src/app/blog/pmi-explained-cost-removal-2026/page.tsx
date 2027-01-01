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
  openGraph: { type: 'article', title, description, url, publishedTime: '2026-05-26', modifiedTime: '2027-01-01', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['How much is PMI on a $300,000 loan?', 'Using a typical range of 0.46% to 1.50% of the loan a year, PMI on a $300,000 loan is about $115 to $375 a month. Your credit score, down payment and lender decide where you land in that range.'],
  ['Does PMI go away automatically at 78%?', 'Usually, yes. For most mortgages on a single-family main home that closed on or after July 29, 1999, the servicer must end PMI on the date the balance is scheduled to reach 78% of the original value, as long as you are current.'],
  ['Does PMI go away after 5 years?', 'Not by itself. Five years matters only if you use a higher home value. On a Fannie Mae loan older than five years, you can ask to remove PMI when the balance is 80% or less of the current value.'],
  ['Can I remove PMI if my home value went up?', 'Often, but only if you ask. For a one-unit home with a Fannie Mae loan, the balance must be 75% or less of today\'s value when the loan is two to five years old, or 80% or less after five years. The servicer orders the valuation.'],
  ['Why did my servicer refuse to remove PMI?', 'Common reasons are a loan that is too new, a recent late payment, a second mortgage, or a valuation that came in low. Ask for the reason and the value used in writing, then fix that one item.'],
  ['Do I have to wait two years to remove PMI if I pay extra?', 'Not if you ask based on the original value. On a Fannie Mae loan, the two-year wait applies when you use a higher current value. If extra payments bring the balance to 80% of the original value, you can ask then.'],
  ['Is PMI tax deductible in 2026?', 'It can be again, starting with 2026 premiums, if you itemize. The deduction shrinks by 10% for each $1,000 or fraction above $100,000 of adjusted gross income. It is eliminated above $109,000. For married filing separately, the reduction is 10% per $500 or fraction above $50,000 and the deduction is eliminated above $54,500.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2026-05-26" modified="2027-01-01" image={image} alt={alt} faqs={faqs}
      answer={<>PMI usually costs about <strong>0.46% to 1.50% of your loan each year</strong>. That is roughly $153 to $500 a month on a $400,000 loan. You can ask to cancel it when your balance reaches <strong>80% of the home&apos;s original value</strong>. It should end on its own when the balance is scheduled to reach <strong>78%</strong>, if your payments are current.</>}
    >
      <div className="not-prose my-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-slate-900"><p className="font-bold">Key takeaways</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm"><li>PMI protects the lender, not you. It does not cover your payments if you lose your job.</li><li>You must ask at 80%. You do not have to ask at 78%, but check that it happened.</li><li>A higher home value can remove PMI sooner. The rules are stricter in the first five years.</li><li>FHA mortgage insurance follows different rules and often lasts for the life of the loan.</li></ul></div>
      <PmiRemovalCheck />

      <h2>What is PMI?</h2>
      <p>Private mortgage insurance (PMI) is insurance you pay for that protects your lender if you stop paying a conventional home loan. Lenders usually ask for it when you put down less than 20%. It lets you buy sooner with less cash, but it adds a monthly cost and builds no equity.</p>

      <h2>How much does PMI cost a month?</h2>
      <p>The Urban Institute puts typical premiums at 0.46% to 1.50% of the original loan each year, as <a href="https://www.bankrate.com/mortgages/basics-of-private-mortgage-insurance-pmi/">reported by Bankrate</a>. A higher credit score and a larger down payment push you toward the low end.</p>
      <div className="overflow-x-auto"><table className="min-w-[400px] text-sm [&_caption]:text-left [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]"><caption>Monthly PMI by loan size at the low and high end of the range</caption><thead><tr><th scope="col">Loan amount</th><th scope="col">At 0.46% a year</th><th scope="col">At 1.50% a year</th></tr></thead><tbody>
<tr><th scope="row">$200,000</th><td>$77</td><td>$250</td></tr>
<tr><th scope="row">$300,000</th><td>$115</td><td>$375</td></tr>
<tr><th scope="row">$400,000</th><td>$153</td><td>$500</td></tr>
<tr><th scope="row">$500,000</th><td>$192</td><td>$625</td></tr>
</tbody></table></div>
      <p>Your real number is on page 1 of the Loan Estimate, on the mortgage insurance line. Compare it between lenders, since PMI prices differ. The <Link href="/calculators/mortgage-calculator">mortgage calculator</Link> shows the full payment with PMI included.</p>

      <h2>When does PMI go away?</h2>
      <p>There are four ways it can end. The first three come from federal law and apply to most single-family main homes with loans that closed on or after July 29, 1999, according to the <a href="https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/">Consumer Financial Protection Bureau</a>.</p>
      <div className="overflow-x-auto"><table className="min-w-[400px] text-sm [&_caption]:text-left [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]"><caption>Four ways PMI can end on a conventional loan</caption><thead><tr><th scope="col">When</th><th scope="col">What you do</th><th scope="col">Main conditions</th></tr></thead><tbody>
<tr><th scope="row">Balance reaches 80% of original value</th><td>Ask the servicer in writing</td><td>Good payment history, no second mortgage, value has not dropped</td></tr>
<tr><th scope="row">Balance is scheduled to reach 78%</th><td>Nothing</td><td>Payments are current</td></tr>
<tr><th scope="row">Halfway through the loan term</th><td>Nothing</td><td>Payments are current; year 15 of a 30-year loan</td></tr>
<tr><th scope="row">Your home value rose</th><td>Ask the servicer</td><td>Investor rules on loan age, value and late payments</td></tr>
</tbody></table></div>
      <p>&ldquo;Original value&rdquo; means the lower of the price you paid and the appraisal when you bought. If you refinanced, it is the appraisal from the refinance.</p>

      <h2>Can I remove PMI because my home went up in value?</h2>
      <p>Yes, in many cases, but this path depends on who owns your loan. For a one-unit main home or second home, <a href="https://servicing-guide.fanniemae.com/svc/b-8.1-04/termination-conventional-mortgage-insurance">Fannie Mae&apos;s servicing rules</a> say:</p>
      <ul className="list-disc pl-5">
        <li><strong>Loan is two to five years old:</strong> the balance must be 75% or less of the current value.</li>
        <li><strong>Loan is more than five years old:</strong> the balance must be 80% or less of the current value.</li>
        <li><strong>Loan is under two years old:</strong> a rising market is not enough. Major improvements, such as a remodeled kitchen or added space, can qualify at 80%.</li>
      </ul>
      <p>Do not order your own appraisal first. The servicer has to get the valuation through its own process, so a report you bought may not count. See <Link href="/blog/pmi-removal-appraisal-value">what appraisal value you need</Link> before you pay for one.</p>

      <h3>I paid a lump sum. Do I still have to wait two years?</h3>
      <p>Not for that path. The two-year rule applies when you rely on a <strong>higher market value</strong>. If extra payments bring your balance down to 80% of the <strong>original</strong> value, Fannie Mae lets you ask based on that, with no minimum loan age. Tell the servicer, in writing, that you are asking for removal based on original value. People are often sent down the wrong path at this step.</p>

      <h3>The servicer&apos;s automated value is far too low. Now what?</h3>
      <p>For a request based on original value, Fannie Mae&apos;s system first checks an automated estimate. If that estimate is missing or comes in below your original value, you can still choose to have the home valued through the servicer. Ask what type of valuation it will order, what it costs and whether someone will see the inside. For a request based on current value, Fannie Mae requires an inspection of the interior and exterior.</p>
      <p>Before the visit, give the servicer a list of upgrades with dates and a few recent nearby sales. If the value still looks wrong, ask for the report and point out specific errors, such as the wrong square footage.</p>

      <h2>My servicer refused to remove PMI. What can I do?</h2>
      <p>Homeowners often report being turned down even with a lot of equity. Usually one rule is not met yet. Work through these in order:</p>
      <ol className="list-decimal pl-5">
        <li><strong>Ask which path they reviewed.</strong> Original value and current value have different limits. A request can be judged under the wrong one.</li>
        <li><strong>Ask for the denial in writing.</strong> On a Fannie Mae loan, the servicer must give the reason and the value it used.</li>
        <li><strong>Check your payment record.</strong> Fannie Mae looks for no payment 30 days late in the past 12 months and none 60 days late in the past 24.</li>
        <li><strong>Fix the gap.</strong> A small extra principal payment may be cheaper than waiting. The tool above shows the amount.</li>
        <li><strong>Escalate.</strong> Send a written notice of error, then file a complaint with the <a href="https://www.consumerfinance.gov/complaint/">CFPB</a> if the servicer ignores a legal deadline. Our <Link href="/blog/mortgage-servicer-error-letter">servicer error letter guide</Link> explains what to write.</li>
      </ol>

      <h2>PMI myths that cost people money</h2>
      <div className="overflow-x-auto"><table className="w-full text-sm [&_caption]:text-left [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]"><caption>Common beliefs about PMI and what the rules say</caption><thead><tr><th scope="col">What people believe</th><th scope="col">What the rules say</th></tr></thead><tbody>
<tr><th scope="row">PMI drops off after five years</th><td>No. Time alone does not end it before the halfway point of the loan.</td></tr>
<tr><th scope="row">PMI stops when my home gains value</th><td>No. A higher value helps only if you ask and meet the limits.</td></tr>
<tr><th scope="row">PMI ends by itself at 80%</th><td>No. At 80% you must ask. The automatic point is 78%, on the original payment schedule.</td></tr>
<tr><th scope="row">Paying extra makes it end sooner by itself</th><td>Not always. The automatic date follows the original schedule, so ask once you reach 80%.</td></tr>
<tr><th scope="row">I must refinance to remove it</th><td>No. A conventional loan can drop PMI without a refinance. Most newer FHA loans are different.</td></tr>
</tbody></table></div>

      <h2>Is removing PMI worth it?</h2>
      <p>Compare the cost with the months it saves. Suppose a valuation costs $500 and your PMI is $150 a month. You break even in a little over three months. If your loan would drop PMI in two months anyway, wait. Refinancing only to remove PMI is harder to justify, because closing costs are much higher and your new rate could be worse.</p>

      <h2>PMI vs. FHA mortgage insurance: what is the difference?</h2>
      <p>PMI is for conventional loans and can be cancelled. FHA loans have a mortgage insurance premium (MIP) instead. For most FHA loans since June 2013, annual MIP lasts 11 years if you put down 10% or more, and for the life of the loan if you put down less. Homeowners with enough equity often refinance into a conventional loan to end it. Compare both in the <Link href="/calculators/fha">FHA loan calculator</Link>.</p>

      <h2>Can I avoid PMI without 20% down?</h2>
      <ul className="list-disc pl-5">
        <li><strong>VA loan:</strong> no monthly mortgage insurance for eligible service members and veterans, though most pay a one-time funding fee.</li>
        <li><strong>Second mortgage (80-10-10):</strong> a second loan covers part of the down payment. Check its rate, and see how a <Link href="/blog/piggyback-mortgage-80-10-10-strategy">piggyback loan</Link> works.</li>
        <li><strong>Lender-paid PMI:</strong> you take a higher rate instead of a monthly premium. The higher rate stays until you refinance or sell. See <Link href="/blog/lender-paid-pmi-vs-borrower-paid">lender-paid vs. borrower-paid PMI</Link>.</li>
      </ul>

      <h2>Should I put 5% down now or wait until I have 20%?</h2>
      <p>This is one of the most argued questions among first-time buyers, and both sides have a point. Compare the numbers for your own case.</p>
      <p>Take a $400,000 home. With 5% down you need $20,000 and borrow $380,000. If PMI is $200 a month and lasts four years, it costs $9,600. With 20% down you need $80,000, so you must save $60,000 more. At $1,500 a month, that takes 40 months.</p>
      <ul className="list-disc pl-5">
        <li><strong>Buying sooner can make sense</strong> if you plan to stay, the full payment fits your budget and you keep cash for repairs.</li>
        <li><strong>Waiting can make sense</strong> if the payment is already tight, your credit score is about to improve or you may move soon.</li>
        <li><strong>Do not empty your savings to avoid PMI.</strong> PMI can end later. Money spent on the down payment is hard to get back in an emergency.</li>
      </ul>
      <p>A smaller down payment also means a larger loan, so you pay more interest as well as PMI. Test both cases in the <Link href="/calculators/down-payment">down payment calculator</Link>.</p>

      <h3>I am buying below market value from family. Will I still pay PMI?</h3>
      <p>Possibly. Lenders generally use the lower of the price and the appraisal, so a discount does not count as your down payment by itself. Ask the lender about a gift of equity, which a seller who is a relative can sometimes provide.</p>

      <h2>Can I deduct PMI on my taxes?</h2>
      <p>Yes, eligible homeowners can deduct qualified mortgage insurance premiums on their <strong>2026 federal return</strong>, which most individuals file in 2027. You have to itemize. The insurance contract must have been issued after December 31, 2006, and the premium must relate to qualifying home acquisition debt secured by your first or second home. The IRS identifies Schedule A line 8d in <a href="https://www.irs.gov/pub/irs-prior/p523--2026.pdf">Publication 523 for 2026 returns</a>.</p>

      <h3>Apply the income limit before totaling Schedule A</h3>
      <p>Reduce the otherwise eligible premium by 10% for every $1,000, including any fraction, by which adjusted gross income (AGI) exceeds $100,000. If you are married filing separately, reduce it by 10% for every $500 or fraction above $50,000. The deduction is zero when AGI exceeds $109,000, or $54,500 if filing separately. These amounts come from <a href="https://uscode.house.gov/us/usc/t26/s163/">26 U.S.C. §163(h)(3)(E)</a> and the <a href="https://www.irs.gov/pub/irs-dft/i1040sca--dft.pdf">IRS draft worksheet for 2026</a>. Use the final instructions when filing.</p>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm">
        <caption>2026 illustration. Assume $1,200 of otherwise eligible premiums, an itemized return, and a filing status other than married filing separately.</caption>
        <thead><tr><th scope="col">Adjusted gross income</th><th scope="col">Reduction</th><th scope="col">Premium deduction after the income limit</th></tr></thead>
        <tbody>
          <tr><th scope="row">$100,000</th><td>0%</td><td>$1,200</td></tr>
          <tr><th scope="row">$100,001</th><td>10%</td><td>$1,080</td></tr>
          <tr><th scope="row">$104,200</th><td>50%</td><td>$600</td></tr>
          <tr><th scope="row">$109,000</th><td>90%</td><td>$120</td></tr>
          <tr><th scope="row">$109,001</th><td>100%</td><td>$0</td></tr>
        </tbody>
      </table></div>
      <p>In the $104,200 example, $4,200 over the threshold counts as five steps, leaving half of the premium. The $600 is an itemized deduction, so compare your complete Schedule A total with the standard deduction before estimating a tax benefit. See the <Link href="/blog/2026-federal-tax-brackets-standard-deduction">2026 federal brackets and standard deduction guide</Link> for the amounts that apply to your filing status.</p>

      <h3>What to do if Form 1098 Box 5 is blank</h3>
      <ol>
        <li><strong>Check each mortgage separately.</strong> The <a href="https://www.irs.gov/instructions/i1098">IRS Form 1098 instructions</a> apply the $600 premium reporting threshold mortgage by mortgage. A blank box can reflect the reporting rule even if you paid premiums. Ask your servicer or mortgage insurer for the amount and keep the statements, especially if the loan was transferred during the year.</li>
        <li><strong>Check the premium period.</strong> Box 5 can include prepaid amounts. Under the <a href="https://www.irs.gov/pub/irs-dft/p936--dft.pdf">IRS draft 2026 Publication 936</a>, prepaid private or FHA premiums that cover future periods generally need to be allocated over the shorter of the mortgage term or 84 months, starting when the insurance was obtained. VA and Rural Housing Service premiums are exempt from that allocation rule. If the lender reports a shared loan under another co-borrower’s name, check your share before filing.</li>
        <li><strong>Enter the allowable amount.</strong> Apply the timing and income rules, then check line 8d against the final 2026 instructions. Keep Form 1098, your servicer’s premium records and the worksheet together so you can explain how you got the number.</li>
      </ol>

      <h2>Sources</h2>
      <p><a href="https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/">CFPB: when you can remove PMI</a>, last reviewed August 28, 2026. <a href="https://servicing-guide.fanniemae.com/svc/b-8.1-04/termination-conventional-mortgage-insurance">Fannie Mae Servicing Guide B-8.1-04</a>. <a href="https://uscode.house.gov/us/usc/t26/s163/">26 U.S.C. 163(h)</a> for the tax rule. <a href="https://www.bankrate.com/mortgages/basics-of-private-mortgage-insurance-pmi/">Bankrate</a>, citing the Urban Institute, for the cost range. We chose some of the questions from titles and previews of public forum posts shown in search results. They are not a source for any rule on this page.</p>
    </ReviewedGuide>
  );
}
