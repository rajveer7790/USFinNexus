import CalculatorGuide from '@/components/seo/CalculatorGuide';
import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import nextDynamic from 'next/dynamic';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import AmortizationSeoContent from './AmortizationSeoContent';

import MortgageCalculator from '../mortgage/MortgageCalculatorClient';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import SemrushIntentSection from '@/components/seo/SemrushIntentSection';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Loan Amortization Calculator: Mortgage Payment Schedule',
    description: 'Loan amortization calculator with a month-by-month schedule: see principal, interest, balance and total interest, with a worked mortgage example.',
    alternates: { canonical: '/calculators/amortization' },
    openGraph: {
        type: 'website',
        title: 'Loan Amortization Calculator: Mortgage Payment Schedule',
        description: 'View a month-by-month mortgage amortization schedule and model extra principal payments.',
        url: 'https://usfinnexus.com/calculators/amortization',
        images: [{ url: 'https://usfinnexus.com/images/og/amortization.webp', width: 1200, height: 630, alt: 'Loan Amortization Calculator' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Loan Amortization Calculator: Mortgage Payment Schedule',
        description: 'View principal, interest and remaining balance month by month.',
        images: ['https://usfinnexus.com/images/og/amortization.webp'],
    },
};

export default function AmortizationPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="Mortgage Amortization Calculator"
                description="Generate a month-by-month mortgage amortization schedule showing principal, interest, remaining balance and extra-payment impacts."
                url="https://usfinnexus.com/calculators/amortization"
                dateModified="2026-12-01"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/calculators' }, { name: 'Mortgage Amortization Calculator', item: '/calculators/amortization' }]} />
            <MortgageCalculator initialTab="amortization" heading="Mortgage Amortization Calculator" intro="Calculate a mortgage payment and view the complete principal, interest and remaining-balance schedule." />
            <CalculatorGuide slug="amortization" />
            <SemrushIntentSection slug="amortization" />
            <AmortizationSeoContent />
        <ContextualInternalLinks currentSlug="amortization" showBlogs showCalculators />
        <CalculatorBenchmarks slug="amortization" /></div>
    );
}
