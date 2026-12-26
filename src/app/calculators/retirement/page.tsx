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
    title: 'Retirement Calculator 2027: Savings, Growth & Inflation',
    description: 'Project retirement savings in today’s dollars, test inflation and returns, and see 2027 401(k) contribution amounts by age and paycheck frequency.',
    alternates: { canonical: 'https://usfinnexus.com/calculators/retirement' },
    openGraph: {
        type: 'website',
        title: 'Retirement Calculator 2027: Savings, Growth & Inflation',
        description: 'How much do you need to retire? See if your savings are on track with free compound growth projections.',
        url: 'https://usfinnexus.com/calculators/retirement',
        images: [{ url: 'https://usfinnexus.com/icon-512.png', width: 512, height: 512, alt: 'Retirement Calculator — USFinNexus' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Retirement Calculator 2027: Savings, Growth & Inflation',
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
        answer: 'As a rough 4% starting-withdrawal illustration, multiply the annual amount you expect to draw from savings by 25. For example, $60,000 of spending minus $24,000 of other income leaves $36,000 to draw, or $900,000 before tax and other adjustments. This is not a guarantee.',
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
                name="Free Retirement Calculator"
                description="Calculate how much you need to retire and see if your savings are on track with projected nest egg growth."
                url="https://usfinnexus.com/calculators/retirement"
                dateModified="2026-12-26"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/#tools' }, { name: 'Retirement Planner', item: '/calculators/retirement' }]} />
            <RetirementClient />
            <section className="prose prose-slate mx-auto my-8 max-w-4xl px-4">
                <h2>Compare projected savings with the income you need</h2>
                <p>Start with your expected retirement spending, then subtract income you expect from Social Security or a pension using the same dollar basis. On a $60,000 annual budget with $24,000 of other income, the portfolio needs to supply roughly $36,000 a year before individual tax adjustments. Compare that figure with your results, and rerun the projection with lower returns. See the <a href="https://www.investor.gov/financial-tools-calculators/financial-tools/ballpark-etimate">Investor.gov retirement savings worksheet</a>.</p>
            </section>
            <RetirementSeoContent />
            <CalculatorFAQ faqs={RETIREMENT_FAQS} title="Retirement Planning — Frequently Asked Questions" />
        <ContextualInternalLinks currentSlug="retirement" showBlogs showCalculators />
        <CalculatorBenchmarks slug="retirement" /></div>
    );
}
