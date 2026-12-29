import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/december-2026-7-year-treasury-note-auction';
const url = `https://usfinnexus.com${path}`;
const title = 'December 2026 7-Year Treasury Auction: Yield vs. Coupon';
const description = 'The December 29 seven-year Treasury auction yielded 4.985%. See why the 4.875% coupon is different, what $10,000 cost, and what an early sale could bring.';
const image = '/images/december-2026-7-year-treasury-note-auction.webp';
const alt = 'A folded ivory sheet, pencil and calculator on a sunlit walnut desk';
const date = '2026-12-29';
const decemberResults = 'https://www.treasurydirect.gov/instit/annceresult/press/preanre/2026/R_20261229_2.pdf';
const novemberResults = 'https://www.treasurydirect.gov/instit/annceresult/press/preanre/2026/R_20261125_3.pdf';
const treasuryNotes = 'https://www.treasurydirect.gov/marketable-securities/treasury-notes/';
const treasuryBuying = 'https://www.treasurydirect.gov/marketable-securities/buying-a-marketable-security/';
const treasurySelling = 'https://www.treasurydirect.gov/marketable-securities/selling-marketable-securities/';
const secBondRisk = 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-86';

export const metadata: Metadata = completeEditorialMetadata({
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
        type: 'article', title, description, url,
        publishedTime: date, modifiedTime: date,
        images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }],
    },
});

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const cents = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const signedCents = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', signDisplay: 'exceptZero' });
const couponRate = 0.04875;
const auctionPricePerDollar = 0.99356666;
const exampleFace = 10000;
const exampleCost = exampleFace * auctionPricePerDollar;
const halfYearCoupon = exampleFace * couponRate / 2;
const saleScenarios = [0.04, 0.05, 0.06].map(annualYield => {
    const semiannualYield = annualYield / 2;
    const periodsLeft = 12;
    const discountFactor = (1 + semiannualYield) ** -periodsLeft;
    const salePrice = halfYearCoupon * (1 - discountFactor) / semiannualYield + exampleFace * discountFactor;
    return {
        label: `${(annualYield * 100).toFixed(0)}% yield`,
        salePrice,
        proceeds: salePrice + 2 * halfYearCoupon,
        change: salePrice + 2 * halfYearCoupon - exampleCost,
    };
});
const saleChartScale = 1200;

const faqs: [string, string][] = [
    ['What was the December 29, 2026, seven-year Treasury auction yield?', 'Treasury reported a 4.985% high yield, a 4.875% fixed annual coupon and a price of $99.356666 per $100 of face value. The note issues December 31, 2026, and matures December 31, 2033.'],
    ['How much interest does a $10,000 seven-year Treasury note pay?', 'At the 4.875% fixed coupon on this particular note, $10,000 of face value pays $243.75 every six months, or $487.50 over two payments, before tax. Other seven-year notes can have different coupons.'],
    ['Can I still get the December 29 auction price?', 'The auction is closed. A bank or broker may be able to quote the same CUSIP in the secondary market, where the price, accrued interest and any trading costs can differ. You can also compare terms at the next seven-year auction once Treasury releases them.'],
    ['Can I lose money if I sell a Treasury note early?', 'Yes. A higher market yield can lower the resale price of an existing fixed-rate note. Compare net sale proceeds plus any coupons received with your original cost. The price can fall far enough to offset the coupons you collected.'],
    ['Is Treasury note interest taxed?', 'TreasuryDirect says the interest is subject to federal income tax and exempt from state and local income taxes. If you buy at a discount, sell early, or hold the note in a retirement account, consult the relevant tax guidance for your situation.'],
];

