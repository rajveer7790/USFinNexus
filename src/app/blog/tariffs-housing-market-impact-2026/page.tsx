import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/tariffs-housing-market-impact-2026';
const url = 'https://usfinnexus.com' + path;
const title = 'Tariffs and Home Prices: What Buyers Can Verify';
const description = 'Separate tariff rates, builder material quotes, construction costs and sale prices. See how to compare fixed-price contracts and allowances.';
const image = '/images/mortgage-cash-reserves-after-closing-2026.webp';
const date = '2026-12-06';

export const metadata: Metadata = completeEditorialMetadata({ title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: 'article', publishedTime: '2026-04-08', modifiedTime: date, images: [{ url: image, width: 1200, height: 630, alt: title }] } });

const faqs: [string, string][] = [
    ['Do tariffs add a fixed dollar amount to every new home?', 'No. Import duties depend on the product and its origin, while a builder’s costs depend on suppliers, inventory and the contract. A survey estimate is not a surcharge on a specific home.'],
    ['Where can I verify a U.S. tariff rate?', 'Start with the USITC Harmonized Tariff Schedule revision in effect on the relevant date. Product classification, country of origin, exclusions and additional duties can matter. Ask the importer or a qualified customs specialist to confirm the applicable rate.'],
];

export default function Page() {
    return <ReviewedGuide title={title} description={description} path={path} image={image} alt={title} published="2026-04-08" modified={date} faqs={faqs} answer={<>Tariffs can raise the cost of some imported materials. They do not add the same amount to every home or determine your mortgage rate. Compare itemized builder quotes and contract terms instead of treating an industry estimate as your bill.</>}>
        <h2>Four numbers that answer different questions</h2>
        <ul><li><strong>Import duty:</strong> The applicable rate depends on the product code, origin and rules at entry. Use the <a href="https://www.usitc.gov/harmonized_tariff_information/hts/archive/list">USITC tariff schedule and revision archive</a>; don’t apply a headline rate to all steel or lumber.</li><li><strong>Material quote:</strong> Distributors and suppliers can change prices for multiple reasons, including shipping, supply and prior inventory.</li><li><strong>Builder cost:</strong> Labor, domestic alternatives and supplier contracts affect how much of a material-price increase reaches the project budget.</li><li><strong>Home price:</strong> Local demand, competition, incentives and the purchase contract determine the offered price and cash required.</li></ul>
        <p>The <a href="https://www.nahb.org/advocacy/top-priorities/building-materials-trade-policy/how-tariffs-impact-home-building">NAHB tariff page</a> reports an April 2025 builder survey estimate of $10,900 for a typical cost effect. That is a survey response from a stated period, not a verified 2026 national per-home charge, a breakdown by material or proof of how much buyers paid.</p>
        <h2>Check who absorbs a change order</h2>
        <p>Say an allowance is $12,000 and the final quote is $13,500. The difference is $1,500, before markup or tax. That is what you need to reconcile under the contract, even if the builder attributes all or part of it to a tariff. Ask which costs are fixed, when prices can change, what evidence supports a change and whether a substitution or cancellation is allowed.</p>
        <h2>Compare final cash and monthly cost</h2>
        <p>Ask for the same specification, lock or quote expiration, and completion assumptions from each builder. Test a higher price with the <Link href="/calculators/mortgage-calculator">mortgage payment calculator</Link> and track deposit and closing costs separately. Use the <Link href="/mortgage-rates">weekly mortgage-rate page</Link> for market context, not to attribute your lender’s quote to one policy event.</p>
    </ReviewedGuide>;
}
