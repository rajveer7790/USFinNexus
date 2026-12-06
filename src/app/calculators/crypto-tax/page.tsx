import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import nextDynamic from 'next/dynamic';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import CryptoTaxSeoContent from './CryptoTaxSeoContent';

import CryptoTaxClient from './CryptoTaxClient';
import CalculatorFAQ from '@/components/CalculatorFAQ';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: '2026 Crypto Tax Calculator: Bitcoin & Capital Gains',
    description: 'Estimate your 2026 cryptocurrency capital gains taxes. Calculate short-term vs long-term gains for Bitcoin, Ethereum, and altcoins under IRS rules. Free crypto tax estimator.',
    alternates: { canonical: 'https://usfinnexus.com/calculators/crypto-tax' },
    openGraph: {
        type: 'website',
        title: 'Crypto Tax Calculator 2026 — Bitcoin & Crypto Capital Gains',
        description: 'Estimate your 2026 crypto capital gains taxes. Short-term vs long-term rates under current IRS rules.',
        url: 'https://usfinnexus.com/calculators/crypto-tax',
        images: [{ url: 'https://usfinnexus.com/icon-512.png', width: 512, height: 512, alt: 'Crypto Tax Calculator 2026 — USFinNexus' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Crypto Tax Calculator 2026 | Bitcoin Capital Gains',
        description: 'How much tax do you owe on your crypto gains? Short vs long-term capital gains estimated instantly.',
        images: ['https://usfinnexus.com/icon-512.png'],
    },
};

const CRYPTO_FAQS = [
    {
        question: 'Do I have to pay taxes if I trade one crypto for another?',
        answer: 'An exchange of one digital asset for a materially different digital asset generally triggers a reportable disposition. For a capital asset, compare the U.S. dollar value received at the time of the exchange with the adjusted basis to determine a gain or loss; tax is not automatic on every exchange.',
    },
    {
        question: 'What if I just buy and hold crypto?',
        answer: 'Buying a digital asset with U.S. dollars and holding it generally does not create a taxable disposition. Receiving digital assets as compensation or rewards can raise separate tax questions.',
    },
    {
        question: 'Is it better to hold crypto for over a year?',
        answer: 'A capital asset held for more than one year generally produces a long-term gain or loss. How much federal tax is due depends on filing status, taxable income and the nature of the asset; the ordinary long-term rates are generally 0%, 15% or 20%.',
    },
    {
        question: 'How do crypto losses work?',
        answer: 'Capital losses can offset capital gains. If total losses exceed total gains, the federal annual deduction is generally the smaller of the net loss or $3,000 ($1,500 if married filing separately). Unused losses may carry forward under IRS rules. This tool does not calculate that deduction.',
    }
];

export default function CryptoTaxPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <WebApplicationSchema
                name="Crypto Capital Gains Tax Estimator"
                description="Estimate your cryptocurrency taxes instantly. Free US federal capital gains tax calculator."
                url="https://usfinnexus.com/calculators/crypto-tax"
                dateModified="2026-12-06"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/#calculators' }, { name: 'Crypto Tax Estimator', item: '/calculators/crypto-tax' }]} />
            <h1 className="sr-only">Crypto Tax Calculator</h1>
            <p className="text-xs text-gray-500 mt-1 mb-4">Last updated: December 6, 2026</p>
            <CryptoTaxClient />
            <CryptoTaxSeoContent />
            <CalculatorFAQ faqs={CRYPTO_FAQS} title="Cryptocurrency Taxes — Frequently Asked Questions" />
        <ContextualInternalLinks currentSlug="crypto-tax" showBlogs showCalculators />
        <CalculatorBenchmarks slug="crypto-tax" /></div>
    );
}