export default function DecemberTreasuryAuctionPage() {
    return <ReviewedGuide title={title} description={description} path={path} published="2026-12-29" modified="2026-12-29" image={image} alt={alt} faqs={faqs}
        answer={<>The December 29, 2026, seven-year U.S. Treasury note auction cleared at <strong>4.985%</strong>, with a <strong>4.875% fixed coupon</strong>. Buying $10,000 of face value at the auction cost about <strong>$9,935.67</strong> and pays <strong>$243.75 every six months</strong> before tax. Those payments are fixed. The price you could get by selling early can change.</>}>
        <h2>What changed at the December 29 auction?</h2>
        <p>The U.S. Treasury offered $44 billion in seven-year notes on December 29. Its <a href={decemberResults}>official auction result</a> lists CUSIP <strong>91282CSE2</strong>, the identifier you can use to look up this specific note. Treasury set the issue date for December 31, 2026, and the maturity date for December 31, 2033. The auction result shows a price of $99.356666 for every $100 of face value, with no accrued interest due at that auction.</p>
        <p>In the <a href={novemberResults}>November 25 seven-year auction</a>, the high yield was 4.708% and the coupon was 4.625%. The December auction yield was 0.277 percentage points higher. Each auction sold a different note. If you already own the November note, the December result leaves your coupon at 4.625%. It may change the price someone is willing to pay for your note.</p>
        <h2>Which number tells you how much cash you’ll receive?</h2>
        <h3>The coupon sets your interest payments</h3>
        <p>Multiply face value by 4.875%, then divide by two. That is the scheduled interest for a six-month period on this note, before taxes. On $10,000 of face value, it works out to $243.75 every six months. The figure stays the same whether you paid the auction price or later buy the note at a higher or lower price. At maturity, Treasury repays face value and makes the last scheduled interest payment. See <a href={treasuryNotes}>TreasuryDirect’s guide to Treasury notes</a> for the general payment rules.</p>
        <h3>The yield reflects what you paid and what the note will pay</h3>
        <p>Think of the 4.985% auction yield as an annualized rate that links the price to the scheduled coupons and repayment at maturity. These buyers paid a little less than face value and are due full face value at maturity. That discount helps explain why the yield was above the coupon. Turning the quoted yield into a realized compound return also depends on what you earn when you reinvest coupon payments. If you spend the interest or put it somewhere earning a different rate, your ending balance will differ.</p>
        <p>Short-term bills use a different payment pattern. They generally pay face value at maturity without sending regular coupons. Our <Link href="/blog/treasury-bill-discount-vs-investment-rate">guide to Treasury bill discount and investment rates</Link> explains why the figures on a bill auction announcement can differ. When you’re comparing a bill, a note and a bank CD, write down when the cash arrives and how long the rate lasts. An annualized number by itself won’t tell you whether the cash arrives before your bill is due.</p>

        <h2>Three examples of buying at the auction price</h2>
        <p>To estimate the issue cost, divide the face amount by $100 and multiply by $99.356666. Calculate the coupon separately using the face amount. These examples apply only to successful purchases at the December 29 auction price. The amounts are in U.S. dollars, rounded for display. The six-month coupons for the first two examples fall on a half-cent before rounding.</p>
        <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
            <table className="my-0 w-full text-sm">
                <caption className="px-3 py-3 text-left">December 29 auction cost and scheduled cash flows in U.S. dollars, before tax</caption>
                <thead><tr><th scope="col" className="px-3 py-2">Face value</th><th scope="col" className="px-3 py-2">Estimated amount paid at issue</th><th scope="col" className="px-3 py-2">Approx. coupon every six months</th><th scope="col" className="px-3 py-2">Principal due at maturity</th></tr></thead>
                <tbody>{[1000, 5000, 10000].map(face => <tr key={face}><th scope="row" className="px-3 py-2">{dollars.format(face)}</th><td className="px-3 py-2">{cents.format(face * auctionPricePerDollar)}</td><td className="px-3 py-2">{cents.format(face * couponRate / 2)}</td><td className="px-3 py-2">{dollars.format(face)}</td></tr>)}</tbody>
            </table>
        </div>
        <p>For the $10,000 example, the auction discount was about $64.33. There are two scheduled coupon payments per year. The discount is recovered through the repayment of face value at maturity. If you are allocating coupon payments to monthly bills, budget for the six-month gaps yourself. Use the <Link href="/calculators/investment">investment growth calculator</Link> to model the growth of a separate account where you save those payments. The calculator uses the return you enter and does not calculate Treasury auction or resale prices.</p>

        <h2>What if you sell after one year?</h2>
        <p>Suppose you buy $10,000 of face value at issue and sell one year after buying, just after receiving the second scheduled coupon. Six years and 12 semiannual payments remain. We discount each remaining $243.75 coupon and the $10,000 maturity payment at half the hypothetical annual yield per six-month period. There is no accrued interest in the model because the sale is valued immediately after a coupon. The assumed yields illustrate price sensitivity. They are neither market forecasts nor quotes.</p>
        <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
            <table className="my-0 w-full text-sm">
                <caption className="px-3 py-3 text-left">Illustrative sale after one year for $10,000 face value, in U.S. dollars</caption>
                <thead><tr><th scope="col" className="px-3 py-2">Assumed annual market yield</th><th scope="col" className="px-3 py-2">Estimated sale price</th><th scope="col" className="px-3 py-2">Sale and two coupons</th><th scope="col" className="px-3 py-2">Gain or loss vs. auction cost</th></tr></thead>
                <tbody>{saleScenarios.map(scenario => <tr key={scenario.label}><th scope="row" className="px-3 py-2">{scenario.label}</th><td className="px-3 py-2">{cents.format(scenario.salePrice)}</td><td className="px-3 py-2">{cents.format(scenario.proceeds)}</td><td className="px-3 py-2">{signedCents.format(scenario.change)}</td></tr>)}</tbody>
            </table>
        </div>
        <figure className="my-6 rounded-xl border border-slate-200 p-4" aria-labelledby="treasury-sale-caption">
            <figcaption id="treasury-sale-caption" className="font-semibold">Gain or loss after an illustrative sale one year after issue</figcaption>
            <ul className="!my-3 !list-none !space-y-3 !p-0">{saleScenarios.map(({ label, change }) => <li key={label} className="!p-0">
                <div className="flex justify-between gap-3 text-sm"><span>{label}</span><strong>{signedCents.format(change)}</strong></div>
                <div aria-hidden="true" className="mt-1 grid h-3 grid-cols-2 divide-x divide-slate-500 overflow-hidden rounded-sm bg-slate-100 dark:bg-slate-800">
                    <div className="flex justify-end"><div className="bg-amber-600" style={{ width: `${Math.max(-change, 0) / saleChartScale * 100}%` }} /></div>
                    <div className="flex"><div className="bg-sky-700 dark:bg-sky-400" style={{ width: `${Math.max(change, 0) / saleChartScale * 100}%` }} /></div>
                </div>
            </li>)}</ul>
            <p className="!my-0 text-sm">Scale runs from −$1,200 on the left to +$1,200 on the right, with zero at center. Based on Treasury’s December 29, 2026, auction price and coupon, hypothetical yields and two coupons held in cash. Taxes, trading costs and reinvestment earnings are excluded.</p>
        </figure>
        <p>At a hypothetical 6% yield, the note would sell for about {cents.format(saleScenarios[2].salePrice)}. Even adding both coupons, the example comes out {cents.format(-saleScenarios[2].change)} below the purchase price before tax and fees. At a 4% yield, the same coupon would be worth more to a buyer, so the modeled sale price is higher. The <a href={secBondRisk}>SEC’s bulletin on fixed-rate bond prices</a> explains this relationship. If you hold the note to maturity, day-to-day market prices are less relevant to the dollars you receive. Inflation still affects what those dollars can buy.</p>

        <h2>What to check before buying a Treasury note</h2>
        <h3>Start with the date you need the principal</h3>
        <p>Imagine this money will pay for a down payment in two years. The six-month coupons can add to your savings, but the note won’t return principal on that timetable. You’d have to sell at whatever price is available then. A Treasury bill that matures before your planned closing, or savings you can withdraw when needed, solves a different problem. If the money is set aside for a later goal, compare the note’s maturity and the timing of interest payments with your spending plan before focusing on yield.</p>
        <h3>Ask for the current price and check how a sale would work</h3>
        <p>The December 29 auction is over. A broker may be able to quote this note by CUSIP. Before placing an order, ask for the total settlement amount including any accrued interest or trading costs, the yield at that price, and the maturity date. For a future auction, a <a href={treasuryBuying}>noncompetitive TreasuryDirect bid</a> accepts the yield determined at auction. The prior auction yield is a reference point for comparison.</p>
        <p>If you hold the note in TreasuryDirect and later need to sell, <a href={treasurySelling}>TreasuryDirect’s selling instructions</a> say to transfer it to a bank, broker or dealer for the sale. A new purchase generally has a 45-calendar-day hold before you can transfer it out. Read the applicable reinvestment rules if you funded it with a maturing security. If quick access to the principal is important, check the transfer and trade process before deciding where to hold it.</p>
    </ReviewedGuide>;
}
