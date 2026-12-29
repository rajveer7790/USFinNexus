import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import { calcMonthlyPI } from '@/lib/formulas';

const path = '/blog/october-2026-home-prices-fhfa-case-shiller';
const url = 'https://usfinnexus.com' + path;
const title = 'October 2026 Home Prices: FHFA vs. Case-Shiller';
const description = 'FHFA reported a 0.6% October decline while Case-Shiller rose 0.1% after seasonal adjustment. See what both indexes mean for your offer and monthly payment.';
const image = '/images/october-2026-home-prices-fhfa-case-shiller.webp';
const alt = 'Detached homes along a residential street in winter sunlight';
const date = '2026-12-29';
const fhfa = 'https://www.fhfa.gov/news/news-release/fhfa-house-price-index-down-0.6-percent-in-october-up-1.5-percent-from-last-year';
const sp = 'https://www.spglobal.com/spdji/en/documents/indexnews/announcements/20261229-1486180/1486180_cshomeprice-release-1229.pdf';
const pmms = 'https://www.freddiemac.com/pmms';
const estimate = 'https://www.consumerfinance.gov/owning-a-home/loan-estimate/';

export const metadata: Metadata = completeEditorialMetadata({
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
        type: 'article', title, description, url,
        publishedTime: date, modifiedTime: date,
        images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }],
    },
});

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const cents = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 });
const scenarios = [
    { label: 'Starting example', price: 350000, rate: 7.21 },
    { label: 'Price 0.6% lower, same rate', price: 347900, rate: 7.21 },
    { label: 'Same price, lower rate', price: 350000, rate: 6.75 },
    { label: 'Price 0.6% lower, higher rate', price: 347900, rate: 7.50 },
].map(({ label, price, rate }) => {
    const loan = price * 0.8;
    return { label, price, rate, loan, payment: calcMonthlyPI(loan, rate, 30) };
});
const [base, cheaper, lowerRate, higherRate] = scenarios;
const chartScale = Math.ceil(higherRate.payment / 100) * 100;

const faqs: [string, string][] = [
    ['Did U.S. home prices fall in October 2026?', 'The FHFA purchase-only index fell 0.6% from September after seasonal adjustment and rose 1.5% from a year earlier. The Case-Shiller national index fell 0.4% before seasonal adjustment, rose 0.1% after it, and was up 1.9% year over year on its unadjusted series.'],
    ['Why do FHFA and Case-Shiller show different changes?', 'The indexes use different sets of home sales and different methods. FHFA’s flagship monthly release uses purchase transactions from Fannie Mae and Freddie Mac. Case-Shiller uses a separate sample and a three-month calculation window. Compare the same geography, time period and seasonal adjustment before reading the results together.'],
    ['Should I lower my offer by 0.6% because of the FHFA report?', 'Use local comparable sales and the home’s condition to set your offer. The national 0.6% change is a market measure. Your local prices and the seller’s willingness to negotiate can move differently.'],
    ['Can my mortgage payment rise if the price falls?', 'Yes. In this illustration, a 0.6% lower home price still costs more per month in principal and interest when the fixed rate rises from 7.21% to 7.50%. Taxes, insurance, fees and other loan terms can also change your total cost.'],
    ['Do these releases show what houses are selling for in December?', 'The December 29 releases describe October data. Use fresh local closed sales and current comparable listings for decisions about a home available now. The indexes can also revise previously published values.'],
];

