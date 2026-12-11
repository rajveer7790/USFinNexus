import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import nextDynamic from 'next/dynamic';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import OptionsProfitSeoContent from './OptionsProfitSeoContent';

import OptionsProfitClient from './OptionsProfitClient';
import CalculatorFAQ from '@/components/CalculatorFAQ';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Options Profit Calculator: Call, Put & Breakeven Payoff',
    description: 'Calculate option profit and loss at expiration for long and short calls and puts: breakeven price, max profit, max loss and a payoff chart. Free, no login.',
    alternates: { canonical: 'https://usfinnexus.com/calculators/options-profit' },
    openGraph: {
        type: 'website',
        title: 'Options Profit Calculator: Call, Put & Breakeven Payoff',
        description: 'Visualize max profit, max loss, and break-even for calls and puts before you trade. Free options calculator.',
        url: 'https://usfinnexus.com/calculators/options-profit',
        images: [{ url: 'https://usfinnexus.com/icon-512.png', width: 512, height: 512, alt: 'Options Profit Calculator — USFinNexus' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Options Profit Calculator: Call, Put & Breakeven Payoff',
        description: 'Know your max profit, max loss, and break-even before you trade. Free options P&L visualizer.',
        images: ['https://usfinnexus.com/icon-512.png'],
    },
};

const OPTIONS_FAQS = [
    {
        question: 'What happens if my option expires out of the money?',
        answer: 'If you bought an option (Long Call or Long Put) and it expires out of the money, it becomes worthless. You lose 100% of the premium you paid. If you sold the option, you keep 100% of the premium as profit.',
    },
    {
        question: 'Why is selling a naked call so risky?',
        answer: 'When you sell a naked call (a short call without owning the underlying stock), you are obligated to sell the stock at the strike price if assigned. Since a stock\'s price can theoretically rise infinitely, your potential maximum loss is also theoretically infinite.',
    },
    {
        question: 'What does 1 contract mean?',
        answer: 'In standard equity options trading, 1 contract represents 100 shares of the underlying stock. So if the premium is listed as $2.50, buying 1 contract will actually cost you $250 ($2.50 x 100).',
    }
];

export default function OptionsProfitPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <WebApplicationSchema
                name="Options Profit/Loss Visualizer"
                description="Visualize your options trades. Calculate max profit, max loss, and break-even points."
                url="https://usfinnexus.com/calculators/options-profit"
                dateModified="2026-12-10"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/#calculators' }, { name: 'Options Profit Calculator', item: '/calculators/options-profit' }]} />
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-navy-900 mt-4">Options Profit Calculator: Call, Put &amp; Breakeven Payoff</h1>
            <p className="text-xs text-gray-500 mt-1 mb-4">Last updated: December 10, 2026</p>
            <OptionsProfitClient />
            <OptionsProfitSeoContent />
            <CalculatorFAQ faqs={OPTIONS_FAQS} title="Options Trading — Frequently Asked Questions" />
        <ContextualInternalLinks currentSlug="options-profit" showBlogs showCalculators />
        <CalculatorBenchmarks slug="options-profit" /></div>
    );
}
