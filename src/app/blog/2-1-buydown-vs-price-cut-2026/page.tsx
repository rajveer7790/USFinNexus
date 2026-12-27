import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/2-1-buydown-vs-price-cut-2026';
const url = 'https://usfinnexus.com' + path;
const title = '2-1 Buydown vs Price Cut vs Points: Which Saves More?';
const description = 'Compare a 2-1 buydown, a seller price cut and discount points with the same seller budget. See payments, break-even math and when each option wins.';
const image = '/images/2-1-buydown-vs-price-cut-2026.webp';
const alt = 'Calculator, house key, coins and a blank worksheet on a stone counter';
const fannieBuydown = 'https://selling-guide.fanniemae.com/sel/b2-1.4-04/temporary-interest-rate-buydowns';
const fannieIpc = 'https://selling-guide.fanniemae.com/sel/b3-4.1-02/interested-party-contributions-ipcs';
const freddieBuydown = 'https://sf.freddiemac.com/working-with-us/origination-underwriting/mortgage-products/mortgages-with-temporary-subsidy-buydown-plans';
const cfpbPoints = 'https://www.consumerfinance.gov/ask-cfpb/how-should-i-use-lender-credits-and-points-also-called-discount-points-en-136/';
const cfpbLoanEstimate = 'https://www.consumerfinance.gov/owning-a-home/loan-estimate/';
const hudInfo = 'https://www.hud.gov/sites/dfiles/SFH/documents/SFH_FHA_INFO_2023-64.pdf';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  alternates: { canonical: url },
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  openGraph: {
    type: 'article', title, description, url,
    publishedTime: '2026-09-14', modifiedTime: '2026-12-27',
    images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }],
  },
});

const faqs: [string, string][] = [
  ['Is a 2-1 buydown better than a price reduction?', 'Not usually on total dollars. In the example below, the same $7,283 as a price cut leaves you better off after 2, 5 and 10 years because it permanently lowers the loan. A buydown wins on cash flow in years one and two. Which matters more depends on your budget and plans.'],
  ['Do lenders qualify me at the bought-down rate?', 'For conventional loans, no. Fannie Mae requires lenders to qualify the borrower at the note rate, and Freddie Mac requires qualifying fixed-rate loans at the note rate as well. You should plan to afford the full payment. FHA, VA and USDA have their own rules, so ask your lender in writing.'],
  ['What happens to the buydown money if I refinance or sell?', 'It depends on the buydown agreement. Under Fannie Mae’s guide, unused funds can be credited to the payoff or returned to the borrower or lender as the agreement says, and an assuming buyer may keep the remaining subsidy. Ask who gets unused funds before you sign.'],
  ['How much can a seller contribute toward a buydown?', 'On conventional loans, Fannie Mae counts buydown costs in its interested-party contribution limits: 3% above 90% loan-to-value, 6% from 75.01% to 90%, and 9% at or below 75% for a primary or second home, and 2% for an investment property. Other loan types have different limits.'],
  ['Are discount points worth it if I might refinance?', 'Possibly not. Points cost cash up front and pay off only if you keep the loan past the break-even point. If rates fall and you refinance early, you may lose part of what you paid. Ask for a written quote and divide the cost by the monthly savings.'],
  ['What is the longest temporary buydown allowed?', 'Fannie Mae and Freddie Mac cap temporary buydowns at a 3 percentage point reduction and three years, so a 3-2-1 is the longest common structure. A 2-1 runs two years. Lender and loan-program rules can be stricter, and a few programs restrict adjustable-rate loans.'],
];

