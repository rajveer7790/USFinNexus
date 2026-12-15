import CalculatorGuide from '@/components/seo/CalculatorGuide';
import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import nextDynamic from 'next/dynamic';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import CalculatorFAQ from '@/components/CalculatorFAQ';
import SemrushIntentSection from '@/components/seo/SemrushIntentSection';

import InvestmentClient from './InvestmentClient';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Investment Calculator: Compound Growth After Inflation',
    description: 'Estimate compound growth with monthly deposits, compounding frequency, fees and inflation. See the real value of $500 a month at 4%, 6% and 8%.',
    alternates: { canonical: 'https://usfinnexus.com/calculators/investment' },
    openGraph: {
        type: 'website',
        title: 'Investment Calculator: Compound Growth After Inflation',
        description: 'See how your investments compound over time. Interactive charts with monthly contributions. Free calculator.',
        url: 'https://usfinnexus.com/calculators/investment',
        images: [{ url: 'https://usfinnexus.com/images/og/investment.webp', width: 1200, height: 630, alt: 'Investment Growth Calculator' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Investment Calculator: Compound Growth After Inflation',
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
            <section className="mx-auto my-5 max-w-4xl text-sm" aria-labelledby="compound-example">
                <h2 id="invest-12000" className="text-lg font-semibold">If you invest $12,000 today at 10% a year, how much will you have in 10 years?</h2>
                <p>About <strong>$31,125</strong> with annual compounding: $12,000 × 1.10<sup>10</sup> = $31,124.91. That assumes a steady 10% every year with no fees, taxes or withdrawals. Real stock returns vary from year to year, and a fund&apos;s expense ratio comes out of the return; enter the fee in the calculator above to see its effect.</p>
                <h2 id="index-fund-example" className="text-lg font-semibold">Using it as an index fund or investment portfolio calculator</h2>
                <p>Enter your current portfolio as the initial deposit, your monthly contribution, an assumed annual return and the fund&apos;s expense ratio. Example: investing $500 a month in an index fund for 30 years at an assumed 7% annual return compounded monthly grows to about <strong>$609,985</strong>, of which $180,000 is your own contributions. An assumed return is not a forecast; test a lower rate such as 4% or 5% to see a cautious case.</p>
                <h2 id="compound-example" className="text-lg font-semibold">Worked example: compounding without new deposits</h2>
                <p>At an assumed 6% nominal annual return compounded monthly, $10,000 grows to $18,193.97 in 10 years: $10,000 × (1 + 0.06 ÷ 12)<sup>120</sup>. This assumes no additional deposits, fees, taxes or withdrawals. The compounding frequency sets how the rate is applied; the deposit input is monthly regardless of that setting. The example is not a forecast.</p>
                <p>The general formula is <strong>A = P(1 + r/n)<sup>nt</sup></strong>, where P is the starting amount, r the annual rate, n the compounding periods per year and t the years.</p>
                <div className="overflow-x-auto"><table className="w-full text-sm"><caption className="text-left text-xs text-slate-500">$10,000 after 10 years, no new deposits</caption><thead><tr className="text-left"><th className="py-1 pr-3">Annual rate</th><th className="py-1 pr-3">Annual compounding</th><th className="py-1 pr-3">Monthly</th><th className="py-1">Daily</th></tr></thead><tbody>
                    <tr className="border-t"><td className="py-1 pr-3">4%</td><td className="py-1 pr-3">$14,802</td><td className="py-1 pr-3">$14,908</td><td className="py-1">$14,918</td></tr>
                    <tr className="border-t"><td className="py-1 pr-3">6%</td><td className="py-1 pr-3">$17,908</td><td className="py-1 pr-3">$18,194</td><td className="py-1">$18,220</td></tr>
                    <tr className="border-t"><td className="py-1 pr-3">8%</td><td className="py-1 pr-3">$21,589</td><td className="py-1 pr-3">$22,196</td><td className="py-1">$22,253</td></tr>
                </tbody></table></div>
                <p>Compounding frequency matters far less than the rate and the time invested. Compare your result with the SEC&apos;s <a className="underline" href="https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator">Investor.gov compound interest calculator</a>.</p>
            </section>

            <CalculatorGuide slug="investment" />
            <SemrushIntentSection slug="investment" />
            <CalculatorFAQ faqs={INVESTMENT_FAQS} title="Compound Interest — Frequently Asked Questions" />
        <ContextualInternalLinks currentSlug="investment" showBlogs showCalculators />
        <CalculatorBenchmarks slug="investment" /></div>
    );
}
