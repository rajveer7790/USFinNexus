import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/treasury-bill-discount-vs-investment-rate';
const url = 'https://usfinnexus.com' + path;
const title = 'T-Bill High Rate vs. Investment Rate: Which to Use?';
const description = 'TreasuryDirect shows a high rate and an investment rate for each T-bill. See what each one means, which to compare with a savings APY, and what you earn.';
const image = '/images/treasury-bill-discount-vs-investment-rate.webp';
const alt = 'Calculator, clock and financial worksheets on a sunlit desk';

export const metadata: Metadata = completeEditorialMetadata({
  title, description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: {
    type: 'article', title, description, url, publishedTime: '2026-12-22', modifiedTime: '2026-12-22',
    images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['https://usfinnexus.com' + image] },
});

const faqs: [string, string][] = [
  ['What is the high rate on a Treasury bill?', 'The high rate is the highest discount rate the Treasury accepted at that auction. Every winning bidder gets the price set by that rate. It is the discount rate, so it is measured against face value and a 360-day year.'],
  ['Should I look at the high rate or the investment rate?', 'Use the investment rate when you compare a bill with a savings account or CD, because it is based on the price you pay. Use the high rate to work out the price itself.'],
  ['Is the Treasury bill discount rate what I earn?', 'The bank discount rate measures the discount against face value on a 360-day basis. Your actual dollar interest is the difference between the amount paid and the face value at maturity. The investment rate uses the purchase price as the denominator.'],
  ['Why is the investment rate higher than the discount rate?', 'For a positive discount, the purchase price is below face value. Using that smaller amount and a year-based convention can produce a higher annualized investment rate. Neither percentage is the cash return over the entire short holding period.'],
  ['Can I compare the investment rate directly with a savings APY?', 'Check the compounding conventions first. A short bill investment rate is an annualized yield, while a savings APY reflects compounding. Compare dollar returns over the same number of days using the actual purchase price and the bank’s stated terms.'],
  ['Does the auction rate tell me my exact return before I bid?', 'A noncompetitive bidder accepts the rate set at auction. The final price and return depend on the auction result. Use the published result and your confirmation to calculate the dollars you will receive at maturity.'],
];

