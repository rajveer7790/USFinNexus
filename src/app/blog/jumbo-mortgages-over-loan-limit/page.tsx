import type { Metadata } from 'next';
import Link from 'next/link';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import { Calculator, AlertTriangle, Scale, ShieldCheck } from 'lucide-react';
import AuthorBio, { USFinNexusEditorialTeam } from '@/components/AuthorBio';
import RelatedCalculators from '@/components/RelatedCalculators';
import Breadcrumbs from '@/components/Breadcrumbs';
import ArticleSchema from '@/components/ArticleSchema';

export const metadata: Metadata = {
    title: 'Jumbo Mortgage Limits and Requirements for 2027',
    description: 'Find out when a loan is jumbo, compare 2026 and 2027 county limits, and see how a down payment can move a loan below the conforming limit.',
    openGraph: {
        title: 'Jumbo Mortgage Limits and Requirements for 2027',
        description: 'Compare conforming loan limits and see how a down payment can change whether a loan is jumbo.',
        url: 'https://usfinnexus.com/blog/jumbo-mortgages-over-loan-limit',
        type: 'article',
        siteName: 'USFinNexus',
        images: [{ url: 'https://usfinnexus.com/images/home-hero-v2.png', width: 1200, height: 630, alt: 'Jumbo Mortgage Guide' }]
    },
    alternates: { canonical: 'https://usfinnexus.com/blog/jumbo-mortgages-over-loan-limit' },
};

