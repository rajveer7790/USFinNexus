import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import nextDynamic from 'next/dynamic';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import SemrushIntentSection from '@/components/seo/SemrushIntentSection';
import InterestOnlySeoContent from './InterestOnlySeoContent';
import CalculatorFAQ from '@/components/CalculatorFAQ';

import InterestOnlyClient from './InterestOnlyClient';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Interest-Only Mortgage Calculator: Payment & Payment Jump',
    description: 'Estimate the interest-only payment, remaining balance and later fully amortizing payment. Compare the payment change using your loan amount, rate and term.',
    openGraph: {
        type: 'website',
        title: 'Interest-Only Mortgage Calculator: Payment & Payment Jump',
        description: 'Estimate the interest-only payment, remaining balance and later fully amortizing payment. Compare the payment change using your loan amount, rate and term.',
        url: 'https://usfinnexus.com/calculators/interest-only',
        images: [{ url: 'https://usfinnexus.com/images/home-hero-v2.png', width: 1200, height: 630, alt: 'Interest-Only Mortgage Calculator 2026 - USFinNexus' }],
    },
    alternates: { canonical: 'https://usfinnexus.com/calculators/interest-only' },
    twitter: {
        card: 'summary_large_image',
        title: 'Interest-Only Mortgage Calculator: Payment & Payment Jump',
        description: 'Estimate the interest-only payment, remaining balance and later fully amortizing payment. Compare the payment change using your loan amount, rate and term.',
        images: ['https://usfinnexus.com/images/home-hero-v2.png'],
    },
};

const INTEREST_ONLY_FAQS = [
    {
        question: 'Why does my principal balance never go down on an IO loan?',
        answer: 'A scheduled interest-only payment covers interest rather than principal, so the balance does not fall from that payment alone. Some agreements let borrowers make voluntary principal payments. Check the note and servicing instructions to confirm how extra amounts are applied.',
    },
    {
        question: 'What is payment shock?',
        answer: 'The payment can rise when the interest-only period ends because the remaining balance must be repaid over fewer months. The amount depends on the balance, remaining term, rate and whether the contract uses amortizing payments or a balloon. Model the later payment before taking the loan.',
    },
    {
        question: 'Are interest-only loans a good idea?',
        answer: 'It depends on the loan terms and your ability to handle the later payment. Compare the fully amortizing payment, rate-change terms, fees and any balloon obligation. Do not rely on future income, home appreciation, a sale or refinancing as the only repayment plan.',
    },
    {
        question: 'Does an interest-only payment build home equity?',
        answer: 'An interest-only payment does not reduce the mortgage principal. Equity may still change if you make extra principal payments or the home value changes, but future appreciation is uncertain and selling or refinancing can involve costs.',
    },
    {
        question: 'What happens when the interest-only period ends?',
        answer: 'Depending on the contract, payments may switch to principal and interest over the remaining term, the rate may adjust, or a balloon payment may become due. Review the note and ask the lender for the balance and payment schedule at the transition date.',
    },
];

export default function InterestOnlyPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="Interest-Only Mortgage Calculator"
                description="Calculate interest-only mortgage payments and see the payment jump when the loan fully amortizes."
                url="https://usfinnexus.com/calculators/interest-only"
                dateModified="2026-12-30"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/#calculators' }, { name: 'Interest-Only Calculator', item: '/calculators/interest-only' }]} />
            <InterestOnlyClient />
            <SemrushIntentSection slug="interest-only" />
            <InterestOnlySeoContent />
            <CalculatorFAQ faqs={INTEREST_ONLY_FAQS} title="Interest-Only Mortgages — Frequently Asked Questions" />
        <ContextualInternalLinks currentSlug="interest-only" showBlogs showCalculators />
        <CalculatorBenchmarks slug="interest-only" /></div>
    );
}
