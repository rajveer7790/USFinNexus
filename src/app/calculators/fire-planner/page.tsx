import CalculatorGuide from '@/components/seo/CalculatorGuide';
import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import nextDynamic from 'next/dynamic';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import FirePlannerSeoContent from './FirePlannerSeoContent';

import FirePlannerClient from './FirePlannerClient';
import CalculatorFAQ from '@/components/CalculatorFAQ';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'FIRE Calculator by Age: Lean, Fat & Coast FIRE Numbers',
    description: 'Calculate your FIRE number at 25x spending, plus Lean, Fat and Coast FIRE targets, years to financial independence and savings rate scenarios.',
    alternates: { canonical: 'https://usfinnexus.com/calculators/fire-planner' },
    openGraph: {
        type: 'website',
        title: 'FIRE Calculator by Age: Lean, Fat & Coast FIRE Numbers',
        description: 'Calculate your FIRE number and how many years to early retirement. Free financial independence planner.',
        url: 'https://usfinnexus.com/calculators/fire-planner',
        images: [{ url: 'https://usfinnexus.com/images/og/fire-planner.webp', width: 1200, height: 630, alt: 'FIRE Number Calculator by Age' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'FIRE Calculator by Age: Lean, Fat & Coast FIRE Numbers',
        description: 'What is your FIRE number? Calculate how many years to financial independence and early retirement.',
        images: ['https://usfinnexus.com/images/og/fire-planner.webp'],
    },
};

const FIRE_FAQS = [
    {
        question: 'What is the 4% Rule?',
        answer: 'The 4% rule is a historical planning reference: withdraw 4% of the starting portfolio in year one, then adjust the dollar amount for inflation. It does not guarantee 30 years of income. Returns, their timing, expenses and retirement length matter.',
    },
    {
        question: 'Is the 4% rule still safe in 2026?',
        answer: 'Many financial advisors still use the 4% rule as a baseline, but some argue for a more conservative 3.5% or 3.3% withdrawal rate if you are retiring very early (e.g., in your 30s or 40s), because your money needs to last 40-50 years instead of 30. Our calculator lets you adjust the safe withdrawal rate to test different scenarios.',
    },
    {
        question: 'What does "Real Investment Return" mean?',
        answer: 'Convert nominal return to real return with (1 + nominal return) / (1 + inflation) − 1. A hypothetical 10% nominal return and 3% inflation produce about 6.80% real return. Check whether the calculator expects nominal or real inputs so you do not adjust twice.',
    },
    {
        question: 'How do I speed up my FIRE timeline?',
        answer: 'There are only two ways: increase your income or decrease your expenses. Decreasing expenses is actually twice as powerful because it not only increases your savings rate (allowing you to invest more), but it also lowers your target FIRE number (because you need less money to live on).',
    }
];

export default function FirePlannerPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <WebApplicationSchema
                name="FIRE Timeline Planner Calculator"
                description="Calculate your FIRE number and early retirement timeline. Free advanced financial independence calculator."
                url="https://usfinnexus.com/calculators/fire-planner"
                dateModified="2026-12-10"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/#calculators' }, { name: 'FIRE Planner', item: '/calculators/fire-planner' }]} />
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-navy-900 mt-4">FIRE Calculator: Lean, Fat &amp; Coast FIRE Numbers by Age</h1>
            <p className="text-xs text-gray-500 mt-1 mb-4">Last updated: December 10, 2026</p>
            <FirePlannerClient />
            <FirePlannerSeoContent />
            <CalculatorFAQ faqs={FIRE_FAQS} title="FIRE Movement — Frequently Asked Questions" />
        <ContextualInternalLinks currentSlug="fire-planner" showBlogs showCalculators />
        <CalculatorGuide slug="fire-planner" />
            <CalculatorBenchmarks slug="fire-planner" /></div>
    );
}
