import LoanLimitCheck from "@/app/calculators/mortgage-calculator/LoanLimitCheck";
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
    title: 'FHA Mortgage Calculator 2027: Payment, Taxes & MIP',
    description: 'Estimate an FHA mortgage payment with principal, interest, upfront and annual MIP, property taxes and insurance. Compare down payments and check your 2027 county loan limit.',

    openGraph: {
        type: 'website',
        title: 'FHA Mortgage Calculator 2027: Payment, Taxes & MIP',
        description: 'Estimate an FHA mortgage payment with principal, interest, upfront and annual MIP, property taxes and insurance. Compare down payments and check your 2027 county loan limit.',
        url: 'https://usfinnexus.com/calculators/fha',
        images: [{ url: 'https://usfinnexus.com/images/home-hero-v2.png', width: 1200, height: 630, alt: 'FHA Loan Calculator with Mortgage Insurance - USFinNexus' }],
    },
    alternates: { canonical: 'https://usfinnexus.com/calculators/fha' },
    twitter: {
        card: 'summary_large_image',
        title: 'FHA Mortgage Calculator 2027: Payment, Taxes & MIP',
        description: 'Estimate an FHA mortgage payment with principal, interest, upfront and annual MIP, property taxes and insurance. Compare down payments and check your 2027 county loan limit.',
        images: ['https://usfinnexus.com/images/home-hero-v2.png'],
    },
};

export default function FhaLoanPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="FHA Mortgage Calculator"
                description="Estimate an FHA mortgage payment with principal, interest, upfront and annual MIP, property taxes and insurance. Compare down payments and check your 2027 county loan limit."
                url="https://usfinnexus.com/calculators/fha"
                dateModified="2026-12-30"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/#calculators' }, { name: 'FHA Loan Calculator', item: '/calculators/fha' }]} />
                            <GovLoanClient initialTab="fha" heading="FHA Mortgage Calculator with MIP" />
            <LoanLimitCheck fha />
            <p className="mx-auto my-6 max-w-4xl px-4 text-sm leading-6 text-slate-600">Estimate FHA principal and interest, upfront and annual mortgage insurance, taxes and homeowners insurance together. Add HOA dues separately. Results are planning estimates, and county loan limits and lender underwriting determine the amount and terms available to you.</p>
            <FhaSeoContent />
        <ContextualInternalLinks currentSlug="fha" showBlogs showCalculators />
        <CalculatorBenchmarks slug="fha" /></div>
    );
}
