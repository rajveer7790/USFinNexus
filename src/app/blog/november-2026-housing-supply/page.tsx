import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/november-2026-housing-supply';
const url = 'https://usfinnexus.com' + path;
const title = 'November 2026 Housing Supply: A Buyer’s Guide';
const description = 'U.S. housing supply rose to 5.2 months while listings fell. Learn why, calculate local supply, and compare three purchase prices at the same mortgage rate.';
const image = '/images/november-2026-housing-supply.webp';
const alt = 'Detached homes on a residential street with a blank real estate sign in the foreground';
const date = '2026-12-11';
const nar = 'https://www.nar.realtor/newsroom/existing-home-sales-decreased-6-2-percent-in-november';
const pmms = 'https://www.globenewswire.com/news-release/2026/12/10/3419518/0/en/mortgage-rates-remain-in-narrow-range-at-7-23.html';

export const metadata: Metadata = completeEditorialMetadata({
  title, description, alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, publishedTime: date, modifiedTime: date, images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [{ url: 'https://usfinnexus.com' + image, alt }] },
});

const faqs: [string, string][] = [
  ['What do months of supply mean in real estate?', 'Months of supply divides available inventory by a monthly sales pace. It describes how long that stock would last if sales continued at that pace and no new listings arrived. Actual inventory changes as homes are listed, sold, withdrawn or returned to the market.'],
  ['Why did housing supply rise when inventory fell?', 'November 2026 existing-home sales slowed more than inventory declined. With fewer closings per month in the denominator, the remaining stock represented 5.2 months of supply, up from 5.0 months in October.'],
  ['Is 5.2 months of housing supply a buyer’s market?', 'The national ratio alone cannot settle that question for your search. Calculate supply in the area, price range and property type you can actually buy. Compare it with its own history and look at recent closed prices, listing age and competing offers.'],
  ['Does higher housing supply lower my mortgage payment?', 'Only changes to the loan or other payment inputs affect the estimate. If a negotiation reduces the purchase price and therefore the loan balance, it can lower principal and interest. Taxes, insurance, mortgage insurance and association dues require separate estimates.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2026-12-11" modified="2026-12-11" image={image} alt={alt} faqs={faqs}
      answer={<>U.S. existing-home supply reached 5.2 months in November 2026, up from 5.0 in October, even as the number of homes for sale fell. Sales slowed faster than inventory shrank. Buyers can use that distinction to assess local competition, then calculate what a specific price reduction would save.</>}>
      <h2>What changed in the December 9 housing report</h2>
      <p>The <a href={nar}>National Association of Realtors’ December 9 report</a> put November existing-home sales at a seasonally adjusted annual rate of 3.49 million, down 6.2% from October’s revised pace of 3.72 million and down 14.7% from a year earlier. Inventory was 1.50 million homes, down 3.2% from October’s revised 1.55 million and up 4.2% from November 2025. Months of supply rose from 5.0 in October and 4.2 a year earlier.</p>
      <p>These numbers answer three different questions. The inventory count describes how many homes were available at a point in time. The sales rate describes how quickly existing homes were closing. Months of supply combines the two. A slower sales pace can leave the homes that are already listed available for longer, even in a month when the total number of available homes declines.</p>
      <p>Divide the rounded annual sales pace by 12 to get about 291,000 sales per month. Dividing 1.50 million by that pace gives about 5.16 months, which rounds to 5.2. October’s rounded figures imply roughly 310,000 sales per month, and 1.55 million divided by that pace gives 5.0 months. These are approximations using the published national figures. Read our guide to <Link href="/blog/pending-home-sales-vs-closed-sales">pending versus closed home sales</Link> if you want to understand why signed contracts and completed purchases can tell different stories in the same month.</p>
      <h2>Calculate months of supply for homes you would actually buy</h2>
      <p>Define the group first. Pick a geographic area, a price range and a property type. If you need three bedrooms and a short commute, a countywide count that includes distant condominiums or high-end listings can make your selection look bigger than it feels. Ask for a breakdown that follows the same boundaries for active listings and closed sales, then write down the date of the inventory count.</p>
      <h3>Three examples with the same calculation</h3>
      <table>
        <caption>Illustrative local housing markets using active listings divided by monthly closings</caption>
        <thead><tr><th scope="col">Scenario</th><th scope="col">Active listings</th><th scope="col">Monthly closings</th><th scope="col">Months of supply</th></tr></thead>
        <tbody><tr><th scope="row">Starting market</th><td>90</td><td>30</td><td>3.0</td></tr>
          <tr><th scope="row">Same listings, slower closings</th><td>90</td><td>18</td><td>5.0</td></tr>
          <tr><th scope="row">Fewer listings, even slower closings</th><td>72</td><td>12</td><td>6.0</td></tr></tbody>
      </table>
      <p>In the second example, buyers have the same number of properties to choose from as before. The ratio rises because the sales pace falls. In the third example, the ratio rises again even though buyers have fewer homes to see. It is possible to feel constrained by the available selection while facing less competition for certain listings. Look at the listing count and the pace side by side before deciding which situation describes your search.</p>
      <p>In a small area, a single closing can noticeably change the ratio. Keep a consistent series and compare the same month last year, if available. You can also use a recent average monthly closing pace to smooth the local estimate. Label the window explicitly, and keep using it when you compare periods. A market with zero closings in the window has no finite ratio using this calculation. Broaden the window or use comparable sales one by one if the local sample is thin.</p>
      <h2>Translate negotiating room into your monthly payment</h2>
      <p>Imagine you are comparing offers on a home listed at $400,000. Here are three hypothetical purchase prices using 20% down and a 30-year fixed loan at 7.23%. That rate matches <a href={pmms}>Freddie Mac’s December 10 survey average</a> for a 30-year fixed loan. Use your lender’s quote for an actual decision. The estimate multiplies the loan amount by the monthly rate and divides by one minus the present-value factor for 360 monthly payments.</p>
      <table>
        <caption>Illustrative principal and interest only, rounded to the nearest dollar per month</caption>
        <thead><tr><th scope="col">Purchase price</th><th scope="col">Down payment</th><th scope="col">Loan amount</th><th scope="col">Monthly principal and interest</th></tr></thead>
        <tbody><tr><td>$400,000</td><td>$80,000</td><td>$320,000</td><td>$2,179</td></tr>
          <tr><td>$390,000</td><td>$78,000</td><td>$312,000</td><td>$2,124</td></tr>
          <tr><td>$380,000</td><td>$76,000</td><td>$304,000</td><td>$2,070</td></tr></tbody>
      </table>
      <p>The middle offer lowers the modeled loan by $8,000 and the down payment by $2,000, because the down-payment percentage is held constant. Monthly principal and interest falls by about $54 before rounding. A buyer keeping the same down payment in dollars would finance a different amount and get a different result. If the seller offers a closing credit instead of a price reduction, ask your lender whether it can be applied to eligible costs and compare the cash required upfront under both offers.</p>
      <p>Use the <Link href="/calculators/mortgage-calculator">mortgage payment calculator</Link> to compare the price and rate your lender would use. Add property taxes, homeowners insurance, applicable mortgage insurance and HOA dues for a fuller monthly estimate. Reserve money for maintenance and other bills outside the loan payment. Work from a written Loan Estimate and property-specific costs when available. A payment calculation is a budget estimate and does not establish loan approval.</p>
      <h2>What to check before making an offer</h2>
      <p>Review recent comparable closings, including how long each listing was active and whether asking prices changed. When a property has been relisted, try to see its earlier listing history so you have a clear timeline. Pay attention to the condition, size and location of each comparable. A house with recent repairs can attract several offers even if homes needing substantial work are sitting in the same neighborhood.</p>
      <p>Bring a specific comparison to the negotiation. If the list price exceeds what similar homes closed for, use the comparable sale dates, condition differences and your payment ceiling to frame the offer. If the house is already competitively priced but needs work, a repair request or closing credit may matter more to your cash budget. Compare the total cash needed at closing and the monthly cost after the transaction while allowing room for repair estimates to change.</p>
      <p>Keep a record of the local supply figure alongside what you learn about individual properties. If listings rise but comparable homes still sell quickly, keep looking at the segment you can buy. If comparable homes accumulate and take longer to close, you have a more concrete reason to revisit your offer strategy. The national data gives you a starting point to investigate. Your local evidence and your budget determine the offer you can afford.</p>
    </ReviewedGuide>
  );
}
