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
                name="Personal Loan Calculator"
                description="Calculate your monthly personal loan payment, total interest, origination fee and true APR."
                url="https://usfinnexus.com/calculators/personal-loan"
                dateModified="2026-12-15"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/#calculators' }, { name: 'Personal Loan Calculator', item: '/calculators/personal-loan' }]} />
            <PersonalLoanClient />

            <section className="prose prose-slate mx-auto my-8 max-w-3xl">
                <h2 id="payment-by-amount">Personal loan monthly payment by amount: $5,000 to $100,000</h2>
                <p>At 11.90%, the Federal Reserve&apos;s third-quarter 2026 average for a 24-month bank personal loan, a <strong>$20,000 loan over 5 years costs about $444 a month</strong>. The table shows fixed monthly payments for common amounts and terms at that rate, before any origination fee. Your rate depends on your credit, income and lender.</p>
                <div className="overflow-x-auto"><table><caption>Monthly payment at 11.90% APR, fixed rate, no fee</caption><thead><tr><th scope="col">Loan amount</th><th scope="col">3 years (36 mo)</th><th scope="col">5 years (60 mo)</th><th scope="col">7 years (84 mo)</th></tr></thead><tbody><tr><td>$5,000</td><td>$166</td><td>$111</td><td>$88</td></tr><tr><td>$10,000</td><td>$332</td><td>$222</td><td>$176</td></tr><tr><td>$15,000</td><td>$497</td><td>$333</td><td>$264</td></tr><tr><td>$20,000</td><td>$663</td><td>$444</td><td>$352</td></tr><tr><td>$25,000</td><td>$829</td><td>$555</td><td>$440</td></tr><tr><td>$30,000</td><td>$995</td><td>$666</td><td>$528</td></tr><tr><td>$35,000</td><td>$1,161</td><td>$777</td><td>$616</td></tr><tr><td>$40,000</td><td>$1,327</td><td>$888</td><td>$704</td></tr><tr><td>$50,000</td><td>$1,658</td><td>$1,110</td><td>$880</td></tr><tr><td>$70,000</td><td>$2,322</td><td>$1,554</td><td>$1,232</td></tr><tr><td>$80,000</td><td>$2,653</td><td>$1,776</td><td>$1,408</td></tr><tr><td>$100,000</td><td>$3,317</td><td>$2,219</td><td>$1,760</td></tr></tbody></table></div>
                <h2 id="payment-by-apr">$20,000 loan over 5 years: payment by APR</h2>
                <div className="overflow-x-auto"><table><caption>$20,000, 60 monthly payments</caption><thead><tr><th scope="col">APR</th><th scope="col">Monthly payment</th><th scope="col">Total interest</th></tr></thead><tbody><tr><td>8%</td><td>$405.53</td><td>$4,332</td></tr><tr><td>10%</td><td>$424.94</td><td>$5,496</td></tr><tr><td>12%</td><td>$444.89</td><td>$6,693</td></tr><tr><td>15%</td><td>$475.80</td><td>$8,548</td></tr><tr><td>18%</td><td>$507.87</td><td>$10,472</td></tr><tr><td>24%</td><td>$575.36</td><td>$14,522</td></tr><tr><td>30%</td><td>$647.07</td><td>$18,824</td></tr><tr><td>36%</td><td>$722.66</td><td>$23,360</td></tr></tbody></table></div>
                <p>Formula: payment = P × r ÷ (1 − (1 + r)<sup>−n</sup>), where P is the amount borrowed, r the monthly rate (APR ÷ 12) and n the number of months. To pay a loan off early, enter an extra monthly amount in the calculator above; it shows the new payoff month and the interest saved.</p>
                <h2>What if the origination fee comes out of the loan?</h2>
                <p>For a $15,000 loan at a 10.5% fixed note rate over 36 months, a 3% fee withheld upfront reduces the cash you receive to $14,550. It does not change the $15,000 used to calculate the scheduled payment. Under these assumptions, the monthly payment is about $487.54 and the actuarial APR estimate is about 12.61%. Compare the amount you receive with the total scheduled repayments before accepting an offer.</p>
                <h2>What is the average personal loan rate right now?</h2>
                <p>Commercial banks charged an average of 11.90% on 24-month personal loans in the third quarter of 2026, up from 11.86% in the second quarter, according to the <a href="https://www.federalreserve.gov/releases/g19/20261207/">Federal Reserve G.19 consumer credit release of December 7, 2026</a>. Online lenders and credit unions price by credit score, income and debt, so your quote can be well above or below that average. Enter your own offer above, including any origination fee, to see its true APR.</p>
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
