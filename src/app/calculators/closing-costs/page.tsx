import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import Link from 'next/link';

import ClosingCostsClient from './ClosingCostsClient';
import CalculatorFAQ from '@/components/CalculatorFAQ';
import SemrushIntentSection from '@/components/seo/SemrushIntentSection';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Closing Costs Calculator: Estimate Cash to Close',
    description: 'Estimate buyer and seller closing costs for a U.S. home purchase. See how the down payment, earnest money and credits change cash to close.',
    alternates: { canonical: '/calculators/closing-costs' },
    openGraph: {
        type: 'website',
        title: 'Closing Costs Calculator: Estimate Cash to Close',
        description: 'Estimate buyer closing-cost categories for a U.S. home purchase using your own assumptions.',
        url: 'https://usfinnexus.com/calculators/closing-costs',
        images: [{ url: 'https://usfinnexus.com/icon-512.png', width: 512, height: 512, alt: 'Closing Cost Calculator' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Closing Costs Calculator: Estimate Cash to Close',
        description: 'Estimate common home-purchase closing-cost categories.',
        images: ['https://usfinnexus.com/icon-512.png'],
    },
};

const CLOSING_COSTS_FAQS = [
    {
        question: 'What costs can appear at a home closing?',
        answer: 'Depending on the transaction, costs can include lender charges, appraisal or valuation fees, title and settlement services, recording charges, prepaid interest, initial escrow deposits, property taxes, homeowners insurance and other state or local charges. Your Loan Estimate and Closing Disclosure are the best transaction-specific sources for a financed purchase.',
    },
    {
        question: 'Who pays buyer-agent and seller-agent compensation?',
        answer: 'Real-estate broker compensation is negotiable and transaction-specific. Do not assume a universal percentage or that one party always pays both sides. Review the applicable representation agreement, purchase contract and closing documents.',
    },
    {
        question: 'Can a seller contribute toward a buyer’s closing costs?',
        answer: 'Seller concessions can be permitted, but limits and eligible costs depend on the mortgage program, occupancy, loan-to-value and transaction terms. Confirm the current rules for your specific loan with the lender.',
    },
    {
        question: 'Can closing costs be financed?',
        answer: 'Treatment varies by loan and cost type. Some costs may be financed when program rules and appraisal constraints allow, while others are paid at closing or offset through lender credits or seller concessions. A higher-rate lender-credit structure is not literally cost-free.',
    },
    {
        question: 'Why can the calculator differ from my Closing Disclosure?',
        answer: 'Actual fees depend on lender, title provider, location, property, closing date, taxes, insurance, credits and negotiated terms. Use the calculator for planning and the official transaction disclosures for the final numbers.',
    },
];

export default function ClosingCostsPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="Closing Cost Calculator"
                description="Estimate common home-purchase closing-cost categories using transaction and location assumptions."
                url="https://usfinnexus.com/calculators/closing-costs"
                dateModified="2026-12-06"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/calculators' }, { name: 'Closing Cost Calculator', item: '/calculators/closing-costs' }]} />
            <ClosingCostsClient />

            <section className="prose prose-slate mx-auto my-10 max-w-3xl">
                <h2>Closing costs vs. cash to close: a worked example</h2>
                <p>Suppose you buy a $400,000 home with $80,000 down and $8,000 in buyer closing costs before credits. If you have a $2,000 eligible seller credit and a $5,000 earnest-money deposit already paid, your estimated cash to close is <strong>$81,000</strong> ($80,000 + $8,000 − $2,000 − $5,000), assuming no other adjustments.</p>
                <p>Compare your lender’s <a href="https://www.consumerfinance.gov/owning-a-home/loan-estimate/">Loan Estimate, page 2</a> with the <a href="https://www.consumerfinance.gov/owning-a-home/closing-disclosure/">Closing Disclosure, page 3</a>. Don’t subtract a credit twice if it’s already in the totals. Need a down payment target? Use the <Link href="/calculators/down-payment">down payment savings calculator</Link>.</p>
            </section>
            <section className="prose prose-slate mx-auto my-8 max-w-3xl">
                <h2>Where the numbers appear on a Loan Estimate</h2>
                <p>Compare lender origination charges in Section A, services you cannot shop for in B and services you can shop for in C. Taxes and government fees are in E, prepaids in F, initial escrow in G, and other costs in H. Section J combines loan and other costs after lender credits; use the separate cash-to-close calculation for down payment, deposits and other adjustments. See the <a href="https://www.consumerfinance.gov/owning-a-home/compare/compare-loan-estimates/">CFPB Loan Estimate comparison</a>.</p>
                <p>A state transfer tax estimate is not a closing quote. California cities can impose local amounts; for example, <a href="https://www.sf.gov/information/transfer-tax">San Francisco has its own transfer tax schedule</a>. Use the property jurisdiction and the buyer portion from your written quote. Seller commissions shown here are illustrative assumptions, not fixed rates; compare them with your written compensation agreements.</p>
            </section>
            <SemrushIntentSection slug="closing-costs" />
            <CalculatorFAQ faqs={CLOSING_COSTS_FAQS} title="Closing Cost Calculator FAQs" />
        <ContextualInternalLinks currentSlug="closing-costs" showBlogs showCalculators />
        <CalculatorBenchmarks slug="closing-costs" /></div>
    );
}
