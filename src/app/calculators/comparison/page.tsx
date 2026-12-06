import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import nextDynamic from 'next/dynamic';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import ComparisonSeoContent from './ComparisonSeoContent';
import CalculatorFAQ from '@/components/CalculatorFAQ';

import ComparisonClient from './ComparisonClient';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Mortgage Loan Comparison Calculator: Side-by-Side Estimates',
    description: 'Compare up to 3 mortgage loan scenarios side by side. Instantly see total interest, monthly payments, and lifetime costs across different rates, terms, and down payments.',
    alternates: { canonical: 'https://usfinnexus.com/calculators/comparison' },
    openGraph: {
        type: 'website',
        title: 'Mortgage Loan Comparison Calculator 2026',
        description: 'Compare up to 3 mortgage scenarios side by side. Monthly payments, total interest, and lifetime costs.',
        url: 'https://usfinnexus.com/calculators/comparison',
        images: [{ url: 'https://usfinnexus.com/icon-512.png', width: 512, height: 512, alt: 'Mortgage Comparison Calculator 2026 — USFinNexus' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Mortgage Comparison Calculator 2026',
        description: 'Compare up to 3 mortgage scenarios side by side. Find the best loan for your budget.',
        images: ['https://usfinnexus.com/icon-512.png'],
    },
};

const COMPARISON_FAQS = [
    {
        question: 'Is a 15-year or 30-year mortgage better?',
        answer: 'At the same balance and rate, a shorter term generally increases the monthly principal-and-interest payment and lowers lifetime interest. Compare both with your budget and actual quotes.',
    },
    {
        question: 'Should I put 10% or 20% down on a house?',
        answer: 'A conventional purchase loan with less than 20% down generally requires PMI. Putting down 20% generally avoids borrower-paid PMI, but may leave less cash in reserve. This comparison excludes PMI; enter a lender quote in the mortgage calculator for a more complete estimate.',
    },
    {
        question: 'Should I buy mortgage points to lower my rate?',
        answer: 'Discount points can lower the note rate in exchange for an upfront cost. Compare the costs, expected holding period and remaining balance. This tool compares fixed-rate principal and interest only; use the points calculator to model upfront points.',
    },
];

export default function ComparisonPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="Mortgage Loan Comparison Calculator 2026"
                description="Compare up to 3 mortgage scenarios side by side with different rates, terms, and down payments."
                url="https://usfinnexus.com/calculators/comparison"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/#calculators' }, { name: 'Loan Comparison', item: '/calculators/comparison' }]} />
            <div className="pt-8">
                <ComparisonClient />
            </div>
            <ComparisonSeoContent />
            <CalculatorFAQ faqs={COMPARISON_FAQS} title="Loan Comparison — Frequently Asked Questions" />
        <ContextualInternalLinks currentSlug="comparison" showBlogs showCalculators />
        <CalculatorBenchmarks slug="comparison" /></div>
    );
}
