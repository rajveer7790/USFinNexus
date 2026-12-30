import CalculatorGuide from '@/components/seo/CalculatorGuide';
import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import nextDynamic from 'next/dynamic';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import AmortizationSeoContent from './AmortizationSeoContent';

import MortgageCalculator from '../mortgage-calculator/MortgageCalculatorClient';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import SemrushIntentSection from '@/components/seo/SemrushIntentSection';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Mortgage Amortization Calculator & Payment Schedule',
    description: 'Build a monthly mortgage amortization schedule with principal, interest and remaining balance. Test extra principal payments and download your payoff schedule.',
    alternates: { canonical: '/calculators/amortization' },
    openGraph: {
        type: 'website',
        title: 'Mortgage Amortization Calculator & Payment Schedule',
        description: 'Build a monthly mortgage amortization schedule with principal, interest and remaining balance. Test extra principal payments and download your payoff schedule.',
        url: 'https://usfinnexus.com/calculators/amortization',
        images: [{ url: 'https://usfinnexus.com/images/og/amortization.webp', width: 1200, height: 630, alt: 'Loan Amortization Calculator' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Mortgage Amortization Calculator & Payment Schedule',
        description: 'Build a monthly mortgage amortization schedule with principal, interest and remaining balance. Test extra principal payments and download your payoff schedule.',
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
                dateModified="2026-12-30"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/calculators' }, { name: 'Mortgage Amortization Calculator', item: '/calculators/amortization' }]} />
            <MortgageCalculator initialTab="amortization" heading="Mortgage Amortization Calculator" intro="Calculate a mortgage payment and view the complete principal, interest and remaining-balance schedule." />
            <section className="prose prose-slate mx-auto my-8 max-w-3xl">
                <h2>How to build a schedule for an existing mortgage</h2>
                <p>For this calculation, put your current principal balance in Home Price and set Down Payment to $0. Then enter the note rate and the number of years left. Read the principal-and-interest schedule, not the total housing payment. For a $240,000 balance at 6% with 20 years left, the model gives about <strong>$1,719 a month</strong> in principal and interest. Entering a new 30-year term instead shows about $1,439 but models a different loan and more lifetime interest. Use the schedule to track the balance, not as a payoff quote from your servicer.</p>
                <h2>What does a 0% amortization schedule look like?</h2>
                <p>A hypothetical $300,000 principal balance over 30 years at 0% has 360 installments of about $833.33 in principal and no interest. The calculator now accepts 0% for this example. Any property taxes, insurance or HOA amounts you enter are separate from the loan schedule. See the <a href="https://www.consumerfinance.gov/ask-cfpb/how-does-paying-down-a-mortgage-work-en-1943/">CFPB explanation of principal and interest</a>.</p>
            </section>
            <CalculatorGuide slug="amortization" />
            <SemrushIntentSection slug="amortization" />
            <AmortizationSeoContent />
        <ContextualInternalLinks currentSlug="amortization" showBlogs showCalculators />
        <CalculatorBenchmarks slug="amortization" /></div>
    );
}
