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
import BorrowingPowerCalculator from './BorrowingPowerCalculator';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Personal Loan Calculator: Payment, Fees & Estimated APR',
    description: 'Free personal loan calculator: monthly payment, total interest, origination fee and estimated APR, extra payments, and how much you can borrow for your budget.',
    openGraph: {
        type: 'website',
        title: 'Personal Loan Calculator: Payment, Fees & Estimated APR',
        description: 'Free personal loan calculator: monthly payment, total interest, origination fee and estimated APR, extra payments, and how much you can borrow for your budget.',
        url: 'https://usfinnexus.com/calculators/personal-loan',
        images: [{ url: 'https://usfinnexus.com/images/og/personal-loan.webp', width: 1200, height: 630, alt: 'Personal Loan Calculator' }],
    },
    alternates: { canonical: 'https://usfinnexus.com/calculators/personal-loan' },
    twitter: {
        card: 'summary_large_image',
        title: 'Personal Loan Calculator: Payment, Fees & Estimated APR',
        description: 'Free personal loan calculator: monthly payment, total interest, origination fee and estimated APR, extra payments, and how much you can borrow for your budget.',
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
        answer: 'Check the loan agreement and required disclosures for any prepayment charge before you accept the loan. If the lender applies extra payments to principal and no fee or penalty offsets the savings, paying earlier can reduce the interest that accrues on the remaining balance. Confirm how the lender applies extra funds.',
    },
    {
        question: 'How much personal loan can I get?',
        answer: 'Work backward from the payment you can afford. At a fixed 12% note rate, a $500 monthly payment repays about $22,478 over 5 years or about $15,054 over 3 years. Use the "How much personal loan can I afford?" tool above. Enter the interest rate before fees, not the fee-inclusive APR. A 5% fee withheld on that five-year example leaves about $21,354 in cash. The amount a lender approves depends on its review of your credit, income and existing debts.',
    },
    {
        question: 'What is the monthly payment on a $25,000 personal loan?',
        answer: 'At a 7.24% fixed note rate over 60 months, a $25,000 loan costs about $497.87 a month and about $4,872 in total interest. At 11.90% it is about $555 a month over 5 years or $829 over 3 years. An origination fee taken from the proceeds lowers the cash you receive but not the payment.',
    },
    {
        question: 'What is the payment on a 10-year personal loan?',
        answer: 'At an illustrative 11.90% fixed note rate, a 10-year (120-month) loan costs about $714 a month per $50,000 borrowed and about $35,736 in total interest. The same $50,000 over 5 years costs about $1,110 a month but only about $16,582 in interest. Not every lender offers a 10-year term.',
    },
    {
        question: 'What must a lender disclose before I sign a personal loan?',
        answer: 'For a closed-end consumer loan, Regulation Z (12 CFR 1026.18) requires the amount financed, the finance charge, the annual percentage rate, the payment schedule and the total of payments. It also requires a statement on whether a penalty may apply if you pay early. Compare these figures across offers, not only the monthly payment.',
    },
    {
        question: 'Is there a legal maximum APR on personal loans?',
        answer: 'There is no single nationwide cap for all borrowers; limits depend on state law. For active-duty servicemembers and their dependents, the Military Lending Act rule (32 CFR 232.4) bars a military annual percentage rate above 36%, and that rate counts many fees and add-on products.',
    },
];

