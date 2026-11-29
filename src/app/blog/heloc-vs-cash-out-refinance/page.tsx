import Link from 'next/link';
import { StoryPage, storyMetadata, type Story } from '../_components/StoryPage';

const story: Story = {
  slug: 'heloc-vs-cash-out-refinance',
  title: 'HELOC vs. Cash-Out Refinance: Should You Keep Your Low Rate?',
  description: 'Compare a HELOC with a cash-out refinance over the same five years. See how payments, fees, remaining balances and a higher HELOC rate affect the decision.',
  category: 'Mortgage',
  alt: 'Two homeowners compare mortgage worksheets at a wooden kitchen table',
  faq: [
    ['Does a HELOC change my first mortgage rate?', 'A separate HELOC ordinarily leaves your first mortgage in place. You continue to pay that loan under its existing terms and pay the HELOC separately under its own terms.'],
    ['Can a higher-rate HELOC cost less than a cash-out refinance?', 'Yes. A higher rate on a small draw can cost less than a lower rate applied to a much larger new mortgage. Compare interest and fees over the same period and check how much principal remains.'],
    ['How do I compare a HELOC and cash-out refinance if I plan to sell?', 'Use the expected sale month for both options. Compare upfront fees, payments made by that date and the balances you would need to pay off at sale. Obtain current payoff quotes when you actually sell.'],
  ],
};

export const metadata = storyMetadata(story, '2026-11-29');

const scenarios = [7, 9, 11];
const currentPayment = payment(240000, 3, 300);
const refiPayment = payment(300000, 6.5, 360);
const currentBalance = balance(240000, 3, currentPayment);
const refiBalance = balance(300000, 6.5, refiPayment);

function payment(principal: number, rate: number, months: number) {
  const monthlyRate = rate / 1200;
  return principal * monthlyRate / (1 - (1 + monthlyRate) ** -months);
}

