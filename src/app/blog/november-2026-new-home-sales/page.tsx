import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/november-2026-new-home-sales';
const url = 'https://usfinnexus.com' + path;
const title = 'November 2026 New Home Sales: What Buyers Can Negotiate';
const description = 'New home sales ran at a 562,000 annual pace in November. See how much inventory was finished, what the data means and how to compare builder offers.';
const image = '/images/november-2026-new-home-sales.webp';
const alt = 'A finished suburban home beside a partially framed house in warm winter light';
const census = 'https://www.census.gov/construction/nrs/pdf/newressales_202611.pdf';
const cfpb = 'https://www.consumerfinance.gov/owning-a-home/compare/compare-loan-estimates/';

export const metadata: Metadata = completeEditorialMetadata({
  title, description, alternates: { canonical: url },
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  openGraph: { type: 'article', url, title, description, publishedTime: '2026-12-23', modifiedTime: '2026-12-23', images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', images: ['https://usfinnexus.com' + image] },
});

const faqs: [string, string][] = [
  ['Did new home sales fall in November 2026?', 'The Census Bureau estimated a 562,000 seasonally adjusted annual sales pace, down 11.1% from revised October. The monthly confidence interval includes zero, so the agency cannot establish that the actual monthly change was different from zero.'],
  ['Does 10.1 months of new home supply mean every builder has ten months of finished houses?', 'No. The national ratio includes houses not started, under construction and completed. Of the estimated 471,000 new houses for sale, 116,000 were completed. Your local builder may have a very different mix.'],
  ['Should I wait for a builder price cut?', 'Compare the homes available now with written offers and your own deadline. A national sales report cannot predict a local price cut. Ask about completed inventory, financing incentives, delivery dates and the full cash required to close.'],
  ['How do I compare a builder lender with my own lender?', 'Request Loan Estimates for the same price, loan amount, term and rate-lock period. Compare rates, points, lender credits, closing costs and cash to close. Check how much of the builder incentive is conditional on using its lender.'],
  ['What does a new home sale mean in the Census report?', 'The survey counts a sale when a deposit is taken or a sales agreement is signed. That can happen before construction is complete or even before a permit is issued. The count differs from a closed-sale measure.'],
];

export default function Page() {
  return <ReviewedGuide title={title} description={description} path={path} published="2026-12-23" modified="2026-12-23" image={image} alt={alt} faqs={faqs}
    answer={<>The December 23 Census/HUD release put November new single-family home sales at a 562,000 annual pace. The 10.1 months of supply includes unfinished homes, so it does not mean every builder has finished houses ready to sell. Ask about local completed inventory and compare written offers before negotiating.</>}>
    <h2>What changed in the November new-home report?</h2>
    <p>The <a href={census}>Census Bureau and HUD release dated December 23, 2026</a> estimated that new single-family houses sold at a seasonally adjusted annual rate of 562,000. The revised October pace was 632,000. November was also below the 757,000 pace reported for November 2025. These are annualized rates after seasonal adjustment, not the number of houses sold during November.</p>
    <p>The estimated stock of new houses for sale ended November at 471,000, close to October’s 470,000. Yet months of supply rose from 8.9 to 10.1. The ratio increased mainly because the estimated sales pace slowed. That distinction matters if you are asking a builder for a discount. A higher national ratio does not establish that the builder has more completed homes in your neighborhood.</p>
    <table>
      <caption>National new single-family housing estimates, December 23 release</caption>
      <thead><tr><th scope="col">Measure</th><th scope="col">October 2026, revised</th><th scope="col">November 2026, preliminary</th></tr></thead>
      <tbody>
        <tr><th scope="row">Sales, annualized pace</th><td>632,000</td><td>562,000</td></tr>
        <tr><th scope="row">For sale, end of month</th><td>470,000</td><td>471,000</td></tr>
        <tr><th scope="row">Months of supply</th><td>8.9</td><td>10.1</td></tr>
        <tr><th scope="row">Completed and for sale</th><td>113,000</td><td>116,000</td></tr>
      </tbody>
    </table>
    <p>The release gives the monthly sales change as minus 11.1%, with a margin of 11.5 percentage points at the stated confidence level. That interval includes zero. Census therefore says there is insufficient statistical evidence to conclude that the actual monthly change differed from zero. The year-over-year estimate was down 25.8%, with a 9.5-point margin. Both estimates can be revised.</p>

    <h2>How much of the inventory is actually finished?</h2>
    <p>Only part of the national for-sale estimate was completed. The release’s construction-stage table puts 244,000 houses under construction, 111,000 not yet started and 116,000 completed. A completed house may be closer to a move-in date, but financing, inspections and the contract still affect when you can close.</p>
    <figure className="not-prose my-6 rounded-xl border border-slate-300 bg-white p-5 text-slate-900">
      <figcaption className="mb-3 font-bold">New houses for sale by construction stage, November 2026</figcaption>
      <svg role="img" aria-labelledby="stage-title stage-desc" viewBox="0 0 520 180" className="w-full">
        <title id="stage-title">Inventory by construction stage, thousands of houses</title>
        <desc id="stage-desc">Not started 111 thousand, under construction 244 thousand, completed 116 thousand. Bars share a zero baseline and use the same scale.</desc>
        <g fontSize="14" fill="#172b40">
          <text x="0" y="29">Not started</text><text x="0" y="84">Under construction</text><text x="0" y="139">Completed</text>
          <rect x="160" y="12" width="111" height="24" rx="3" fill="#557c9b" /><text x="278" y="29">111</text>
          <rect x="160" y="67" width="244" height="24" rx="3" fill="#216b79" /><text x="411" y="84">244</text>
          <rect x="160" y="122" width="116" height="24" rx="3" fill="#b66a32" /><text x="283" y="139">116</text>
          <text x="160" y="172">Thousands of houses</text>
        </g>
      </svg>
      <p className="mt-3 text-sm">Source <a href={census}>Census/HUD, December 23 release, table 3a</a>. Seasonally adjusted preliminary estimates. Under-construction homes were the largest group. The paragraph above provides the same values in text.</p>
    </figure>
    <p>These categories are useful when a sales representative says there is plenty of inventory. Ask which homes are ready for a walkthrough, which have a firm completion target and which exist only as a planned start. If you need to move before a lease ends or a job begins, the answer can matter more than the advertised starting price.</p>
    <p>Also distinguish the stage of a house for sale from the stage of a house sold. The survey counts a sale when a deposit is taken or a sales agreement is signed. A buyer can sign before construction starts. The sales figure is therefore not a count of completed closings. Ask the builder what happens if delivery slips and whether your deposit is refundable under the actual contract.</p>

    <h2>What the national figures can tell you about negotiating</h2>
    <p>Start by finding the specific homes a builder wants to sell. A finished unit that has sat through several sales cycles may give you a different conversation from a popular floor plan in a future phase. Request the current list of available homes, their completion dates and the terms attached to each offer. Compare similar homes across nearby communities before deciding how much room you have.</p>
    <p>Ask the sales representative to put each option in writing. A price reduction changes the amount you pay for the property. A closing-cost credit may help with eligible upfront expenses. A financing offer may depend on using a particular lender or closing by a deadline. Have your lender confirm which costs the credit can cover and whether the offer changes your rate or fees.</p>
    <h3>Compare the whole loan offer</h3>
    <p>The <a href={cfpb}>CFPB guide to comparing Loan Estimates</a> recommends comparing the loan amount, interest rate, monthly payment and closing costs. Ask each lender for the same loan type and term, and get quotes close together because rates can change. Look at points and lender credits along with cash to close. If one offer has a temporary payment subsidy, ask for the payment after the subsidy ends.</p>
    <p>Ask whether the builder’s preferred lender gives you a better overall deal after its fees. An outside lender may offer a lower rate without the builder credit. Compare the cash required today with the cost over the period you expect to keep the loan. If you might sell or refinance soon, ask for a comparison over that shorter period as well.</p>

    <h2>Translate a price concession into a monthly payment</h2>
    <p>Consider three hypothetical offers on otherwise comparable homes. Assume 20% down, a 30-year fixed loan and a 6.5% annual interest rate for all three. The rate is an illustration, not a market quote. Monthly amounts below include principal and interest only. They exclude property taxes, homeowners insurance, mortgage insurance, association dues and maintenance.</p>
    <table>
      <caption>Illustrative monthly principal and interest at 6.5% for 30 years</caption>
      <thead><tr><th scope="col">Price</th><th scope="col">Down payment</th><th scope="col">Loan</th><th scope="col">Monthly P&amp;I</th></tr></thead>
      <tbody>
        <tr><td>$380,000</td><td>$76,000</td><td>$304,000</td><td>$1,921.49</td></tr>
        <tr><td>$400,000</td><td>$80,000</td><td>$320,000</td><td>$2,022.62</td></tr>
        <tr><td>$420,000</td><td>$84,000</td><td>$336,000</td><td>$2,123.75</td></tr>
      </tbody>
    </table>
    <p>Each step changes the loan by $16,000 and the down payment by $4,000. With the rate and term held constant, the monthly principal and interest changes by about $101.13. The calculation uses the loan balance times the monthly rate divided by one minus the discount factor for the number of monthly payments. A lender’s actual quote can differ because of the loan terms, credit profile and fees.</p>
    <p>Use the <Link href="/calculators/mortgage-calculator">mortgage payment calculator</Link> with your own price, down payment and quoted rate. Then add property-specific taxes, insurance and any association dues to your budget. Ask for a realistic tax estimate on the completed property. A bill for an unfinished lot may leave out the value of the house you are buying. Your lender can explain the escrow estimate and any mortgage insurance that applies.</p>
    <h2>Why the median price can rise while sales slow</h2>
    <p>The November median sale price was $411,800, compared with $388,900 in October. Census explains that changes in the mix of homes sold by size and region can affect price measures. A higher median does not mean the same house appreciated by that percentage. The release also gives a confidence interval for the monthly median change that includes zero.</p>
    <p>For an offer, look at recently sold homes with similar square footage, location, finish level and lot characteristics. A base price may omit upgrades you need. Ask for the price of the actual lot and the actual floor plan, with every selected option included. Compare that number with the full price of a ready-to-move-in alternative.</p>

    <h2>Before you sign a builder contract</h2>
    <h3>Check the timeline and the cost of delay</h3>
    <p>Ask for the expected completion date, what can change it and when you must close. Review the provisions for delays, deposits and cancellation with a qualified local professional. If your rate lock expires before closing, find out whether an extension is available and who pays for it. Keep a separate estimate for rent or temporary housing if the schedule moves.</p>
    <h3>Inspect the finished work and the paperwork</h3>
    <p>Ask how the contract handles inspections, a final walkthrough and repairs. Request the warranty terms and learn how to submit a claim. Check whether the quoted association dues cover the services you expect and whether additional assessments are possible. Record the names of the people responsible for resolving problems after you move in.</p>
    <p>For a useful next comparison, read our <Link href="/blog/loan-estimate-comparison-checklist-2026">Loan Estimate comparison checklist</Link>. Bring the same property price and financing assumptions to each lender. If you change the offer after receiving a credit, request an updated estimate and check that the credit appears where you expect.</p>
    <h2>How to use the next release</h2>
    <p>The December sales report is scheduled for January 27, 2027, according to the December release. Census also flags a scheduled survey sample redesign beginning with January 2027 estimates, to be released in February. Read the methodology notes when comparing future figures. One month can be noisy, especially for smaller geographic regions.</p>
    <p>The best next step is to make a short list of homes you can actually purchase. Record the completion stage, total price, written incentive terms and estimated full payment for each. If the local choices fit your budget, you can compare offers on their merits. If they do not, the national report cannot tell you when the right property will appear.</p>
    <p className="text-sm">Source and calculation note. Census/HUD figures are from the December 23 release, tables 1a and 3a. Payment examples are hypothetical fixed-rate amortization calculations rounded to cents. They do not establish loan eligibility or approval.</p>
  </ReviewedGuide>;
}