export default function PostComponent() {
    return (
        <>
            <ArticleSchema
                title="Jumbo Mortgage Limits and Requirements for 2027"
                description="See when a loan is jumbo and compare current conforming loan limits, down payments and lender requirements."
                url="https://usfinnexus.com/blog/jumbo-mortgages-over-loan-limit"
                datePublished="2026-05-26"
                dateModified="2026-12-07"
                authorName="USFinNexus Editorial Team"
                keywords={['jumbo loan', 'conforming limit', 'luxury real estate']}
            />


            <div className="max-w-4xl mx-auto px-4 py-7 sm:py-9">
                <Breadcrumbs items={[
                    { name: 'Blog', item: '/blog' },
                    { name: 'Jumbo Mortgages Explained', item: '/blog/jumbo-mortgages-over-loan-limit' }
                ]} />

                <article className="prose prose-slate prose-lg max-w-none">
                    <header className="mb-12">
                        <span className="inline-block px-3 py-1 rounded text-xs font-bold mb-4 bg-indigo-100 text-indigo-800">
                            Home Loans
                        </span>
                        <h1 className="text-4xl md:text-5xl font-black mb-6 text-navy-900 leading-tight">
                            Jumbo Mortgage Limits and Requirements for 2027
                        </h1>
                        <div className="flex items-center text-sm text-gray-600 gap-4">
                            <span className="font-semibold text-blue-700">By {USFinNexusEditorialTeam.name}</span>
                            <span>·</span>
                            <span>Updated December 7, 2026</span>
                            <span>·</span>
                            <span>7 min read</span>
                        </div>
                    </header>

                    <p className="lead text-2xl text-gray-700 mb-10 font-light leading-relaxed">
                        A conventional loan is jumbo when its loan amount exceeds the applicable conforming loan limit. That limit governs what Fannie Mae and Freddie Mac can acquire, not what a lender is legally allowed to lend.
                    </p>
                    <p>
                        Start with the loan amount rather than the purchase price. The threshold depends on the property’s location, unit count and applicable year.
                    </p>

                    <hr className="my-10" />

                    <h2 className="text-3xl font-bold mt-12 mb-6 text-navy-900 flex items-center gap-3">
                        <Scale className="w-8 h-8 text-blue-600" />
                        What Triggers a Jumbo Loan?
                    </h2>

                    <p>
                        Fannie Mae and Freddie Mac can acquire eligible loans up to the applicable conforming limit. A loan at or below that amount meets the size test only; conforming financing also requires the loan to meet other eligibility criteria.
                    </p>

                    <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 my-8 shadow-sm">
                        <h3 className="text-xl font-bold mb-4">One-unit conforming limits: 2026 and 2027</h3>
                        <div className="overflow-x-auto"><table><caption>FHFA baseline and ordinary high-cost ceiling</caption><thead><tr><th scope="col">Year</th><th scope="col">Baseline</th><th scope="col">Ordinary ceiling</th></tr></thead><tbody><tr><th scope="row">2026</th><td>$832,750</td><td>$1,249,125</td></tr><tr><th scope="row">2027</th><td>$855,400</td><td>$1,283,100</td></tr></tbody></table></div>
                        <p>An $850,000 loan exceeds the one-unit 2026 baseline but falls below the 2027 baseline. It might already be inside the 2026 conforming limit in a higher-cost county. Check applicable year, county, units and special jurisdictions in the <a href="https://www.fhfa.gov/data/conforming-loan-limit">FHFA lookup</a>, then confirm delivery timing with the lender. Compare the loan amount against a verified county cap in the <Link href="/blog/2027-conforming-loan-limits">2027 conforming loan limits calculator</Link>. Use the result to decide which quotes to request.</p>
                        <p><strong>Example: a $1 million purchase.</strong> For a one-unit property in a 2027 baseline county, $100,000 down leaves a $900,000 loan ($44,600 above the limit). A $144,600 down payment brings the base loan to $855,400, meeting the loan-size test before any other financed amounts. In a higher-limit county, the same $900,000 loan may already meet the size test.</p>
                    </div>

                    <h2 className="text-3xl font-bold mt-16 mb-6 text-navy-900 flex items-center gap-3">
                        <ShieldCheck className="w-8 h-8 text-emerald-600" />
                        What Do Jumbo Lenders Check?
                    </h2>

                    <p>
                        Jumbo loans are nonconforming by size. Credit standards, down payment, cash reserves and documentation vary by lender; ask lenders which rules apply to your quote.
                    </p>
                    <ul>
                        <li><strong>Credit:</strong> Ask what score the lender needs for the down payment and loan size you are considering.</li>
                        <li><strong>Reserves:</strong> Ask which assets count and how many months of housing payments you need after closing. If a lender requires 12 months at $8,000 per month, that is $96,000 in eligible assets after closing.</li>
                        <li><strong>Debt-to-income:</strong> Ask how the lender counts income and monthly debts. There is no universal 43% jumbo cap.</li>
                    </ul>

                    <div className="my-10 p-6 bg-gradient-to-r from-blue-900 to-indigo-900 rounded-xl text-white shadow-lg">
                        <h4 className="text-xl font-bold mb-2 flex items-center gap-2">
                            <Calculator className="w-5 h-5" /> Calculate Your Jumbo Payment
                        </h4>
                        <p className="text-blue-100 mb-4 text-sm">
                            Estimate principal, interest, property taxes and insurance using the loan terms and local costs in your quote.
                        </p>
                        <Link href="/calculators/mortgage-calculator" className="inline-flex items-center justify-center px-5 py-2.5 bg-white text-blue-900 font-bold rounded-lg hover:bg-blue-50 transition-colors text-sm">
                            Launch Mortgage Calculator
                        </Link>
                    </div>

                    <hr className="my-10" />

                    <h2 className="text-3xl font-bold mt-12 mb-6 text-navy-900 flex items-center gap-3">
                        <AlertTriangle className="w-8 h-8 text-amber-500" />
                        How Much Down Payment Do You Need for a Jumbo Loan?
                    </h2>

                    <p>
                        There is no single jumbo down-payment or mortgage-insurance rule. Ask whether a lower down payment changes the rate or fees, and whether the product charges mortgage insurance. Compare that quote with a larger down payment while keeping enough cash for closing and reserves.
                    </p>

                    <h2 className="text-3xl font-bold mt-16 mb-6 text-navy-900">Are Jumbo Rates Higher?</h2>
                    <p>
                        Jumbo rates can be higher or lower than conforming rates. Ask for written Loan Estimates on the same day using the same term and rate-lock period. Compare the rate, points or credits, cash to close and five-year borrowing cost, not just the advertised rate.
                    </p>

                <ContextualInternalLinks currentSlug="jumbo-mortgages-over-loan-limit" showBlogs showCalculators />


                <section className="mt-10 border-t border-gray-200 pt-6 not-prose">
                    <h2 className="text-xl font-bold mb-3">Sources and further reading</h2>
                    <ul className="list-disc pl-6 space-y-2 text-sm">
                    <li><a href="https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027">FHFA, 2027 conforming loan limits</a></li>
                    <li><a href="https://www.consumerfinance.gov/owning-a-home/conventional-loans/">CFPB, conventional and jumbo loans</a></li>
                    <li><a href="https://www.consumerfinance.gov/owning-a-home/compare/compare-loan-estimates/">CFPB, compare Loan Estimates</a></li>
                    </ul>
                </section>
</article>

                <div className="mt-16">




                <RelatedCalculators />
                    <AuthorBio author={USFinNexusEditorialTeam} />
                </div>
            </div>
        </>
    );
}
