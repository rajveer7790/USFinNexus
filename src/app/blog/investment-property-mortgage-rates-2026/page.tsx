import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import RentalLoanCheck from './RentalLoanCheck';

const path = '/blog/investment-property-mortgage-rates-2026';
const url = `https://usfinnexus.com${path}`;
const title = 'Investment Property Mortgage: Down Payment, Fees and DSCR';
const description = 'See the real down payment minimums for a rental, the fee that raises investor rates, and when a DSCR loan makes sense. Test your deal with a calculator.';
const image = '/images/investment-property-mortgage-rates-2026.webp';
const alt = 'Fannie Mae investor fee on a 400,000 dollar rental: 14,025 dollars with 15 percent down, 10,800 dollars with 20 percent down and 6,375 dollars with 25 percent down';

export const metadata: Metadata = completeEditorialMetadata({
  title, description, authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', title, description, url, publishedTime: '2026-05-26', modifiedTime: '2027-01-02', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['How much higher are mortgage rates on an investment property?', 'There is no fixed gap. Fannie Mae charges lenders an extra fee for rentals, from 1.125% to 4.125% of the loan. Lenders usually turn it into a higher rate, points or both. Ask for quotes with zero points to see the gap in your own offers.'],
  ['Can I buy an investment property with 15% down?', 'Yes, for a one-unit rental on a conventional Fannie Mae loan approved by its automated system. Two- to four-unit rentals need 25%. Expect mortgage insurance and the highest investor fee at 15%.'],
  ['What DSCR do lenders want?', 'Each lender sets its own minimum. A DSCR of 1.00 means the rent equals the payment. Above 1.00, rent covers the payment with something left. Ask how the lender measures rent and what happens to the rate at each level.'],
  ['Do DSCR loans have prepayment penalties?', 'Many do. A penalty often comes with a lower rate. Ask for the length, the yearly percentage and what triggers it, such as a sale or refinance. Then compare the same loan without one.'],
  ['Can I use rent to qualify for the mortgage?', 'Often yes. Fannie Mae counts 75% of the gross rent, then subtracts the full monthly payment. If you have less than 12 months of experience managing rentals, positive rent can cover that property’s payment but does not add extra income.'],
  ['Can I call it my primary home to get a lower rate?', 'Only if you will really live there. Fannie Mae’s standard is to move in within 60 days and stay at least one year, with limited exceptions. Lying about it on a loan application is mortgage fraud.'],
];

const T = 'text-sm [&_caption]:text-left [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]';
const N = 'max-sm:[&_td]:!px-1.5 max-sm:[&_th]:!px-1.5';
const fees: [string, string, string, number][] = [['15%', '$340,000', '4.125%', 14025], ['20%', '$320,000', '3.375%', 10800], ['25%', '$300,000', '2.125%', 6375], ['30%', '$280,000', '1.625%', 4550], ['40%', '$240,000', '1.125%', 2700]];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2026-05-26" modified="2027-01-02" image={image} alt={alt} faqs={faqs}
      answer={<>A conventional loan for a rental needs at least <strong>15% down for one unit</strong> or <strong>25% down for two to four units</strong> under Fannie Mae rules. Rates are higher because lenders pay an extra investor fee. Going from 20% to 25% down cuts that fee from 3.375% to 2.125% of the loan, so 25% is often the better deal.</>}
    >
      <div className="not-prose my-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-slate-900"><p className="font-bold">Key takeaways</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm"><li>The 20% down rule is a myth. The one-unit minimum is 15%, but it costs more.</li><li>The investor fee drops sharply at 25% down.</li><li>Plan on six months of payments in savings as well.</li><li>A DSCR above 1.00 does not mean the property makes money.</li></ul></div>

      <RentalLoanCheck />

      <h2>How much do I need to put down on a rental?</h2>
      <p>These are the limits in <a href="https://singlefamily.fanniemae.com/media/20786/display">Fannie Mae&apos;s Eligibility Matrix</a> dated August 5, 2026, for loans run through its automated system. Your lender can ask for more.</p>
      <div className="overflow-x-auto"><table className={`min-w-[280px] ${T} ${N}`}><caption>Smallest down payment or equity for a fixed-rate conventional loan</caption><thead><tr><th scope="col">What you are doing</th><th scope="col">1 unit</th><th scope="col">2 to 4 units</th></tr></thead><tbody>
        <tr><th scope="row">Buying a rental</th><td>15%</td><td>25%</td></tr>
        <tr><th scope="row">Refinancing, no cash out</th><td>25% equity</td><td>25% equity</td></tr>
        <tr><th scope="row">Cash-out refinance</th><td>25% equity</td><td>30% equity</td></tr>
        <tr><th scope="row">Buying a home you live in</th><td>3%</td><td>5%</td></tr>
      </tbody></table></div>
      <p>The 3% figure has extra conditions, such as a first-time buyer on the loan for some programs. The last row also shows why some people buy a small multi-unit building and live in one unit. The <Link href="/blog/house-hacking-guide-2026">house hacking guide</Link> explains that route and its rules.</p>

      <h2>Why are investment property rates higher?</h2>
      <p>When a lender sells your loan to Fannie Mae, it pays a fee for each risk factor. Renting the home out is one of them. You do not get a bill with this name on it. Lenders usually recover it with a higher rate or points.</p>
      <p>This is the cost on a $400,000 rental, using the <a href="https://singlefamily.fanniemae.com/media/9391/display">pricing matrix dated December 10, 2026</a>:</p>
      <div className="overflow-x-auto"><table className={`min-w-[280px] ${T} ${N}`}><caption>Investor fee by down payment on a $400,000 purchase</caption><thead><tr><th scope="col">Down payment</th><th scope="col">Loan</th><th scope="col">Fee rate</th><th scope="col">Fee</th></tr></thead><tbody>
        {fees.map(([d, l, r, f]) => <tr key={d}><th scope="row">{d}</th><td>{l}</td><td>{r}</td><td>${f.toLocaleString('en-US')}</td></tr>)}
      </tbody></table></div>
      <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
        <figcaption className="font-semibold">A bigger down payment shrinks the investor fee</figcaption>
        <div className="mt-3 space-y-3" aria-hidden="true">{fees.map(([d, , , f]) => (
          <div key={d}><div className="flex justify-between text-sm"><span>{d} down</span><span className="font-semibold">${f.toLocaleString('en-US')}</span></div><div className="mt-1 h-3 rounded bg-slate-100"><div className="h-full rounded bg-blue-700" style={{ width: `${(f / 15000) * 100}%` }} /></div></div>
        ))}</div>
        <p className="mt-3 text-xs text-slate-600">Scale runs from $0 to $15,000. Same data as the table. Your credit score, condo status and number of units can add more.</p>
      </figure>
      <p>Moving from 20% to 25% down takes $20,000 more cash and removes $4,425 of fees. You also borrow less. Going from 25% to 30% saves only $1,825, so keeping that cash for repairs may make more sense.</p>

      <h2>How much cash do I need after closing?</h2>
      <p>Lenders want to see money left over. <a href="https://selling-guide.fanniemae.com/sel/b3-4.1-01/minimum-reserve-requirements">Fannie Mae&apos;s reserve rule</a> calls for six months of the full payment on an investment property. If you already have mortgages on other rentals, you also need a share of what you owe on them:</p>
      <ul className="list-disc pl-5"><li><strong>1 to 4 financed properties:</strong> 2% of those balances</li><li><strong>5 or 6:</strong> 4%</li><li><strong>7 to 10:</strong> 6%</li></ul>
      <p>The home you live in and the one you are buying are left out of that percentage.</p>

      <h2>Will the rent help me qualify?</h2>
      <p>It can, but lenders do not count all of it. Under <a href="https://selling-guide.fanniemae.com/sel/b3-3.8-02/rental-income-subject-property">Fannie Mae&apos;s rental income rule</a>, they take 75% of the gross rent and subtract the full payment.</p>
      <p>Say rent is $2,900, and the payment with tax and insurance is $2,546. The lender counts $2,175. That leaves a gap of $371 a month, which is added to your debts. First-time landlords have one more limit. Positive rent can cancel out the property&apos;s own payment, but it cannot boost your income until you have 12 months of management experience.</p>

      <h2>Conventional or DSCR loan: which is better?</h2>
      <p>A <strong>DSCR loan</strong> is a private loan that looks mainly at whether rent covers the payment. DSCR stands for debt service coverage ratio. You divide rent by the payment. In the example above, $2,900 ÷ $2,546 is 1.14.</p>
      <div className="overflow-x-auto"><table className={`min-w-[460px] ${T}`}><caption>How the two loan types compare</caption><thead><tr><th scope="col">Question</th><th scope="col">Conventional</th><th scope="col">DSCR loan</th></tr></thead><tbody>
        <tr><th scope="row">What is checked</th><td>Your income, debts and credit</td><td>Rent against the payment, plus credit</td></tr>
        <tr><th scope="row">Who sets the rules</th><td>Fannie Mae or Freddie Mac, then the lender</td><td>Each lender</td></tr>
        <tr><th scope="row">Prepayment penalty</th><td>Not usual</td><td>Common, and it affects the rate</td></tr>
        <tr><th scope="row">Often suits</th><td>People with steady, documented income</td><td>Self-employed buyers or owners of many rentals</td></tr>
      </tbody></table></div>
      <p>Get a conventional quote first if you can qualify. DSCR quotes for the same deal can differ a lot, so ask each lender for the same down payment, points and penalty before you compare rates.</p>

      <h2>Does a good DSCR mean good cash flow?</h2>
      <p>No, and this catches new landlords. The ratio leaves out vacancy, repairs and management. With the same $2,900 rent, setting aside 25% for those costs leaves $2,175. The payment is $2,546. You would add $371 a month from your own pocket with a DSCR of 1.14.</p>
      <p>Check the return on your cash too. The <Link href="/blog/rental-property-cap-rate-cash-on-cash-return">cap rate and cash-on-cash guide</Link> and the <Link href="/calculators/rental-property">rental property calculator</Link> cover the full budget.</p>

      <h2>What if I live there first and rent it later?</h2>
      <p>That is allowed when the plan to live there is real. <a href="https://selling-guide.fanniemae.com/sel/b2-1.1-01/occupancy-types">Fannie Mae&apos;s occupancy rule</a> says you move in within 60 days and stay at least a year, unless an exception applies. If your plans change because of a job move or another event, tell the servicer and keep the paperwork.</p>

      <h2>Questions to ask every lender</h2>
      <ol className="list-decimal pl-5">
        <li>What is the rate with zero points at 20% down and at 25% down?</li>
        <li>How much is the total of points and lender fees in dollars?</li>
        <li>How many months of reserves do you need, and can retirement savings count?</li>
        <li>Do you use the lease or the appraiser&apos;s market rent?</li>
        <li>Is there a prepayment penalty? For how long and how much?</li>
        <li>Will you lend if the property is held in an LLC?</li>
      </ol>
      <p>Put the offers side by side with our <Link href="/blog/loan-estimate-comparison-checklist-2026">Loan Estimate comparison worksheet</Link>. Some business-purpose loans do not come with a standard Loan Estimate, so ask for the same numbers in writing.</p>

      <h2>Sources</h2>
      <p>Fannie Mae: <a href="https://singlefamily.fanniemae.com/media/20786/display">Eligibility Matrix</a>, <a href="https://singlefamily.fanniemae.com/media/9391/display">Loan-Level Price Adjustment Matrix</a>, <a href="https://selling-guide.fanniemae.com/sel/b3-4.1-01/minimum-reserve-requirements">reserves</a>, <a href="https://selling-guide.fanniemae.com/sel/b3-3.8-02/rental-income-subject-property">rental income</a> and <a href="https://selling-guide.fanniemae.com/sel/b2-1.1-01/occupancy-types">occupancy</a>. Checked January 2, 2027. The example uses a $300,000 loan at 7% for 30 years with $550 a month for tax and insurance. The 7% is an example, not a quoted rate.</p>
    </ReviewedGuide>
  );
}
