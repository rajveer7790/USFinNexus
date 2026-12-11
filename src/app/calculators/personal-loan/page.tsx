import CalculatorGuide from '@/components/seo/CalculatorGuide';
import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import PersonalLoanSeoContent from './PersonalLoanSeoContent';
import CalculatorFAQ from '@/components/CalculatorFAQ';
import SemrushIntentSection from '@/components/seo/SemrushIntentSection';

import PersonalLoanClient from './PersonalLoanClient';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Personal Loan Calculator with Origination Fee & True APR',
    description: 'Calculate a personal loan payment, origination fee, net cash received and estimated APR, with total interest and a full payoff schedule. Free, no login.',
    openGraph: {
        type: 'website',
        title: 'Personal Loan Calculator with Origination Fee & True APR',
        description: 'Calculate your monthly personal loan payment, total interest cost, and full payoff schedule. Works for debt consolidation and general loans. Free, no signup.',
        url: 'https://usfinnexus.com/calculators/personal-loan',
        images: [{ url: 'https://usfinnexus.com/images/og/personal-loan.webp', width: 1200, height: 630, alt: 'Personal Loan Calculator' }],
    },
    alternates: { canonical: 'https://usfinnexus.com/calculators/personal-loan' },
    twitter: {
        card: 'summary_large_image',
        title: 'Personal Loan Calculator with Origination Fee & True APR',
        description: 'Calculate personal loan monthly payments, total interest, and compare APRs. Free personal loan estimator.',
        images: ['https://usfinnexus.com/images/og/personal-loan.webp'],
    },
};

const PERSONAL_LOAN_FAQS = [
    {
        question: 'Are personal loan rates fixed or variable?',
        answer: 'Most personal loans have fixed interest rates. This means your monthly payment will remain exactly the same for the entire life of the loan (e.g., $450 a month for exactly 36 months). This predictability makes them excellent for debt consolidation.',
    },
    {
        question: 'What is an Origination Fee?',
        answer: 'An origination fee is a lender charge that may be deducted from the proceeds or added according to the agreement. The amount varies by lender and offer. Compare the cash received, amount financed and disclosed APR before accepting a loan.',
    },
    {
        question: 'Can I pay off a personal loan early?',
        answer: 'Yes, but you must check the loan agreement for a "Prepayment Penalty." Many reputable lenders allow you to pay off the loan early with zero penalties, which saves you money on interest. Always ask the lender explicitly if they charge a prepayment penalty before signing the contract.',
    },
];

export default function PersonalLoanPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="Personal Loan Calculator 2026"
                description="Calculate your monthly personal loan payment, total interest, and full payoff schedule."
                url="https://usfinnexus.com/calculators/personal-loan"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/#calculators' }, { name: 'Personal Loan Calculator', item: '/calculators/personal-loan' }]} />
            <PersonalLoanClient />

            <section className="prose prose-slate mx-auto my-8 max-w-3xl">
                <h2>What if the origination fee comes out of the loan?</h2>
                <p>For a $15,000 loan at a 10.5% fixed note rate over 36 months, a 3% fee withheld upfront reduces the cash you receive to $14,550. It does not change the $15,000 used to calculate the scheduled payment. Under these assumptions, the monthly payment is about $487.54 and the actuarial APR estimate is about 12.61%. Compare the amount you receive with the total scheduled repayments before accepting an offer.</p>
                <p>This tool models a fee withheld at disbursement, not one added to the loan or paid separately. Ask which method your lender uses and compare written disclosures. See the <a href="https://www.consumerfinance.gov/ask-cfpb/do-personal-installment-loans-have-fees-en-2120/">CFPB overview of installment-loan fees</a>.</p>
            </section>
            <PersonalLoanSeoContent />
            <CalculatorGuide slug="personal-loan" />
            <SemrushIntentSection slug="personal-loan" />
            <CalculatorFAQ faqs={PERSONAL_LOAN_FAQS} title="Personal Loans — Frequently Asked Questions" />
        <ContextualInternalLinks currentSlug="personal-loan" showBlogs showCalculators />
        <CalculatorBenchmarks slug="personal-loan" /></div>
    );
}