export default function OctoberHomePricesPage() {
    return <ReviewedGuide title={title} description={description} path={path} published="2026-12-29" modified="2026-12-29" image={image} alt={alt} faqs={faqs}
        answer={<>FHFA reported that U.S. home prices fell <strong>0.6% in October 2026</strong> after seasonal adjustment. Case-Shiller’s national measure rose <strong>0.1% on the same monthly, seasonally adjusted basis</strong>. Both rose from a year earlier. For a purchase decision, compare recent sales near the property and get current quotes for the loan you would actually use.</>}>
        <h2>What changed in the December 29 housing releases?</h2>
        <p>The <a href={fhfa}>Federal Housing Finance Agency release</a> reported a 0.6% nationwide decline from September to October and a 1.5% gain from October 2025 to October 2026. The agency also revised September’s monthly change to a 0.1% increase, from the previously reported flat reading. That revision matters when you compare articles written on different dates.</p>
        <p>The <a href={sp}>S&amp;P Dow Jones Indices release</a> reported that the S&amp;P Cotality Case-Shiller national index rose 1.9% year over year before seasonal adjustment, compared with 2.1% in September. From September to October, it was down 0.4% before adjustment and up 0.1% after adjustment. Those monthly and annual comparisons answer different questions. A series can cool in one month while remaining above where it was a year earlier.</p>
        <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
            <table className="my-0 w-full text-sm">
                <caption className="px-3 py-3 text-left">U.S. national home price changes in the October 2026 reports, released December 29</caption>
                <thead><tr><th scope="col" className="px-3 py-2">Measure</th><th scope="col" className="px-3 py-2">September to October</th><th scope="col" className="px-3 py-2">October to October</th></tr></thead>
                <tbody>
                    <tr><th scope="row" className="px-3 py-2">FHFA purchase-only</th><td className="px-3 py-2">−0.6%, seasonally adjusted</td><td className="px-3 py-2">+1.5%, as reported</td></tr>
                    <tr><th scope="row" className="px-3 py-2">Case-Shiller national</th><td className="px-3 py-2">+0.1% adjusted, −0.4% unadjusted</td><td className="px-3 py-2">+1.9%, unadjusted</td></tr>
                </tbody>
            </table>
        </div>
        <h2>Why did the indexes tell different stories?</h2>
        <h3>They follow different sets of homes</h3>
        <p>The indexes track repeat sales to estimate how prices have changed over time. FHFA’s flagship monthly figure is a seasonally adjusted purchase-only index built from Fannie Mae and Freddie Mac mortgage data. The Case-Shiller national measure uses a separate set of sales and a three-month calculation window. In practice, the two series can show different monthly results even after you align the dates and seasonal adjustment.</p>
        <p>This is also different from looking at the median sale price. A median tells you where the middle sale landed among the properties that sold. If more high-priced homes close in one month, the median can rise even when comparable homes have barely changed. Repeat-sales indexes try to account for that mix by tracking price movements for properties that sold more than once. A particular property can still depart from the index because of renovations, condition or demand on its block.</p>
        <h3>National changes hide local differences</h3>
        <p>In the FHFA release, the West South Central division fell 2.2% from September after seasonal adjustment, while East South Central rose 0.3%. Over 12 months, the West South Central division was down 0.7%, while the Middle Atlantic was up 3.9%. Even those regions cover many different markets. The Case-Shiller release also had no valid October update for Detroit because of transaction recording delays. Gaps and reporting lags are good reasons to use local comparables for a specific offer.</p>
        <p>Keep sales counts and prices separate as well. The December 23 Census and HUD release answered how many new single-family homes were selling and how much was available. The <Link href="/blog/november-2026-new-home-sales">November new-home sales guide</Link> explains why construction stage matters for a builder negotiation. Combine those insights with current local listings if you are shopping for a new build.</p>

        <h2>Would a lower price actually lower your mortgage payment?</h2>
        <p>At the same rate and down-payment percentage, a lower price reduces principal and interest. The effect can be small. On a $350,000 purchase with 20% down, a 0.6% price reduction saves {cents.format(base.payment - cheaper.payment)} a month at the same 7.21% rate. Keep the original price and use a hypothetical 6.75% rate instead, and principal and interest falls by {cents.format(base.payment - lowerRate.payment)} a month. A slightly higher rate on the cheaper home can reverse the saving.</p>
        <p>The base rate is the 30-year average from the <a href={pmms}>Freddie Mac survey for December 24, 2026</a>. The other rates are hypothetical. Each example assumes a 30-year fixed-rate loan, 20% down and no points or financing fees in the loan amount. The table excludes property taxes, homeowners insurance, mortgage insurance and HOA dues. Neither the national price change nor these rate scenarios predicts a lender quote or an individual home’s price.</p>
        <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
            <table className="my-0 w-full text-sm">
                <caption className="px-3 py-3 text-left">Illustrative monthly principal and interest in U.S. dollars</caption>
                <thead><tr>{['Scenario','Price','Loan','Fixed rate','Monthly P&I'].map(label => <th scope="col" key={label} className="px-3 py-2">{label}</th>)}</tr></thead>
                <tbody>{scenarios.map(s => <tr key={s.label}><th scope="row" className="px-3 py-2">{s.label}</th><td className="px-3 py-2">{dollars.format(s.price)}</td><td className="px-3 py-2">{dollars.format(s.loan)}</td><td className="px-3 py-2">{s.rate.toFixed(2)}%</td><td className="px-3 py-2">{cents.format(s.payment)}</td></tr>)}</tbody>
            </table>
        </div>
        <figure className="my-6 rounded-xl border border-slate-200 p-4" aria-labelledby="hpi-payment-caption">
            <figcaption id="hpi-payment-caption" className="font-semibold">Monthly principal and interest for each illustration</figcaption>
            <ul className="!my-3 !list-none !space-y-3 !p-0">{scenarios.map(s => <li key={s.label} className="!p-0">
                <div className="flex justify-between gap-3 text-sm"><span>{s.label}</span><span>{cents.format(s.payment)}</span></div>
                <div aria-hidden="true" className="mt-1 h-2 rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-full rounded-full bg-sky-700 dark:bg-sky-400" style={{ width: s.payment / chartScale * 100 + '%' }} /></div>
            </li>)}</ul>
            <p className="!my-0 text-sm">Scale {dollars.format(0)} to {dollars.format(chartScale)} per month. Amounts use fixed-rate amortization and the assumptions in the table. The benchmark is Freddie Mac’s December 24 survey average.</p>
        </figure>
        <p>Use the <Link href="/calculators/mortgage-calculator">mortgage calculator</Link> with your actual price, loan term and lender rate. Add a local tax estimate, an insurance quote for that address and any association dues. When comparing two homes, check whether a price concession changes cash at closing, the monthly payment or both. A seller credit can help with upfront costs, but its value depends on what the lender permits and which expenses it covers.</p>

        <h3>Work backward from your monthly limit</h3>
        <p>Suppose the starting principal-and-interest payment of {cents.format(base.payment)} is your ceiling for that part of the bill. At 7.50% with the same 20% down and 30-year term, you would need a purchase price of roughly {dollars.format(higherRate.price * base.payment / higherRate.payment)} to match it. This uses the fact that the payment is proportional to the starting balance when the rate and term stay fixed. The 0.6% discount in the table gets you to {dollars.format(higherRate.price)}, which is still too high for that payment target. If your all-in budget is the constraint, subtract estimated taxes, insurance and any HOA dues before setting a principal-and-interest ceiling.</p>
        <p>A seller may offer either a lower price or a credit toward eligible closing costs. Ask for a written estimate of each option on the same day. For the price reduction, compare the new loan amount and the new payment. For the credit, check which expenses it would cover and how much cash you would still need at closing. If you expect to own for only a few years, also compare what you would pay over that period. That makes a small monthly change easier to weigh against a larger upfront difference.</p>

        <h2>How to use this report when making an offer</h2>
        <ol>
            <li><strong>Start with closed sales.</strong> Ask your agent for recent sales of similar homes near the property. Compare condition, lot, size and material concessions where known. Then look at nearby active listings to see what else your budget buys.</li>
            <li><strong>Set an all-in budget.</strong> Keep the monthly housing bill and cash at closing in separate columns. Include a repair reserve in your own budget, even though it does not appear in your mortgage payment.</li>
            <li><strong>Compare written quotes.</strong> Ask lenders for the same loan amount, term and rate-lock assumptions. Check rate, points, monthly payment and cash to close together. The <a href={estimate}>CFPB Loan Estimate explainer</a> and our <Link href="/blog/loan-estimate-comparison-checklist-2026">Loan Estimate comparison checklist</Link> show where to find those numbers.</li>
        </ol>
        <p>If you can afford the home only under a lower-rate scenario, compare that scenario with actual offers before you commit. A possible future refinance can be valuable, but its cost and availability depend on future rates, home equity and your circumstances. The October report gives you context for the market. The local sales and written loan terms tell you what the deal may cost today.</p>
    </ReviewedGuide>;
}
