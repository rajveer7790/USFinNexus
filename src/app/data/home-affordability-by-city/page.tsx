import type { Metadata } from 'next';
import Link from 'next/link';
import { DEFAULT_SOCIAL_IMAGE } from '@/lib/social-image';
import { calcMonthlyPI, formatCurrency } from '@/lib/formulas';

const title = 'Home Affordability by Metro: Price-to-Income vs. Payment';
const description = 'Compare metro affordability using published price-to-income data and a worked example showing why mortgage rates and property costs change monthly payments.';
const dataSource = 'https://www.jchs.harvard.edu/son-2026-price-to-income-map';

export const metadata: Metadata = {
    title, description, alternates: { canonical: '/data/home-affordability-by-city' },
    openGraph: { title, description, url: 'https://usfinnexus.com/data/home-affordability-by-city', images: [DEFAULT_SOCIAL_IMAGE] },
};

export default function AffordabilityByCityPage() {
    const lowerRate = calcMonthlyPI(320000, 6, 30);
    const higherRate = calcMonthlyPI(320000, 7, 30);
    return (
        <div className="fn-report-page bg-white min-h-screen py-8 sm:py-10">
            <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg prose-blue">
                <header className="fn-inner-intro">
                    <span className="fn-card-topic">Data &amp; reports · Metro comparison</span>
                    <h1>Home Affordability by U.S. Metro Area</h1>
                    <p>A metro’s home-price-to-income ratio tells you how prices compare with local incomes. It does not tell you what a specific home costs per month or what you can borrow.</p>
                </header>
                <h2>Where to compare metros</h2>
                <p>Use the <a href={dataSource}>Harvard Joint Center for Housing Studies metro map</a> from The State of the Nation’s Housing 2026 to compare actual published ratios. Keep the underlying data year separate from the report year. A metro area includes surrounding communities, so compare the same geographic definition rather than pairing a city-only price with metro-wide income.</p>
                <h2>Worked example: a 5× ratio can imply different payments</h2>
                <p>A $400,000 median price divided by $80,000 in median household income gives a 5.0 ratio. Now compare two illustrative loan scenarios at 20% down with a 30-year term. Principal and interest is {formatCurrency(lowerRate)} per month at 6% versus {formatCurrency(higherRate)} at 7%, a difference of about {formatCurrency(higherRate - lowerRate)} even though the price-to-income ratio did not change. Taxes, insurance, maintenance and dues are separate.</p>
                <h2>Use the ratio to shortlist, then check the actual budget</h2>
                <ul><li>Compare the same source, data year, price measure and income measure across metros.</li><li>Use your quoted rate, down payment and address-specific costs in the <Link href="/calculators/mortgage-calculator">mortgage payment calculator</Link>.</li><li>Compare the <Link href="/data/home-affordability-by-state">effect of local taxes and insurance</Link> and budget separately for closing costs and repairs.</li></ul>
            </article>
        </div>
    );
}
