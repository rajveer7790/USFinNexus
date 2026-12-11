import LoanLimitCheck from "@/app/calculators/mortgage/LoanLimitCheck";
import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import FhaSeoContent from './FhaSeoContent';

import GovLoanClient from '../fha-va-usda/GovLoanClient';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'FHA Loan Calculator 2027: MIP, Payment & $556,010 Limit',
    description: 'Estimate an FHA payment with 1.75% upfront MIP and annual MIP. Check 2027 HUD limits ($556,010 floor, $1,283,100 ceiling) and 3.5% vs 10% down.',

    openGraph: {
        type: 'website',
        title: 'FHA Loan Calculator 2027: MIP, Payment & $556,010 Limit',
        description: 'Estimate upfront and annual FHA mortgage insurance with payment, tax and insurance breakdowns.',
        url: 'https://usfinnexus.com/calculators/fha',
        images: [{ url: 'https://usfinnexus.com/images/home-hero-v2.png', width: 1200, height: 630, alt: 'FHA Loan Calculator with Mortgage Insurance - USFinNexus' }],
    },
    alternates: { canonical: 'https://usfinnexus.com/calculators/fha' },
    twitter: {
        card: 'summary_large_image',
        title: 'FHA Loan Calculator 2027: MIP, Payment & $556,010 Limit',
        description: 'Estimated FHA payment with upfront and annual MIP. 3.5% down options. Free FHA mortgage calculator.',
        images: ['https://usfinnexus.com/icon-512.png'],
    },
};

export default function FhaLoanPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="FHA Loan Calculator with Mortgage Insurance"
                description="Calculate your estimated FHA loan monthly payment including upfront and annual MIP fees."
                url="https://usfinnexus.com/calculators/fha"
                dateModified="2026-12-10"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/#calculators' }, { name: 'FHA Loan Calculator', item: '/calculators/fha' }]} />
                            <GovLoanClient initialTab="fha" heading="FHA Loan Calculator with Mortgage Insurance" />
            <LoanLimitCheck fha />
            <FhaSeoContent />
        <ContextualInternalLinks currentSlug="fha" showBlogs showCalculators />
        <CalculatorBenchmarks slug="fha" /></div>
    );
}
