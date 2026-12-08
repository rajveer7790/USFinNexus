import LoanLimitCheck from "@/app/calculators/mortgage/LoanLimitCheck";
import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import Link from 'next/link';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import MortgageSeoContentV2 from './MortgageSeoContentV2';

import MortgageCalculatorClient from './MortgageCalculatorClient';
import CalculatorFAQ from '@/components/CalculatorFAQ';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import SemrushIntentSection from '@/components/seo/SemrushIntentSection';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Mortgage Calculator with Taxes, Insurance and PMI',
    description: 'Estimate your monthly mortgage payment with principal, interest, property taxes, homeowners insurance, PMI and HOA fees. View amortization and extra-payment scenarios.',
    alternates: { canonical: '/calculators/mortgage' },
    openGraph: {
        type: 'website',
        title: 'Mortgage Calculator with Taxes, Insurance and PMI',
        description: 'Estimate monthly mortgage payments including principal, interest, taxes, insurance, PMI and HOA fees.',
        url: 'https://usfinnexus.com/calculators/mortgage',
        images: [{ url: 'https://usfinnexus.com/icon-512.png', width: 512, height: 512, alt: 'USFinNexus Mortgage Calculator' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Mortgage Calculator with Taxes, Insurance and PMI',
        description: 'Estimate monthly mortgage payments and view an amortization schedule.',
        images: ['https://usfinnexus.com/icon-512.png'],
    },
};

const MORTGAGE_FAQS = [
    {
        question: 'What is PITI in a mortgage payment?',
        answer: 'PITI stands for principal, interest, taxes and insurance. Depending on the loan and property, your housing budget may also include PMI or other mortgage insurance, HOA dues, maintenance and utilities.',
    },
    {
        question: 'How is a fixed-rate mortgage payment calculated?',
        answer: 'The principal-and-interest payment is calculated from the loan amount, monthly interest rate and number of monthly payments using the standard amortization formula. Property taxes, insurance, PMI and HOA costs are added separately when applicable.',
    },
    {
        question: 'Does a Qualified Mortgage have a universal 43% DTI limit?',
        answer: 'No. The CFPB replaced the former fixed 43% DTI limit in the General Qualified Mortgage definition with price-based thresholds. Lenders and specific loan programs may still use DTI guidelines, so planning percentages are not guaranteed approval thresholds.',
    },
    {
        question: 'When can conventional PMI be cancelled?',
        answer: 'For covered conventional loans under the Homeowners Protection Act, a borrower can generally request PMI cancellation when the principal balance is scheduled to reach 80% of the original value, subject to statutory conditions. Automatic termination generally occurs at 78% when required conditions are met. FHA mortgage insurance follows different rules.',
    },
    {
        question: 'What are the 2026 and 2027 conforming loan limits?',
        answer: 'For one-unit properties, the FHFA baseline is $832,750 in 2026 and $855,400 in 2027. The standard high-cost ceilings are $1,249,125 and $1,283,100, respectively. Check the applicable county limit and any special-area rules.',
    },
    {
        question: 'What are the 2026 and 2027 FHA one-unit loan limits?',
        answer: 'The one-unit floor and standard high-cost ceiling are $541,287 and $1,249,125 in 2026, and $556,010 and $1,283,100 for FHA case numbers assigned on or after January 1, 2027. Check the county and unit count, including any special-area rules.',
    },
];

export default function MortgagePage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <WebApplicationSchema
                name="Mortgage Calculator"
                description="Estimate your monthly mortgage payment with principal, interest, taxes, insurance, PMI and HOA fees."
                url="https://usfinnexus.com/calculators/mortgage"
                dateModified="2026-12-06"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/calculators' }, { name: 'Mortgage Calculator', item: '/calculators/mortgage' }]} />
            <p className="text-xs text-gray-500 mt-1 mb-4">Loan-limit guidance checked December 5, 2026</p>
            <MortgageCalculatorClient heading="Mortgage Calculator with Taxes, Insurance and PMI" />
            <p className="mx-auto my-4 max-w-4xl text-sm">This calculator estimates payments. It does not determine loan eligibility. See the <Link className="underline" href="/blog/2027-conforming-loan-limits">2027 conforming loan limits</Link> and <Link className="underline" href="/blog/fha-loan-limits-2027">2027 FHA loan limits</Link>, then confirm the applicable limit with your lender.</p>
            <SemrushIntentSection slug="mortgage" />
            <LoanLimitCheck />
            <MortgageSeoContentV2 />
            <section className="mx-auto my-10 max-w-4xl rounded-2xl border border-blue-100 bg-blue-50 p-6">
                <h2 className="text-xl font-bold text-slate-950">Plan beyond the first payment</h2>
                <p className="mt-2 text-slate-700">The starting payment estimate includes PMI when applicable. The loan amortization schedule tracks principal, interest and balance, not future PMI, property taxes or insurance. For a covered conventional loan, check your PMI disclosure and ask your servicer about the 80% request threshold and scheduled 78% automatic termination. Eligibility and current payments matter; the <a className="underline" href="https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/">CFPB guide to PMI removal</a> explains the conditions.</p>
                <p className="mt-2 text-slate-700">If taxes or insurance changed after an escrow analysis, use the <Link className="font-semibold text-blue-700 underline" href="/calculators/escrow-shortage">escrow shortage calculator</Link>. Comparing a current market-rate example? Read the <Link className="font-semibold text-blue-700 underline" href="/blog/mortgage-payment-at-676-september-2026">6.76% mortgage payment guide</Link>.</p>
            </section>
            <CalculatorFAQ faqs={MORTGAGE_FAQS} title="Mortgage Calculator FAQs" />
        <ContextualInternalLinks currentSlug="mortgage" showBlogs showCalculators />
        <CalculatorBenchmarks slug="mortgage" /></div>
    );
}