export default function PersonalLoanPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="Personal Loan Calculator"
                description="Calculate your monthly personal loan payment, total interest, origination fee and estimated APR."
                url="https://usfinnexus.com/calculators/personal-loan"
                dateModified="2026-12-30"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/calculators' }, { name: 'Personal Loan Calculator', item: '/calculators/personal-loan' }]} />
            <PersonalLoanClient />
            <BorrowingPowerCalculator />

            <section className="prose prose-slate mx-auto my-8 max-w-3xl">
                <h2 id="payment-by-amount">Personal loan monthly payment by amount: $5,000 to $100,000 over 3 to 10 years</h2>
                <p>At 11.90%, the Federal Reserve&apos;s third-quarter 2026 average for a 24-month bank personal loan, a <strong>$20,000 loan over 5 years costs about $444 a month</strong>. The table uses 11.90% as an illustrative fixed note rate for every term, with no fee. It is not a market average for those longer terms. Your rate depends on your credit, income and lender.</p>
                <div className="overflow-x-auto"><table className="min-w-[560px] whitespace-nowrap"><caption>Illustrative payments at an 11.90% fixed note rate, no fee</caption><thead><tr><th scope="col">Amount</th><th scope="col">3 years (36 mo)</th><th scope="col">5 years (60 mo)</th><th scope="col">7 years (84 mo)</th><th scope="col">10 years (120 mo)</th></tr></thead><tbody><tr><td>$5,000</td><td>$166</td><td>$111</td><td>$88</td><td>$71</td></tr><tr><td>$10,000</td><td>$332</td><td>$222</td><td>$176</td><td>$143</td></tr><tr><td>$12,000</td><td>$398</td><td>$266</td><td>$211</td><td>$171</td></tr><tr><td>$15,000</td><td>$497</td><td>$333</td><td>$264</td><td>$214</td></tr><tr><td>$20,000</td><td>$663</td><td>$444</td><td>$352</td><td>$286</td></tr><tr><td>$25,000</td><td>$829</td><td>$555</td><td>$440</td><td>$357</td></tr><tr><td>$30,000</td><td>$995</td><td>$666</td><td>$528</td><td>$429</td></tr><tr><td>$35,000</td><td>$1,161</td><td>$777</td><td>$616</td><td>$500</td></tr><tr><td>$40,000</td><td>$1,327</td><td>$888</td><td>$704</td><td>$572</td></tr><tr><td>$45,000</td><td>$1,492</td><td>$999</td><td>$792</td><td>$643</td></tr><tr><td>$50,000</td><td>$1,658</td><td>$1,110</td><td>$880</td><td>$714</td></tr><tr><td>$60,000</td><td>$1,990</td><td>$1,332</td><td>$1,056</td><td>$857</td></tr><tr><td>$70,000</td><td>$2,322</td><td>$1,554</td><td>$1,232</td><td>$1,000</td></tr><tr><td>$75,000</td><td>$2,487</td><td>$1,665</td><td>$1,320</td><td>$1,072</td></tr><tr><td>$80,000</td><td>$2,653</td><td>$1,776</td><td>$1,408</td><td>$1,143</td></tr><tr><td>$100,000</td><td>$3,317</td><td>$2,219</td><td>$1,760</td><td>$1,429</td></tr></tbody></table></div>
                <p>Not every lender offers a 10-year term, so check the longest term a lender offers before planning on the lower payment. At 11.90%, a $50,000 loan over 10 years costs about $35,736 in interest, against about $16,582 over 5 years.</p>
                <h2 id="payment-by-apr">$20,000 loan over 5 years: payment by interest rate</h2>
                <div className="overflow-x-auto"><table><caption>$20,000, 60 monthly payments</caption><thead><tr><th scope="col">Fixed note rate</th><th scope="col">Monthly payment</th><th scope="col">Total interest</th></tr></thead><tbody><tr><td>8%</td><td>$405.53</td><td>$4,332</td></tr><tr><td>10%</td><td>$424.94</td><td>$5,496</td></tr><tr><td>12%</td><td>$444.89</td><td>$6,693</td></tr><tr><td>15%</td><td>$475.80</td><td>$8,548</td></tr><tr><td>18%</td><td>$507.87</td><td>$10,472</td></tr><tr><td>24%</td><td>$575.36</td><td>$14,522</td></tr><tr><td>30%</td><td>$647.07</td><td>$18,824</td></tr><tr><td>36%</td><td>$722.66</td><td>$23,360</td></tr></tbody></table></div>
                <p>Formula: payment = P × r ÷ (1 − (1 + r)<sup>−n</sup>), where P is the amount borrowed, r the annual note rate as a decimal divided by 12 (for 12%, use 0.12 ÷ 12) and n the number of months. At a 0% rate, divide the amount borrowed by the number of payments. To pay a loan off early, enter an extra monthly amount in the calculator above; it shows the new payoff month and the interest saved.</p>
                <h2>What if the origination fee comes out of the loan?</h2>
                <p>For a $15,000 loan at a 10.5% fixed note rate over 36 months, a 3% fee withheld upfront reduces the cash you receive to $14,550. It does not change the $15,000 used to calculate the scheduled payment. Under these assumptions, the monthly payment is about $487.54 and the actuarial APR estimate is about 12.61%. Compare the amount you receive with the total scheduled repayments before accepting an offer.</p>
                <h2>What is the average personal loan rate right now?</h2>
                <p>Commercial banks charged an average of 11.90% on 24-month personal loans in the third quarter of 2026, up from 11.86% in the second quarter, according to the <a href="https://www.federalreserve.gov/releases/g19/20261207/">Federal Reserve G.19 consumer credit release of December 7, 2026</a>. Online lenders and credit unions price by credit score, income and debt, so your quote can be well above or below that average. Enter your own offer above, including any origination fee, to estimate APR. The <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-loan-interest-rate-and-the-apr-en-733/">CFPB explains why the note rate and disclosed APR differ</a>.</p>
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
