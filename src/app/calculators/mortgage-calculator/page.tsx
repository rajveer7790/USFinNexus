import LoanLimitCheck from "@/app/calculators/mortgage-calculator/LoanLimitCheck";
import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import Link from 'next/link';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import MortgageSeoContentV2 from './MortgageSeoContentV2';

import MortgageCalculatorClient from './MortgageCalculatorClient';
import LoanTypeTabs from './LoanTypeTabs';
import CalculatorFAQ from '@/components/CalculatorFAQ';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import SemrushIntentSection from '@/components/seo/SemrushIntentSection';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Mortgage Calculator with Taxes, Insurance & PMI',
    description: 'Estimate your monthly mortgage payment with taxes, insurance, PMI and HOA fees. Adjust your down payment, compare loan terms and see your payoff schedule.',
    alternates: { canonical: '/calculators/mortgage-calculator' },
    openGraph: {
        type: 'website',
        title: 'Mortgage Calculator with Taxes, Insurance & PMI',
        description: 'Estimate monthly mortgage payments including principal, interest, taxes, insurance, PMI and HOA fees.',
        url: 'https://usfinnexus.com/calculators/mortgage-calculator',
        images: [{ url: 'https://usfinnexus.com/icon-512.png', width: 512, height: 512, alt: 'USFinNexus Mortgage Calculator' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Mortgage Calculator with Taxes, Insurance & PMI',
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
        question: 'What is the monthly payment on a $400,000 mortgage?',
        answer: 'At 7.23%, Freddie Mac\'s 30-year average for December 10, 2026, principal and interest on a $400,000, 30-year fixed loan is about $2,723 a month. On a 15-year loan at the 6.51% average it is about $3,487. Property tax, homeowners insurance, PMI and HOA dues come on top.',
    },
    {
        question: 'Does this mortgage calculator work for an FHA loan?',
        answer: 'It estimates conventional PMI, not FHA mortgage insurance. For an FHA loan, use the FHA loan calculator: a standard FHA purchase adds a 1.75% upfront MIP that is usually financed, plus annual MIP, which is 0.55% for most 30-year loans of $726,200 or less with under 5% down.',
    },
];

export default function MortgagePage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <WebApplicationSchema
                name="Mortgage Calculator"
                description="Estimate your monthly mortgage payment with principal, interest, taxes, insurance, PMI and HOA fees."
                url="https://usfinnexus.com/calculators/mortgage-calculator"
                dateModified="2026-12-13"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/calculators' }, { name: 'Mortgage Calculator', item: '/calculators/mortgage-calculator' }]} />
            <p className="text-xs text-gray-500 mt-1 mb-4">Rates and loan limits checked December 11, 2026</p>
            <LoanTypeTabs />
            <MortgageCalculatorClient heading="Mortgage Calculator with Taxes, Insurance and PMI" />
            <p className="mx-auto my-4 max-w-4xl text-sm">This calculator estimates payments. It does not determine loan eligibility. See the <Link className="underline" href="/blog/2027-conforming-loan-limits">2027 conforming loan limits</Link> and <Link className="underline" href="/blog/fha-loan-limits-2027">2027 FHA loan limits</Link>, then confirm the applicable limit with your lender. For a loan with 3.5% down and FHA mortgage insurance, use the <Link className="underline" href="/calculators/fha">FHA mortgage calculator with MIP</Link>, which adds the upfront and annual FHA premiums for you.</p>
            <section className="prose prose-slate mx-auto my-8 max-w-4xl" aria-labelledby="mortgage-formula">
                <h2 id="mortgage-formula">Mortgage payment formula and 2027 loan limits</h2>
                <p>The principal-and-interest payment is <strong>M = P × r(1 + r)<sup>n</sup> ÷ [(1 + r)<sup>n</sup> − 1]</strong>, where P is the loan amount, r the monthly rate (annual rate ÷ 12) and n the number of payments. A $400,000, 30-year loan at 7.23% (Freddie Mac&apos;s December 10, 2026 average) works out to about <strong>$2,723 a month</strong> before taxes, insurance, PMI and HOA dues.</p>
                <div className="overflow-x-auto"><table><caption>One-unit loan limits; the 2027 figures apply to loans delivered or endorsed in 2027</caption><thead><tr><th scope="col">Limit</th><th scope="col">2026</th><th scope="col">2027</th></tr></thead><tbody>
                    <tr><td>Conforming baseline (FHFA)</td><td>$832,750</td><td>$855,400</td></tr>
                    <tr><td>Conforming high-cost ceiling</td><td>$1,249,125</td><td>$1,283,100</td></tr>
                    <tr><td>FHA floor (HUD)</td><td>$541,287</td><td>$556,010</td></tr>
                    <tr><td>FHA ceiling (HUD)</td><td>$1,249,125</td><td>$1,283,100</td></tr>
                </tbody></table></div>
                <p>Sources: <a href="https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027">FHFA 2027 conforming loan limits</a> and <a href="https://www.hud.gov/news/hud-no-26-103">HUD 2027 FHA limits</a>. Conventional PMI on a covered loan ends automatically when the balance is scheduled to reach 78% of the original value, if you are current (<a href="https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/">CFPB</a>).</p>
                <h3>No lead form, no phone number</h3>
                <p>The calculator runs in your browser. You do not enter a name, email or phone number, so using it does not send you to lenders. See <Link href="/privacy-focused-mortgage-calculator">how the no-spam calculator handles data</Link>.</p>
            </section>
            <section className="prose prose-slate mx-auto my-8 max-w-4xl" aria-labelledby="mortgage-loan-estimate">
                <h2 id="mortgage-loan-estimate">Which numbers from your Loan Estimate go into the calculator?</h2>
                <p>Enter the <strong>interest rate on page 1</strong>, not the APR on page 3. Use your own estimated property tax, insurance and HOA dues rather than treating a ZIP-based estimate as a quote. See the <a href="https://www.consumerfinance.gov/owning-a-home/loan-estimate/">CFPB Loan Estimate guide</a>.</p>
                <p>For example, a $400,000 home with $80,000 down leaves a $320,000 loan. At 7.23% for 30 years, principal and interest are about $2,179 per month. Adding $5,000 in annual property tax, $1,400 in annual insurance and $100 in monthly HOA dues brings the budget to about <strong>$2,812 a month</strong>, assuming no mortgage insurance. This is not the same as borrowing $400,000.</p>
            </section>
            <SemrushIntentSection slug="mortgage" />
            <LoanLimitCheck />
            <MortgageSeoContentV2 />
            <section className="mx-auto my-10 max-w-4xl rounded-2xl border border-blue-100 bg-blue-50 p-6">
                <h2 className="text-xl font-bold text-slate-950">Plan beyond the first payment</h2>
                <p className="mt-2 text-slate-700">The starting payment estimate includes PMI when applicable. The loan amortization schedule tracks principal, interest and balance, not future PMI, property taxes or insurance. For a covered conventional loan, check your PMI disclosure and ask your servicer about the 80% request threshold and scheduled 78% automatic termination. Eligibility and current payments matter; the <a className="underline" href="https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/">CFPB guide to PMI removal</a> explains the conditions.</p>
                <p className="mt-2 text-slate-700">If taxes or insurance changed after an escrow analysis, use the <Link className="font-semibold text-blue-700 underline" href="/calculators/escrow-shortage">escrow shortage calculator</Link>. Need a starting rate? Check the <Link className="font-semibold text-blue-700 underline" href="/mortgage-rates">latest Freddie Mac weekly mortgage rates</Link>.</p>
            </section>
            <CalculatorFAQ faqs={MORTGAGE_FAQS} title="Mortgage Calculator FAQs" />
        <ContextualInternalLinks currentSlug="mortgage" showBlogs showCalculators />
        <CalculatorBenchmarks slug="mortgage" /></div>
    );
}