function balance(principal: number, rate: number, monthlyPayment: number) {
  const monthlyRate = rate / 1200;
  const growth = (1 + monthlyRate) ** 60;
  return principal * growth - monthlyPayment * (growth - 1) / monthlyRate;
}

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export default function Page() {
  return (
    <StoryPage story={story} datePublished="2026-11-29">
      <p>A home equity line of credit can cost less than a cash-out refinance when you already have a low fixed mortgage rate and need to borrow a relatively small amount. Compare both options over the same holding period. Add fees and interest, check how much debt remains, and stress-test the HELOC at a higher rate.</p>
      <h2>What happens to your existing mortgage?</h2>
      <p>A cash-out refinance pays off your current mortgage with a larger replacement loan. You receive the difference after any applicable costs and other amounts due at closing. Your new interest rate applies to the full replacement balance, including the money used to pay off your old mortgage. A separate HELOC typically sits alongside your existing mortgage and lets you draw against your equity under the line agreement. You still make the first mortgage payment.</p>
      <p>The <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-a-home-equity-line-of-credit-heloc-en-107/">Consumer Financial Protection Bureau’s HELOC guide</a> explains the borrowing and repayment periods and the risk of losing your home if you cannot repay. Its <a href="https://files.consumerfinance.gov/f/documents/cfpb_heloc-booklet-web.pdf_202610.pdf">home equity booklet</a> compares the line with a replacement mortgage and a fixed-payment second loan. For a walkthrough of the replacement loan itself, see our <Link href="/blog/cash-out-refinance-guide-2026">cash-out refinance guide</Link>.</p>
      <p>The New York Fed’s November 10 report gives context for why this choice matters. Its third-quarter 2026 report showed HELOC balances increasing by $23 billion, the eighteenth consecutive quarterly increase. These are national balances from a credit panel. They do not establish what a specific household can borrow, what a lender will charge, or whether borrowing is affordable. <a href="https://www.newyorkfed.org/medialibrary/interactives/householdcredit/data/pdf/hhdc_2026q3.pdf">Read the New York Fed’s Q3 household debt report</a>.</p>
      <h2>Compare equal cash and an equal time horizon</h2>
      <p>Start with the amount you need in hand, the month you expect to sell or reassess, and an up-to-date payoff quote for the first mortgage. In each option, tally the upfront financing fees, loan payments through that month and outstanding balances on that date. With the same starting debt and cash received, you can compare interest plus fees directly. Tracking the balances separately makes it clear how much of the monthly payment actually reduced the debt.</p>
      <h3>Five-year example with a $60,000 draw</h3>
      <p>Assume a $240,000 fixed first mortgage at 3% with 25 years remaining and a need for $60,000 today. One option keeps that first loan and draws $60,000 immediately on a HELOC with a hypothetical $1,000 cash-paid fee. It pays interest only on the draw for the full five years. The other takes a $300,000 cash-out mortgage at 6.5%, fixed for 30 years, with a hypothetical $6,000 cash-paid fee. Fees are paid separately in both options, so both produce the same $60,000 of usable cash.</p>
      <p>Each HELOC row assumes the stated rate stays constant throughout the example. That isolates the effect of a higher rate. In practice, variable rates can change during the holding period. The examples exclude property taxes, homeowners insurance, mortgage insurance and HOA dues. Add those to see the full household payment when relevant. These are illustrative rates and fees, with no lender quote or approval implied.</p>
      <div className="overflow-x-auto"><table><caption>Five-year comparison for $60,000 of usable cash, rounded to the nearest dollar</caption>
        <thead><tr><th scope="col">Scenario</th><th scope="col">Monthly loan payments</th><th scope="col">Debt after 60 months</th><th scope="col">Five-year interest plus fees</th></tr></thead>
        <tbody>
          {scenarios.map((rate) => {
            const lineInterest = 60000 * rate / 1200;
            return <tr key={rate}><th scope="row">Keep mortgage + {rate}% HELOC</th><td>{dollars.format(currentPayment + lineInterest)}</td><td>{dollars.format(currentBalance + 60000)}</td><td>{dollars.format(60 * (currentPayment + lineInterest) + currentBalance - 240000 + 1000)}</td></tr>;
          })}
          <tr><th scope="row">6.5% cash-out refinance</th><td>{dollars.format(refiPayment)}</td><td>{dollars.format(refiBalance)}</td><td>{dollars.format(60 * refiPayment + refiBalance - 300000 + 6000)}</td></tr>
        </tbody>
      </table></div>
      <p>In the illustration, the HELOC rate can exceed the refinance rate and still produce lower five-year interest and fees. The larger refinance balance gets the new rate from the first month, while the HELOC rate applies to the draw. The table also assumes no principal payments on the line, so the full $60,000 is still due after five years. Paying down the line earlier would change both the cash you spend each month and the interest you ultimately pay.</p>
      <h3>Recreate the comparison with your own numbers</h3>
      <p>Start with the principal-and-interest amount from your current statement and use the <Link href="/calculators/heloc">HELOC payment calculator</Link> to estimate the line payment during draw and repayment. Use the <Link href="/calculators/refinance">mortgage refinance calculator</Link> to model the replacement rate and term. Confirm whether you entered fees as cash paid or added to the balance. A fee financed into the loan increases the balance you make payments on. Counting that fee again as an upfront cash payment would overstate what you spent.</p>
      <p>To reproduce the table, multiply the draw by the annual HELOC rate as a decimal and divide by 12 for the simplified monthly interest. For each amortizing mortgage, subtract principal reduction from total principal-and-interest payments over 60 months to get interest. Add the separately paid fees. Actual line contracts can use daily balance calculations, rate adjustments and different payment rules, so keep the lender’s figures for your final comparison.</p>
      <h2>When the five-year result could change</h2>
      <h3>You need the funds in stages</h3>
      <p>If a contractor bills in installments, list each expected invoice and month before comparing quotes. In the HELOC column, estimate interest using the balance you expect to have drawn at each stage. In the refinance column, start interest on the full loan at closing. Draw minimums, unused-line fees or an upfront required draw can change your result. Ask the lender whether you can draw when invoices are due and what would happen if the lender restricted access before your project was complete.</p>
      <h3>Your line switches to principal repayment</h3>
      <p>Get the draw end date and the repayment terms in writing. A budget that fits while you pay only interest can become tight once principal is due. Estimate that payment using the balance you could realistically still owe at conversion. Then test an increase in the variable rate at the same time. For an example of the payment transition, see our <Link href="/blog/heloc-draw-period-repayment-2026">guide to the HELOC draw and repayment periods</Link>. If either estimate leaves little room for repairs or a drop in income, consider reducing the amount you plan to borrow.</p>
      <h3>You can refinance near your existing rate</h3>
      <p>With a smaller difference between the existing and replacement rates, replacing the mortgage becomes more plausible. Check whether the lower monthly payment comes from a better rate or a longer payoff schedule. Run the comparison once over the time you expect to keep the home and again over a shorter holding period. The shorter test matters if you could relocate before the loan has had enough time to offset the upfront costs. Compare the balances at both dates.</p>
      <h2>What to put on the quote worksheet</h2>
      <p>Write down the exact cash available at closing or the scheduled draws, first-year payments, all upfront costs, and projected debt at the comparison date. For the line, ask about the rate index, lender margin, adjustment limits, any introductory rate and fees for closing the line early. For the refinance, compare points, any lender credits and the balance after closing. Ask for the rate, fees and lock expiration on the same day where possible so the offers reflect comparable market conditions.</p>
      <p>Leave a separate row for cash you need to keep available after closing. If a lower projected cost requires payments you cannot reliably make, that option fails your budget test. If the comparison is close, repeat it with a smaller cash need and a later closing date. Both options secure borrowing against your home. This guide is educational and provides illustrative estimates. It does not provide personal financial, legal or tax advice.</p>
    </StoryPage>
  );
}
