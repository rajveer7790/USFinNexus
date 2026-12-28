import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import { PMMS } from '@/lib/market-data';
import { calcMonthlyPI } from '@/lib/formulas';

const path = '/blog/mortgage-payment-on-400000-home-2026';
const url = 'https://usfinnexus.com' + path;
const title = 'Mortgage Payment on a $400,000 Home: 2026 Examples';
const description = 'What is the monthly payment on a $400,000 house? See principal and interest at today’s Freddie Mac rate, plus taxes, insurance and the income you need.';
const image = '/images/mortgage-payment-on-400000-home-2026.webp';
const alt = 'Single-family house with a front porch and lawn';
const pmmsUrl = 'https://www.freddiemac.com/pmms';
const cfpbLe = 'https://www.consumerfinance.gov/owning-a-home/loan-estimate/';
const cfpbDti = 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-why-is-the-43-debt-to-income-ratio-important-en-1791/';
const hudFha = 'https://www.hud.gov/program_offices/housing/sfh/ins/sfh_ins';
const fhfaLimits = 'https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027';
const fanniePmi = 'https://singlefamily.fanniemae.com/';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  alternates: { canonical: url },
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  openGraph: {
    type: 'article', title, description, url,
    publishedTime: '2026-12-28', modifiedTime: '2026-12-28',
    images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }],
  },
});

const usd0 = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const usd2 = (n: number) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const price = 400000;
const r30 = PMMS.thirtyYear;
const r15 = PMMS.fifteenYear;
const downs = [0.2, 0.1, 0.05, 0.035];
const rows = downs.map(d => { const loan = price * (1 - d); return { d, down: price * d, loan, pi: calcMonthlyPI(loan, r30, 30) }; });
const base = rows[0];
const taxYear = price * 0.01;
const insYear = 1800;
const escrow = (taxYear + insYear) / 12;
const total = base.pi + escrow;
const income = total / 0.28 * 12;
const pi15 = calcMonthlyPI(base.loan, r15, 15);
const interest30 = base.pi * 360 - base.loan;
const interest15 = pi15 * 180 - base.loan;
const rateSteps = [-1, -0.5, 0, 0.5, 1].map(s => ({ rate: r30 + s, pi: calcMonthlyPI(base.loan, r30 + s, 30) }));
const chartMax = Math.ceil(rateSteps[4].pi / 1000) * 1000;

const faqs: [string, string][] = [
  ['What is the monthly payment on a $400,000 house?', `With 20% down, a $320,000 loan and a ${r30.toFixed(2)}% 30-year rate, principal and interest is about ${usd0(base.pi)} a month. Add property taxes, homeowners insurance and any mortgage insurance, and the total payment is higher. Your rate, down payment and local taxes can move the number by hundreds of dollars.`],
  ['How much income do I need for a $400,000 house?', `Lenders look at debt-to-income ratios, not a single income number. If you aim for housing costs near 28% of gross income, the example payment of about ${usd0(total)} a month implies roughly ${usd0(income)} a year before other debts. Lenders may approve higher ratios, so treat 28% as a planning guide, not a rule.`],
  ['How much is a down payment on a $400,000 house?', 'It depends on the loan. Twenty percent is $80,000 and avoids private mortgage insurance on a conventional loan. Smaller down payments are possible, such as 3.5% ($14,000) on an FHA loan, but they raise the loan amount and add mortgage insurance. Closing costs are separate.'],
  ['Does the payment include taxes and insurance?', 'The principal and interest portion does not. Most lenders collect property taxes and homeowners insurance monthly into an escrow account, so your actual bill is higher. Your Loan Estimate shows the projected total, including escrow and any mortgage insurance, in the Projected Payments section.'],
  ['How much can I save with a 15-year mortgage?', `At today’s average 15-year rate of ${r15.toFixed(2)}%, the same $320,000 loan has principal and interest near ${usd0(pi15)} a month. That is higher each month but the total interest is about ${usd0(interest15)} instead of ${usd0(interest30)} on the 30-year loan, a saving of roughly ${usd0(interest30 - interest15)}.`],
  ['Will the payment change over time?', 'A fixed-rate loan keeps principal and interest the same. Your total payment can still change because property taxes and insurance premiums change, and your escrow account adjusts. Adjustable-rate loans can change when the rate resets. Check your loan documents for the exact terms.'],
];

