import type { Metadata } from 'next';
import Link from 'next/link';
import { DEFAULT_SOCIAL_IMAGE } from '@/lib/social-image';
import { calcMonthlyPI, formatCurrency } from '@/lib/formulas';

const title = 'Income Needed to Buy a House by State: Budget Scenarios';
const description = 'See how property taxes and homeowners insurance change the income needed for the same home price. Compare quoted costs before using a 28% planning benchmark.';
export const metadata: Metadata = {
    title, description, alternates: { canonical: '/data/home-affordability-by-state' },
    openGraph: { title, description, url: 'https://usfinnexus.com/data/home-affordability-by-state', images: [DEFAULT_SOCIAL_IMAGE] },
};

const examples = [
    { label: 'Lower tax and insurance quotes', tax: 2400, insurance: 1500 },
    { label: 'Higher tax quote', tax: 7200, insurance: 1500 },
    { label: 'Higher insurance quote', tax: 2400, insurance: 4500 },
    { label: 'Higher quotes for both', tax: 7200, insurance: 4500 },
];
const principalAndInterest = calcMonthlyPI(320000, 6.5, 30);

export default function AffordabilityByStatePage() {
    return (
        <div className="fn-report-page bg-white min-h-screen py-8 sm:py-10">
            <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg prose-blue">
                <header className="fn-inner-intro">
                    <span className="fn-card-topic">Data &amp; reports · State budget scenarios</span>
                    <h1>How Much Income Do You Need to Buy a House by State?</h1>
                    <p>There is no single salary needed in a given state. Compare the same price, down payment and mortgage terms using property-specific taxes, insurance and dues. This table shows the effect of changing only two assumptions; it is not a ranking of state medians.</p>
                </header>
                <h2>Same $400,000 home price, different annual costs</h2>
                <p>All examples use 20% down and a 30-year fixed loan at an illustrative 6.5%. Estimated principal and interest is {formatCurrency(principalAndInterest, 2)} per month. These examples omit HOA dues, maintenance and any separate flood insurance premium. Annual gross income shown is 12 × the monthly housing payment ÷ 0.28. The 28% housing share is a planning choice, not a lender rule.</p>
                <div className="overflow-x-auto">
                    <table>
                        <caption>Illustrative scenarios, rounded to dollars</caption>
                        <thead><tr><th scope="col">Scenario</th><th scope="col">Annual taxes</th><th scope="col">Annual insurance</th><th scope="col">Monthly housing</th><th scope="col">Modeled annual income</th></tr></thead>
                        <tbody>{examples.map(({ label, tax, insurance }) => {
                            const monthly = principalAndInterest + (tax + insurance) / 12;
                            return <tr key={label}><th scope="row">{label}</th><td>{formatCurrency(tax)}</td><td>{formatCurrency(insurance)}</td><td>{formatCurrency(monthly)}</td><td>{formatCurrency(monthly * 12 / 0.28)}</td></tr>;
                        })}</tbody>
                    </table>
                </div>
                <h2>What to verify when comparing states</h2>
                <ol>
                    <li>Ask the local assessor how a sale, exemption or reassessment would affect the tax bill. The seller’s tax bill might not be yours.</li>
                    <li>Request insurance quotes for the actual addresses and compare deductibles and separate coverage.</li>
                    <li>Compare cash to close, HOA dues, maintenance and other debts against your budget. Use the <a href="https://www.consumerfinance.gov/owning-a-home/prepare/figure-out-how-much-you-want-to-spend/">CFPB homebuying budget guide</a>.</li>
                </ol>
                <p>Try the <Link href="/calculators/texas">Texas calculator</Link>, <Link href="/calculators/florida">Florida calculator</Link> or <Link href="/calculators/affordability">U.S. affordability calculator</Link> with quotes you can verify. For a different lens, see <Link href="/data/home-affordability-by-city">metro price-to-income comparisons</Link>.</p>
            </article>
        </div>
    );
}
