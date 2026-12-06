import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import nextDynamic from 'next/dynamic';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import PointsBuydownSeoContent from './PointsBuydownSeoContent';
import CalculatorFAQ from '@/components/CalculatorFAQ';

import PointsBuyDownClient from './PointsBuyDownClient';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Mortgage Points Buy-Down Calculator 2026 - Break-Even',
    description: 'Free mortgage points calculator for 2026. Calculate if paying discount points upfront is worth it. See monthly savings and find your break-even point.',
    openGraph: {
        type: 'website',
        title: 'Mortgage Points Buy-Down Calculator 2026',
        description: 'Calculate if paying discount points upfront is worth it. Find your break-even point and total interest savings from buying down your mortgage rate. Free, no signup.',
        url: 'https://usfinnexus.com/calculators/points-buydown',
        images: [{ url: 'https://usfinnexus.com/images/home-hero-v2.png', width: 1200, height: 630, alt: 'Mortgage Points Buy-Down Calculator 2026 - USFinNexus' }],
    },
    alternates: { canonical: 'https://usfinnexus.com/calculators/points-buydown' },
    twitter: {
        card: 'summary_large_image',
        title: 'Mortgage Points Buy-Down Calculator 2026',
        description: 'Is paying points worth it? Find your break-even month and total interest savings. Free mortgage points calculator.',
        images: ['https://usfinnexus.com/icon-512.png'],
    },
};

const POINTS_FAQS = [
    {
        question: 'What is a mortgage discount point?',
        answer: 'A discount point is an optional upfront fee you pay the bank at closing to permanently lower your interest rate. One point costs exactly 1% of your total loan amount (e.g., 1 point on a $300,000 loan costs $3,000).',
    },
    {
        question: 'What is the Break-Even Point?',
        answer: 'The simple break-even divides the additional upfront cost by the monthly payment savings. It estimates when those savings recover the extra cost, without modeling the time value of money or differences in the remaining loan balance.',
    },
    {
        question: 'Should I buy points in a high interest rate environment?',
        answer: 'The current level of rates is not enough to decide. Compare written quotes, how long you expect to keep the loan, other uses for the upfront cash and a scenario where you cannot refinance. Future rates are not guaranteed.',
    },
];

export default function PointsBuyDownPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="Mortgage Points Buy-Down Calculator 2026"
                description="Calculate if paying discount points is worth it. Find your break-even point and total interest savings."
                url="https://usfinnexus.com/calculators/points-buydown"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/#calculators' }, { name: 'Points Buy-Down Calculator', item: '/calculators/points-buydown' }]} />
            <PointsBuyDownClient />
            <PointsBuydownSeoContent />
            <CalculatorFAQ faqs={POINTS_FAQS} title="Mortgage Points — Frequently Asked Questions" />
        <ContextualInternalLinks currentSlug="points-buydown" showBlogs showCalculators />
        <CalculatorBenchmarks slug="points-buydown" /></div>
    );
}