export default function Page() {
  return <ReviewedGuide title={title} description={description} path={path} published="2026-12-28" modified="2026-12-28"
    image={image} alt={alt} faqs={faqs}
    answer={<>With 20% down on a $400,000 home, a 30-year loan at {r30.toFixed(2)}% costs about {usd0(base.pi)} a month in principal and interest. With an illustrative {usd0(escrow)} for taxes and homeowners insurance, the estimate is {usd0(total)} a month before HOA dues or any mortgage insurance.</>}>
    <aside className="my-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 sm:px-5" aria-label="Key takeaways">
      <p className="!my-0"><strong>Key takeaways</strong></p>
      <ul className="!mb-0">
        <li>Principal and interest on a $320,000 loan at {r30.toFixed(2)}% for 30 years: {usd2(base.pi)} a month.</li>
        <li>Every half-point of rate changes the payment by roughly {usd0(rateSteps[3].pi - rateSteps[2].pi)}.</li>
        <li>Taxes and insurance, estimated here at {usd0(escrow)} a month, bring the example total to {usd0(total)}.</li>
        <li>A smaller down payment raises the payment and usually adds mortgage insurance.</li>
      </ul>
    </aside>
    <h2>What is the monthly payment on a $400,000 home?</h2>
    <p>The core of a mortgage payment is principal and interest. We use the standard formula behind our <Link href="/calculators/mortgage-calculator">mortgage calculator</Link>. The rate is Freddie Mac’s 30-year fixed average of {r30.toFixed(2)}% for the week of {PMMS.label}, from the <a href={pmmsUrl}>Primary Mortgage Market Survey</a>, and it is a national average, not a quote. Your own rate depends on your credit, loan type and points.</p>
    <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
      <table className="my-0 w-full text-sm">
        <caption className="px-3 py-3 text-left">Principal and interest on a {usd0(price)} home, 30-year fixed at {r30.toFixed(2)}%</caption>
        <thead><tr><th scope="col" className="px-3 py-2">Down payment</th><th scope="col" className="px-3 py-2">Amount down</th><th scope="col" className="px-3 py-2">Loan amount</th><th scope="col" className="px-3 py-2">Principal and interest</th></tr></thead>
        <tbody>{rows.map(r => <tr key={r.d}><th scope="row" className="px-3 py-2">{(r.d * 100).toFixed(r.d === 0.035 ? 1 : 0)}%</th><td className="px-3 py-2">{usd0(r.down)}</td><td className="px-3 py-2">{usd0(r.loan)}</td><td className="px-3 py-2">{usd2(r.pi)}</td></tr>)}</tbody>
      </table>
    </div>
    <p>The table excludes mortgage insurance, which most lenders require when you put down less than 20% on a conventional loan, and which FHA loans charge in a different way. Read our guides on <Link href="/blog/pmi-explained-cost-removal-2026">PMI cost and removal</Link> and <Link href="/blog/fha-mortgage-pmi-mip-2026">FHA mortgage insurance</Link> for the add-on cost. Check the <a href={hudFha}>HUD single family insurance pages</a> for FHA terms.</p>
    <h2>What does the full payment look like with taxes and insurance?</h2>
    <p>Add escrow to the 20%-down example. These two inputs are assumptions for illustration, not averages: property tax of 1% of the price ({usd0(taxYear)} a year) and homeowners insurance of {usd0(insYear)} a year. Real figures vary widely by county and by home.</p>
    <ul>
      <li>Principal and interest: <strong>{usd2(base.pi)}</strong></li>
      <li>Property tax: {usd0(taxYear)} ÷ 12 = <strong>{usd2(taxYear / 12)}</strong></li>
      <li>Homeowners insurance: {usd0(insYear)} ÷ 12 = <strong>{usd2(insYear / 12)}</strong></li>
      <li>Estimated total: <strong>{usd2(total)}</strong></li>
    </ul>
    <p>Your lender’s <a href={cfpbLe}>Loan Estimate</a> shows these pieces for your actual loan. If your tax bill or insurance premium jumps, the escrow account can change your payment, as in our guide to <Link href="/blog/escrow-shortage-mortgage-payment-jump-2026">escrow shortages and payment jumps</Link>.</p>
    <h2>How much does the interest rate change the payment?</h2>
    <figure className="my-6 rounded-xl border border-slate-200 p-4" aria-labelledby="rate-comparison-caption">
      <figcaption id="rate-comparison-caption" className="font-semibold">Monthly principal and interest on a $320,000 loan</figcaption>
      <ul className="!my-3 !list-none !space-y-3 !p-0">
        {[rateSteps[0], rateSteps[2], rateSteps[4]].map(({ rate, pi }) => (
          <li key={rate} className="!p-0">
            <div className="flex justify-between gap-3 text-sm"><span>{rate.toFixed(2)}%</span><span>{usd2(pi)} per month</span></div>
            <div aria-hidden="true" className="mt-1 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <div className="h-full rounded-full bg-sky-700 dark:bg-sky-400" style={{ width: (pi / chartMax) * 100 + '%' }} />
            </div>
          </li>
        ))}
      </ul>
      <p className="!my-0 text-sm">Scale is $0 to {usd0(chartMax)} per month. The middle example uses Freddie Mac’s {PMMS.label} average. The other two rates illustrate a one-point change in either direction for the same 30-year loan.</p>
    </figure>
    <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
      <table className="my-0 w-full text-sm">
        <caption className="px-3 py-3 text-left">Principal and interest on a $320,000, 30-year loan at different rates</caption>
        <thead><tr><th scope="col" className="px-3 py-2">Rate</th><th scope="col" className="px-3 py-2">Monthly principal and interest</th><th scope="col" className="px-3 py-2">Change vs. {r30.toFixed(2)}%</th></tr></thead>
        <tbody>{rateSteps.map(s => <tr key={s.rate}><th scope="row" className="px-3 py-2">{s.rate.toFixed(2)}%</th><td className="px-3 py-2">{usd2(s.pi)}</td><td className="px-3 py-2">{s.pi - rateSteps[2].pi === 0 ? '—' : (s.pi > rateSteps[2].pi ? '+' : '−') + usd0(Math.abs(s.pi - rateSteps[2].pi))}</td></tr>)}</tbody>
      </table>
    </div>
    <p>A full percentage point moves the payment by roughly {usd0(rateSteps[4].pi - rateSteps[2].pi)} a month on this loan. That is why buyers compare quotes and ask about points. Our <Link href="/blog/mortgage-points-buydown-calculator">discount points calculator guide</Link> shows when buying down the rate pays off, and the <Link href="/blog/mortgage-refinance-break-even-2026">refinance break-even guide</Link> helps if rates fall later.</p>
    <h2>How much income do you need for a $400,000 house?</h2>
    <p>Lenders measure debt-to-income, or DTI: your monthly debts divided by your gross monthly income. The <a href={cfpbDti}>CFPB’s explanation of DTI</a> describes why the ratio matters. A common planning target is housing costs near 28% of gross income, with total debts near 36% — see our <Link href="/blog/28-36-rule-explained-lender-standards">28/36 rule guide</Link>. Using the example total of {usd2(total)}: {usd2(total)} ÷ 0.28 = {usd0(total / 0.28)} of gross monthly income, or about <strong>{usd0(income)}</strong> a year. Other debts such as car loans and student loans lower the amount you can borrow. Lenders can approve higher ratios under some programs, but a tighter budget leaves less room for repairs. Test your own numbers with the <Link href="/calculators/affordability">affordability calculator</Link> and our <Link href="/blog/how-much-house-can-i-afford-2026">how much house can I afford guide</Link>.</p>
    <h2>Is a 15-year loan worth the higher payment?</h2>
    <p>On the same $320,000 loan, the Freddie Mac 15-year average of {r15.toFixed(2)}% gives principal and interest of {usd2(pi15)} a month, versus {usd2(base.pi)} on the 30-year loan. Total interest over the full term is about {usd0(interest15)} on the 15-year loan and {usd0(interest30)} on the 30-year loan. The shorter loan saves roughly {usd0(interest30 - interest15)} in interest, but it demands {usd0(pi15 - base.pi)} more each month. Our <Link href="/blog/30-year-vs-15-year-mortgage-2026">30-year vs. 15-year comparison</Link> covers the trade-offs, including flexibility.</p>
    <h2>Does a $400,000 home need a jumbo loan?</h2>
    <p>The loan amounts in these examples are below the conforming loan limit. Eligibility and pricing still depend on the borrower, the property and the lender. The limit is set by the Federal Housing Finance Agency and published on its <a href={fhfaLimits}>conforming loan limit page</a>; see our <Link href="/blog/2027-conforming-loan-limits">2027 conforming loan limits guide</Link> for the new numbers. Fannie Mae and Freddie Mac set eligibility rules on loans they buy, including <a href={fanniePmi}>mortgage insurance requirements</a>, so lender rules can differ from the examples here.</p>
    <h2>How should you use these numbers?</h2>
    <p>Use the table to build a range, not a single answer. Start with the payment you are comfortable with, then work backward to a price and down payment. Get Loan Estimates from at least three lenders so you can compare rate, fees and escrow on the same day, as in our <Link href="/blog/loan-estimate-comparison-checklist-2026">Loan Estimate comparison checklist</Link>. All examples assume a fixed-rate loan, excellent credit and no points, and do not include HOA dues, which can add to your monthly cost.</p>
  </ReviewedGuide>;
}
