import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import nextDynamic from 'next/dynamic';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import AutoLoanSeoContent from './AutoLoanSeoContent';
import CalculatorFAQ from '@/components/CalculatorFAQ';
import SemrushIntentSection from '@/components/seo/SemrushIntentSection';
import Link from 'next/link';

import AutoLoanClient from './AutoLoanClient';
import { calcMonthlyPI } from '@/lib/formulas';

const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Auto Loan Calculator: Monthly Car Payment & Interest',
    description: 'Calculate your monthly auto loan payment and total interest. Enter price, down payment, trade-in value and payoff, tax, rate and term, or check the payment table.',
    alternates: { canonical: '/calculators/auto-loan' },
    openGraph: {
        type: 'website',
        title: 'Auto Loan Calculator: Monthly Car Payment & Interest',
        description: 'Estimate monthly car payments, total interest and amortization from your own auto-loan assumptions.',
        url: 'https://usfinnexus.com/calculators/auto-loan',
        images: [{ url: 'https://usfinnexus.com/images/og/auto-loan.webp', width: 1200, height: 630, alt: 'Auto Loan Calculator' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Auto Loan Calculator: Monthly Car Payment & Interest',
        description: 'Estimate a monthly car payment and total interest.',
        images: ['https://usfinnexus.com/images/og/auto-loan.webp'],
    },
};

const AUTO_LOAN_FAQS = [
    {
        question: 'How is a monthly car payment calculated?',
        answer: 'For a standard amortizing auto loan, the payment depends on the amount financed, interest rate and number of monthly payments. Taxes, registration, dealer charges, trade-in treatment and rebates can change the amount financed and vary by state and transaction.',
    },
    {
        question: 'Should I enter the interest rate or APR?',
        answer: 'Enter the contract interest rate for the amortized payment estimate. Use disclosed APR, amount financed and total payments to compare offers; APR can include charges that the contract rate does not.',
    },
    {
        question: 'Does a longer auto-loan term reduce the payment?',
        answer: 'A longer term generally lowers the required monthly payment for the same principal and rate, but it usually increases total interest and can keep the loan balance above the vehicle value for longer.',
    },
    {
        question: 'What happens if I pay extra principal?',
        answer: 'If the loan permits principal prepayments and the servicer applies them correctly, extra principal can reduce the balance faster and lower future interest. It does not necessarily reduce the scheduled monthly payment unless the loan is recast or refinanced.',
    },
];

export default function AutoLoanPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="Auto Loan Calculator"
                description="Estimate monthly car payments, total interest and amortization using vehicle and loan assumptions."
                url="https://usfinnexus.com/calculators/auto-loan"
                dateModified="2026-12-06"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/calculators' }, { name: 'Auto Loan Calculator', item: '/calculators/auto-loan' }]} />
            <AutoLoanClient />

            <section className="mx-auto mt-8 max-w-4xl space-y-4 text-slate-800">
                <h2 className="text-2xl font-bold">How do you calculate an auto loan payment?</h2>
                <p><strong>Amount financed</strong> is the vehicle price plus taxes and fees you roll into the loan, minus your down payment and trade-in equity. The monthly payment is <strong>P &times; r &divide; (1 &minus; (1 + r)<sup>&minus;n</sup>)</strong>, where P is the amount financed, r is the annual contract interest rate divided by 12 and n is the number of months.</p>
                <p><strong>Trade-in equity</strong> is what the dealer pays for your old car minus what you still owe. An $8,000 trade-in with a $10,000 payoff has $2,000 of negative equity. If the lender rolls it into the new loan, it adds $2,000 to the amount financed. That payoff is not an extra sales-tax credit. This tool estimates sales tax where trade-in value reduces taxable price; fees are not included. See the <a className="underline" href="https://www.consumerfinance.gov/ask-cfpb/should-i-trade-in-my-car-if-its-not-paid-off-en-2045/">CFPB trade-in guidance</a>.</p>
                <p>For example, $30,000 financed at an 8% fixed rate for 60 months is about <strong>{usd(calcMonthlyPI(30000, 8, 5))} a month</strong>, with about {usd(calcMonthlyPI(30000, 8, 5) * 60 - 30000)} of interest over the full term.</p>
                <h3 className="text-xl font-bold">48 vs. 72 months on the same loan</h3>
                <p>For $30,000 at the same 8% fixed rate, 48 months costs about <strong>{usd(calcMonthlyPI(30000, 8, 4))} a month</strong> and {usd(calcMonthlyPI(30000, 8, 4) * 48 - 30000)} in interest. At 72 months, the monthly payment falls to <strong>{usd(calcMonthlyPI(30000, 8, 6))}</strong>, but total interest rises to {usd(calcMonthlyPI(30000, 8, 6) * 72 - 30000)}. Fees and changes in the rate are excluded. Use the <a className="underline" href="https://www.consumerfinance.gov/ask-cfpb/how-do-i-compare-auto-loan-offers-what-should-i-look-at-besides-the-monthly-payment-en-753/">CFPB offer comparison checklist</a> and the <Link className="underline" href="/blog/auto-loan-calculator-car-affordability">car affordability guide</Link> to compare dealer and lender quotes.</p>
                <h3 className="text-xl font-bold">Car payment table: 60-month loan</h3>
                <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                    <table className="w-full text-sm [&_th]:p-2 [&_td]:p-2 [&_th]:text-left [&_tr]:border-b [&_td]:whitespace-nowrap">
                        <thead><tr><th scope="col">Financed</th>{[6, 8, 10, 12].map(a => <th scope="col" key={a}>{a}% rate</th>)}</tr></thead>
                        <tbody>{[20000, 25000, 30000, 35000, 40000, 50000].map(p => <tr key={p}><th scope="row">{usd(p)}</th>{[6, 8, 10, 12].map(a => <td key={a}>{usd(calcMonthlyPI(p, a, 5))}</td>)}</tr>)}</tbody>
                    </table>
                </div>
                <p className="text-sm text-slate-600">Illustrative fixed-rate payments rounded to the nearest dollar. The rates are examples, not offers. Sales tax rules and trade-in treatment vary by state, so enter your own figures above.</p>
            </section>

            <p className="mx-auto mt-6 max-w-4xl rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
                Already financing a vehicle? Compare the <Link className="font-bold text-blue-700 underline" href="/blog/auto-loan-extra-payment">$50, $100 and $200 auto-loan extra-payment examples</Link>, then confirm how your servicer applies additional principal.
            </p>

            <SemrushIntentSection slug="auto-loan" />
            <CalculatorFAQ faqs={AUTO_LOAN_FAQS} title="Auto Loan Calculator FAQs" />
        <ContextualInternalLinks currentSlug="auto-loan" showBlogs showCalculators />
        <CalculatorBenchmarks slug="auto-loan" /></div>
    );
}