export default function Page() {
  return <ReviewedGuide title={title} description={description} path={path} published="2026-12-22" modified="2027-01-02"
    image={image} alt={alt} faqs={faqs}
    answer={<><strong>Use the investment rate to compare returns.</strong> The high rate in Treasury auction results is the discount rate. It uses face value and a 360-day year. The investment rate measures the return against the price paid and uses a year-based convention. To see what you actually earn, subtract your purchase price from the face value paid at maturity.</>}>
    <h2>High rate vs. investment rate at a glance</h2>
    <div className="overflow-x-auto"><table className="min-w-[420px] text-sm [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]"><caption>The two rates on a Treasury bill auction result</caption><thead><tr><th scope="col">Question</th><th scope="col">High rate</th><th scope="col">Investment rate</th></tr></thead><tbody>
      <tr><th scope="row">Also called</th><td>Discount rate</td><td>Coupon-equivalent yield</td></tr>
      <tr><th scope="row">Measured against</th><td>Face value</td><td>The price you pay</td></tr>
      <tr><th scope="row">Year used</th><td>360 days</td><td>365 or 366 days</td></tr>
      <tr><th scope="row">Best for</th><td>Finding the price</td><td>Comparing with savings or a CD</td></tr>
    </tbody></table></div>
    <h2>Read the two rates before comparing bills</h2>
    <p>Open a Treasury auction result and you may see a high rate alongside an investment rate. Both describe the same auction outcome, but they answer different questions. The discount rate expresses the discount from face value using a standard 360-day convention. The investment rate is a coupon-equivalent measure that accounts for the price paid. You can use the price to calculate your own dollar return without guessing which percentage to multiply by your deposit.</p>
    <p>The distinction matters when you compare a bill with a savings account, a certificate of deposit or another bill with a different maturity. A short bill does not pay the quoted annual rate over its entire term. Start with the dollars you pay and the dollars due at maturity, then check the time between the issue and maturity dates.</p>
    <h3>What the discount rate measures</h3>
    <p>A bill is generally issued below its face value. If a $1,000 bill costs $990, the difference is $10. The bank discount calculation divides that $10 by $1,000, then annualizes using 360 days and the actual number of days to maturity. The discount rate is a quoting convention. It does not use the $990 you actually spent as its denominator.</p>
    <h3>What the investment rate measures</h3>
    <p>The investment rate gives a coupon-equivalent yield. For a short bill, the calculation uses the gain relative to the purchase price and the relevant year length. The Treasury’s <a href="https://www.treasurydirect.gov/marketable-securities/understanding-pricing/">pricing explanation</a> describes the published measures. Its <a href="https://www.treasurydirect.gov/files/laws-and-regulations/07-28-2004-final-rule.pdf">bill pricing formulas</a> explain the day-count conventions and the different calculation for longer bills.</p>
    <p>For the short-bill examples below, assume a 365-day year. The year following an actual issue date can include February 29, which changes the applicable year count. Use the published investment rate when the Treasury calculation uses a different convention. Bills longer than half a year require the applicable Treasury formula.</p>
    <h2>Three examples at the same discount rate</h2>
    <p>Assume a hypothetical 4% bank discount rate, $10,000 face value and no fees. These are teaching examples, not live auction quotes. The price per $100 is 100 × (1 − 0.04 × days ÷ 360). The short-bill investment rate is the discount in dollars divided by the price paid, multiplied by 365 ÷ days. Rounding the displayed price can slightly change the result.</p>
    <div className="overflow-x-auto">
      <table className="min-w-[340px] text-sm [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]">
        <caption>Illustrative bill prices and returns at a 4% discount rate</caption>
        <thead><tr><th scope="col">Days</th><th scope="col">Price per $100</th><th scope="col">Interest on $10,000 face</th><th scope="col">Annualized investment rate</th></tr></thead>
        <tbody>
          <tr><th scope="row">28</th><td>$99.6889</td><td>$31.11</td><td>4.0682%</td></tr>
          <tr><th scope="row">91</th><td>$98.9889</td><td>$101.11</td><td>4.0970%</td></tr>
          <tr><th scope="row">182</th><td>$97.9778</td><td>$202.22</td><td>4.1393%</td></tr>
        </tbody>
      </table>
    </div>
    <figure>
      <svg role="img" aria-labelledby="bill-chart-title bill-chart-desc" viewBox="0 0 450 150" className="w-full max-w-xl">
        <title id="bill-chart-title">Illustrative interest in dollars</title>
        <desc id="bill-chart-desc">At a hypothetical four percent discount rate on ten thousand dollars face value, 28 days earns 31.11 dollars, 91 days earns 101.11 dollars and 182 days earns 202.22 dollars.</desc>
        <g fill="currentColor" fontSize="13"><text x="0" y="28">28 days</text><text x="0" y="72">91 days</text><text x="0" y="116">182 days</text></g>
        <g fill="#137c83"><rect x="85" y="10" width="44" height="24" rx="3"/><rect x="85" y="54" width="143" height="24" rx="3"/><rect x="85" y="98" width="286" height="24" rx="3"/></g>
        <g fill="currentColor" fontSize="13"><text x="135" y="28">$31.11</text><text x="234" y="72">$101.11</text><text x="377" y="116">$202.22</text></g>
      </svg>
      <figcaption>Illustrative interest in dollars by holding period. Source: Treasury pricing formula and hypothetical inputs, December 22, 2026. The table gives the same values.</figcaption>
    </figure>
    <p>The longer bill earns more dollars in this example because the same discount rate applies over more days. That does not mean the longer bill is always better. Actual auction rates differ by maturity, and the money is tied up for different periods. Compare the dates against when you need the cash.</p>
    <h2>Work backward from the price you will pay</h2>
    <p>For a $10,000 face amount at the illustrative 91-day price, the purchase cost is about $9,898.89. At maturity the face amount is $10,000, leaving about $101.11 of interest before taxes or costs. Divide that interest by the purchase cost to get the holding-period return. Annualizing that result is a separate step. Keep the unrounded price until the last calculation.</p>
    <p>If you have exactly $10,000 to invest, the face amount and purchase cost are different quantities. Treasury purchases use specified denominations. Check the confirmation for the actual amount debited and any cash left over. A comparison that assumes every dollar of your bank balance went into the bill can overstate the dollars earned.</p>
    <h3>Use the issue and maturity dates</h3>
    <p>Do not assume every bill labeled three months has exactly the same number of days remaining when you buy it. A newly issued bill and a bill purchased through a broker in the secondary market can have different remaining terms. Use the dates and price on your confirmation. A secondary-market price can also include a spread or transaction cost that changes your net return.</p>
    <h2>Compare a bill with a bank account</h2>
    <p>Write down the cash available today, the date you need it and the bank’s APY. Estimate the bank interest for the same period, using the bank’s compounding terms. Compare that amount with the bill’s maturity proceeds less its purchase cost. If you expect to need the money early, include the possibility of selling the bill at a different market price.</p>
    <p>Our <Link href="/calculators/cd-ladder">CD ladder calculator</Link> can help you explore how staggered maturities affect a cash plan. Enter your own assumptions and compare the maturity schedule with the dates you expect to spend the money. The calculator does not price Treasury auctions. For a bill ladder, use the <Link href="/blog/treasury-bill-ladder">Treasury bill ladder guide</Link> and keep a separate record of each bill’s price and maturity.</p>
    <h3>Match the same starting cash and time horizon</h3>
    <p>Suppose you are setting aside money for a bill due in three months. Start with the date the payment must clear and work backward. A Treasury maturity on the payment date may leave too little time to move the proceeds to your checking account. Check the transfer timing and keep the payment money in an accessible account if the dates do not line up.</p>
    <p>For a bank account, estimate interest over the same period using its APY and the bank’s terms. An approximate calculation for a constant APY is starting cash × ((1 + APY) raised to days ÷ 365 − 1), with APY entered as a decimal. This assumes the stated APY applies throughout the period. A variable savings rate can change, and the bank’s actual daily calculation can differ.</p>
    <p>For the bill, compare maturity proceeds less the actual purchase cost. If the bill costs less than the cash you set aside, account for the leftover cash separately. A fair comparison uses the same starting balance on both sides. If you have to sell the bill before maturity, use the sale proceeds instead of face value and include any trading costs.</p>
    <h3>Why a higher annualized rate may pay fewer dollars</h3>
    <p>A four-week bill can have a higher annualized investment rate than a six-month bill and still pay less at its first maturity. The shorter bill gives you another chance to choose where to put the money. You cannot know the next auction rate in advance. To compare repeated purchases with a longer bill, write down a range of possible reinvestment rates and keep each scenario separate.</p>
    <p>For a fixed expense, the maturity date may matter more than a small difference in yield. For money you can leave invested, compare the extra expected dollars with the flexibility you give up. A ladder spreads maturity dates across several purchases. It does not remove the need to check the terms of each replacement bill.</p>
    <h2>What to check on auction day</h2>
    <p>A noncompetitive bid accepts the auction rate. Before submitting, verify the security and issue date, the amount you intend to buy and the account that will fund the purchase. After the auction, save the result and your confirmation. The <a href="https://www.treasurydirect.gov/marketable-securities/treasury-bills/">TreasuryDirect bill overview</a> explains how bills are sold and paid. Check your own account for the final price and maturity date.</p>
    <p>If you plan to reinvest, remember that the next auction can have a different rate. An annualized figure from this auction does not lock in a year of future returns. Keep enough cash outside the ladder for bills that cannot wait. When a bill matures, decide whether to reinvest based on the new terms and your current cash needs.</p>
    <h2>Keep a simple comparison record</h2>
    <p>For each purchase, save the face amount, cash paid, issue date, maturity date and any fees. Add a column for the expected interest at maturity. If you sell before maturity, replace the expected amount with the actual sale proceeds and record the date. That gives you a consistent basis for comparing the result with another cash option.</p>
    <p>Federal and state tax treatment can differ across cash products. Check the applicable rules and your own tax circumstances before making an after-tax comparison. The <a href="https://www.treasurydirect.gov/marketable-securities/understanding-pricing/">Treasury pricing page</a> explains the published rates, while your tax records establish the amounts to report. Revisit the plan when rates or your cash needs change.</p>
  </ReviewedGuide>;
}