export default function Page() {
  return <ReviewedGuide title={title} description={description} path={path} published="2026-09-14" modified="2026-12-27"
    image={image} alt={alt} faqs={faqs}
    answer={<>A 2-1 buydown lowers your payment for two years, then returns to the full note-rate payment. A price cut permanently lowers the loan, and discount points permanently lower the rate. With the same seller dollars, a price cut usually saves more overall; a buydown helps most with early cash flow.</>}>
    <aside className="my-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 sm:px-5" aria-label="Key takeaways">
      <p className="!my-0"><strong>Key takeaways</strong></p>
      <ul className="!mb-0">
        <li>A 2-1 buydown is a temporary subsidy. The note rate and the full payment do not change.</li>
        <li>Conventional lenders qualify you at the note rate, not the lower early payment.</li>
        <li>With equal seller dollars, a price cut or points keeps working after year two; a buydown does not.</li>
        <li>Seller-paid buydowns count toward interested-party contribution limits.</li>
      </ul>
    </aside>
    <h2>How does a 2-1 buydown work?</h2>
    <p>In a 2-1 buydown, a lump sum is set aside at closing to cover the gap between your note-rate payment and a lower payment. In year one the payment is calculated at 2 percentage points below the note rate. In year two it is 1 point below. From year three on, you pay the full amount. Your loan is still written at the note rate. The extra money simply pays the difference to the servicer each month.</p>
    <p>Conventional rules set the outer limits. <a href={fannieBuydown}>Fannie Mae’s Selling Guide</a> says the reduction may not exceed 3% and the buydown period may not exceed three years, and that the lender must qualify the borrower at the note rate. <a href={freddieBuydown}>Freddie Mac’s temporary subsidy buydown rules</a> are similar: fixed-rate loans are qualified at the note rate, the initial rate may not be more than 3 points below it, and the buydown cannot run more than three years. HUD has also added temporary buydown guidance to its FHA Handbook 4000.1, as noted in <a href={hudInfo}>FHA INFO 2023-64</a>, so ask your lender how FHA treats it.</p>
    <h2>How do a buydown, a price cut and points compare?</h2>
    <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
      <table className="my-0 w-full text-sm">
        <caption className="px-3 py-3 text-left">Three ways to use the same seller budget</caption>
        <thead><tr><th scope="col" className="px-3 py-2">Option</th><th scope="col" className="px-3 py-2">What it changes</th><th scope="col" className="px-3 py-2">Best for</th><th scope="col" className="px-3 py-2">Main risk</th></tr></thead>
        <tbody>
          <tr><th scope="row" className="px-3 py-2">2-1 buydown</th><td className="px-3 py-2">Payment in years 1 and 2 only</td><td className="px-3 py-2">Early cash-flow relief</td><td className="px-3 py-2">Payment jumps in year 3</td></tr>
          <tr><th scope="row" className="px-3 py-2">Price cut</th><td className="px-3 py-2">Loan amount, permanently</td><td className="px-3 py-2">Keeping the home long term</td><td className="px-3 py-2">Small monthly savings</td></tr>
          <tr><th scope="row" className="px-3 py-2">Discount points</th><td className="px-3 py-2">Note rate, permanently</td><td className="px-3 py-2">Longer holding periods</td><td className="px-3 py-2">Lost if you refinance or sell early</td></tr>
        </tbody>
      </table>
    </div>
    <p>The <a href={cfpbPoints}>CFPB explains</a> that one point equals one percent of the loan amount and that how much a point lowers your rate varies by lender, loan type and market. It suggests comparing offers over a short, long and likely holding period, which is the approach used below.</p>
    <h2>What does the math look like with the same seller budget?</h2>
    <p>These figures are hypothetical, not a market quote. Assume a $400,000 price, 20% down ($80,000) and a $320,000 30-year fixed loan at a 6.50% note rate. All payments are principal and interest only. I calculated them with the same payment formula used in our mortgage calculators.</p>
    <ul>
      <li><strong>Full payment at 6.50%:</strong> $2,022.62 a month, or $2,023 rounded.</li>
      <li><strong>2-1 buydown, year 1 at 4.50%:</strong> $1,621.39, so the subsidy pays $401.22 a month ($4,814.70 for the year).</li>
      <li><strong>Year 2 at 5.50%:</strong> $1,816.92, so the subsidy pays $205.69 a month ($2,468.31 for the year).</li>
      <li><strong>Total subsidy needed:</strong> $4,814.70 + $2,468.31 = $7,283.01, about $7,283, or 1.8% of the $400,000 price.</li>
    </ul>
    <p>Now suppose the seller offers that same $7,283 a different way. As a price cut, your loan drops to $312,717 and the payment to $1,977 a month, a saving of about $46. As points, assume for illustration that a written quote lowers the rate to 6.25% for the same $7,283, giving a payment of $1,970 and a saving of about $52. The 6.25% quote is made up; get real pricing from lenders.</p>
    <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
      <table className="my-0 w-full text-sm">
        <caption className="px-3 py-3 text-left">Total advantage versus the unsubsidized loan (payments saved plus lower loan balance)</caption>
        <thead><tr><th scope="col" className="px-3 py-2">If you keep the loan</th><th scope="col" className="px-3 py-2">2-1 buydown</th><th scope="col" className="px-3 py-2">Price cut</th><th scope="col" className="px-3 py-2">Points (6.25%)</th></tr></thead>
        <tbody>
          <tr><th scope="row" className="px-3 py-2">2 years</th><td className="px-3 py-2">$7,283</td><td className="px-3 py-2">$8,220</td><td className="px-3 py-2">$1,603</td></tr>
          <tr><th scope="row" className="px-3 py-2">5 years</th><td className="px-3 py-2">$7,283</td><td className="px-3 py-2">$9,580</td><td className="px-3 py-2">$4,015</td></tr>
          <tr><th scope="row" className="px-3 py-2">10 years</th><td className="px-3 py-2">$7,283</td><td className="px-3 py-2">$11,698</td><td className="px-3 py-2">$8,002</td></tr>
        </tbody>
      </table>
    </div>
    <p>Here is how to read it. The buydown delivers exactly its $7,283 and then stops. The price cut gives the borrower $7,283 less debt on day one and keeps saving interest. At the 5-year mark, payment savings are $2,762 and the balance is about $6,818 lower, which adds up to $9,580. The points option starts slowly because the rate change saves only about $52 a month; its break-even is about 139 months, or 11.6 years, on the $7,283 cost alone. These totals ignore taxes, insurance, closing costs, investing the early savings and any change in your appraisal or loan program.</p>
    <h2>When can a 2-1 buydown still make sense?</h2>
    <p>A buydown is a cash-flow tool. In this example it cuts the payment by about $401 a month in year one versus about $46 for a price cut. That can matter if you expect higher income soon, are covering moving costs, or are juggling a lease overlap. Because the lender qualifies you at the full note payment, the buydown does not help you get approved. If you cannot afford $2,023 a month plus taxes and insurance in year three, it is a poor fit; test that with the <Link href="/blog/28-36-rule-explained-lender-standards">28/36 affordability rule</Link>.</p>
    <p>A buydown can also be the only practical way to use a seller concession. If a seller will not lower the price (perhaps to protect comparable sales) but will pay closing-related costs, the buydown or points can be a way to spend those dollars. Appraisal rules and loan program limits still apply.</p>
    <h3>How big is the year-three payment jump?</h3>
    <p>Using the same example, the payment steps from $1,621 in year one to $1,817 in year two and $2,023 in year three. That is a rise of about $206 a month at the start of year three and about $401 compared with year one. A buyer who treats the first-year payment as the budget can be caught off guard, particularly if property taxes or insurance also reset at the same time. A simple test: budget for $2,023 from day one and treat the subsidy as extra savings. If the household can do that, the buydown is a bonus. If it cannot, the structure is only postponing the problem.</p>
    <h2>When do a price cut or points win?</h2>
    <p>A price cut reduces the amount you finance, which can lower interest, property tax in some places, and mortgage insurance if it changes your loan-to-value tier. It is usually the strongest choice for a buyer who plans to stay for years, as the table shows. Points can beat a cut only when the rate drop is large for the money and you keep the loan long enough to pass the break-even point. If you may refinance soon, compare using our <Link href="/blog/mortgage-refinance-break-even-2026">refinance break-even guide</Link>. For permanent rate options, the <Link href="/calculators/points-buydown">points calculator</Link> and our <Link href="/blog/mortgage-points-buydown-calculator">points and buydown calculator guide</Link> show payments for each quoted point.</p>
    <h2>Do seller-paid buydowns count against seller-credit limits?</h2>
    <p>Yes, on conventional loans. <a href={fannieIpc}>Fannie Mae’s interested-party contribution rules</a> say that if a seller or other interested party funds a temporary or permanent buydown, the cost counts toward the maximum financing concessions. For a principal residence or second home, those limits are 3% when loan-to-value is above 90%, 6% from 75.01% to 90%, and 9% at 75% or less. Investment properties are capped at 2%. In the example, $7,283 on a $400,000 sale at 80% loan-to-value is 1.8%, inside the 6% tier. If credits go over the limit, see <Link href="/blog/excess-seller-credits-what-to-do-2026">what to do with excess seller credits</Link> and <Link href="/blog/closing-costs-itemized-breakdown-2026">closing-cost negotiation strategies</Link>.</p>
    <h3>Does the answer change if you plan to refinance?</h3>
    <p>It can. If you expect to refinance within two or three years, the buydown has already paid out most of its value, and a price cut still leaves you with a smaller balance to refinance. Points are the weakest choice in that case, because a refinance replaces the lower rate you paid for. If you plan to sell within a few years, the price cut and buydown both pay off earlier than points do. None of this predicts where rates will go; it only shows which option depends least on a long holding period. Re-run the comparison with your own purchase price, down payment and quotes, because a different loan size or rate moves every number above.</p>
    <h2>What should you confirm before choosing?</h2>
    <ul>
      <li>Is the note rate the rate on your Loan Estimate, and does the subsidy appear in writing? The <a href={cfpbLoanEstimate}>CFPB Loan Estimate guide</a> shows where points and credits are listed.</li>
      <li>Who holds the buydown funds, and what happens to unused money if you pay off the loan or sell?</li>
      <li>Does your loan program restrict temporary buydowns, such as on investment properties or certain adjustable-rate loans?</li>
      <li>Can you afford the year-three payment with realistic taxes, insurance and HOA dues?</li>
      <li>Did you compare a price cut, points and a buydown using the same seller dollars?</li>
    </ul>
    <p>To model your own numbers, use the <Link href="/calculators/temporary-buydown">temporary buydown calculator</Link> for the payment path and the <Link href="/calculators/mortgage-calculator">mortgage calculator</Link> for the full monthly cost, then compare offers. If the lock date is close, our <Link href="/blog/mortgage-rate-lock-before-fed-meeting-2026">rate-lock timing guide</Link> explains how to think about it. Mortgage rates change weekly, so use a current written quote from a lender rather than the sample 6.50% rate here.</p>
  </ReviewedGuide>;
}
