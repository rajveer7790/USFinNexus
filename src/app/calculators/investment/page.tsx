import CalculatorGuide from '@/components/seo/CalculatorGuide';
import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import nextDynamic from 'next/dynamic';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import InvestmentSeoContent from './InvestmentSeoContent';
import CalculatorFAQ from '@/components/CalculatorFAQ';
import SemrushIntentSection from '@/components/seo/SemrushIntentSection';

import InvestmentClient from './InvestmentClient';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Investment Calculator: Compound Growth & Portfolio Value',
    description: 'Estimate how an investment portfolio grows with monthly deposits and compound returns. See $500 a month at 4%, 6% and 8% over 10 to 30 years.',
    alternates: { canonical: 'https://usfinnexus.com/calculators/investment' },
    openGraph: {
        type: 'website',
        title: 'Investment Calculator: Compound Growth & Portfolio Value',
        description: 'See how your investments compound over time. Interactive charts with monthly contributions. Free calculator.',
        url: 'https://usfinnexus.com/calculators/investment',
        images: [{ url: 'https://usfinnexus.com/images/og/investment.webp', width: 1200, height: 630, alt: 'Investment Growth Calculator' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Investment Calculator: Compound Growth & Portfolio Value',
        description: 'Watch your investments grow with the power of compounding. Free investment growth calculator.',
        images: ['https://usfinnexus.com/images/og/investment.webp'],
    },
};

const INVESTMENT_FAQS = [
    {
        question: 'What is compound interest?',
        answer: 'Compound interest is the interest on your interest. Unlike simple interest (which only pays on your original deposit), compound interest pays you returns on both your initial principal AND the accumulated interest from previous years. This causes your wealth to grow exponentially over time.',
    },
    {
        question: 'What is a realistic interest rate to use?',
        answer: 'There is no universally realistic rate. Use several scenarios based on the investment type, fees, taxes, inflation and time horizon. Historical market returns and today’s savings yields are not guaranteed future returns.',
    },
    {
        question: 'Is it better to invest a lump sum or monthly?',
        answer: 'A lump sum has more time exposed to market returns, while phased investing can reduce timing anxiety and fit cash flow. The appropriate choice depends on liquidity needs, risk tolerance, taxes and whether the money is already available.',
    },
];

export default function InvestmentPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="Compound Interest & Investment Calculator 2026"
                description="Visualize how your investments grow with compound interest over any time period."
                url="https://usfinnexus.com/calculators/investment"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/#tools' }, { name: 'Compound Interest', item: '/calculators/investment' }]} />
            <InvestmentClient />

            <CalculatorGuide slug="investment" />
            <SemrushIntentSection slug="investment" />
            <CalculatorFAQ faqs={INVESTMENT_FAQS} title="Compound Interest — Frequently Asked Questions" />
        <ContextualInternalLinks currentSlug="investment" showBlogs showCalculators />
        <CalculatorBenchmarks slug="investment" /></div>
    );
}
