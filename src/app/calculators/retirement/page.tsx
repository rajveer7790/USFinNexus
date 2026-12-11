import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import nextDynamic from 'next/dynamic';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import RetirementSeoContent from './RetirementSeoContent';
import CalculatorFAQ from '@/components/CalculatorFAQ';

import RetirementClient from './RetirementClient';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Retirement Calculator 2027: $25,500 401(k) Limit & Catch-Up',
    description: 'Project retirement savings with 2027 IRS limits: $25,500 401(k), $34,000 at age 50+, $37,250 at ages 60-63 and $7,500 IRA. Inflation-adjusted.',
    alternates: { canonical: 'https://usfinnexus.com/calculators/retirement' },
    openGraph: {
        type: 'website',
        title: 'Retirement Calculator 2027: $25,500 401(k) Limit & Catch-Up',
        description: 'How much do you need to retire? See if your savings are on track with free compound growth projections.',
        url: 'https://usfinnexus.com/calculators/retirement',
        images: [{ url: 'https://usfinnexus.com/icon-512.png', width: 512, height: 512, alt: 'Retirement Calculator 2026 — USFinNexus' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Retirement Calculator 2027: $25,500 401(k) Limit & Catch-Up',
        description: 'Are your retirement savings on track? See how much you need and when you can retire.',
        images: ['https://usfinnexus.com/icon-512.png'],
    },
};

const RETIREMENT_FAQS = [
    {
        question: 'What is the 4% Rule?',
        answer: 'The 4% rule is a historical planning reference: withdraw 4% of the starting portfolio in year one, then adjust the dollar amount for inflation. It does not guarantee 30 years of income. Returns, their timing, expenses and retirement length matter.',
    },
    {
        question: 'How do I calculate my FIRE number?',
        answer: 'To find your FIRE (Financial Independence, Retire Early) number, simply take your desired annual retirement income and multiply it by 25. For example, if you need $80,000 a year to live comfortably, your target nest egg is $2,000,000.',
    },
    {
        question: 'Why should I use an inflation-adjusted return rate?',
        answer: 'Convert nominal return to real return with (1 + nominal return) / (1 + inflation) − 1. A hypothetical 10% nominal return and 3% inflation produce about 6.80% real return. Check whether the calculator expects nominal or real inputs so you do not adjust twice.',
    },
];

export default function RetirementPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="Free Retirement Calculator 2026"
                description="Calculate how much you need to retire and see if your savings are on track with projected nest egg growth."
                url="https://usfinnexus.com/calculators/retirement"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/#tools' }, { name: 'Retirement Planner', item: '/calculators/retirement' }]} />
            <RetirementClient />
            <RetirementSeoContent />
            <CalculatorFAQ faqs={RETIREMENT_FAQS} title="Retirement Planning — Frequently Asked Questions" />
        <ContextualInternalLinks currentSlug="retirement" showBlogs showCalculators />
        <CalculatorBenchmarks slug="retirement" /></div>
    );
}
