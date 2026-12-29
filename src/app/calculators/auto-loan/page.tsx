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
const usdCents = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
const addOnMonthlyCost = calcMonthlyPI(1500, 8, 5);

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Auto Loan Calculator: Car Payment with Tax & Trade-In',
    description: 'Calculate a monthly car payment with sales tax, trade-in and negative equity. Average rates were 6.36% new and 11.16% used in Q3 2026 (Experian). No sign-up.',
    alternates: { canonical: '/calculators/auto-loan' },
    openGraph: {
        type: 'website',
        title: 'Auto Loan Calculator: Car Payment with Tax & Trade-In',
        description: 'Estimate monthly car payments, total interest and amortization from your own auto-loan assumptions.',
        url: 'https://usfinnexus.com/calculators/auto-loan',
        images: [{ url: 'https://usfinnexus.com/images/og/auto-loan.webp', width: 1200, height: 630, alt: 'Auto Loan Calculator' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Auto Loan Calculator: Car Payment with Tax & Trade-In',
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
        question: 'What is the average auto loan interest rate right now?',
        answer: 'Experian\'s State of the Automotive Finance Market report for the third quarter of 2026 put the average rate at 6.36% for new-vehicle loans and 11.16% for used-vehicle loans. Your rate depends mainly on credit score, term, and whether the car is new or used, so enter the rate from your own quote.',
    },
    {
        question: 'What is the payment on a $30,000 car loan?',
        answer: 'At 6.36% for 60 months, $30,000 financed costs about $585 a month and about $5,100 in total interest. At 11.16%, the used-car average, the same loan costs about $655 a month. Sales tax, fees and add-ons that you finance raise the amount.',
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
                dateModified="2026-12-15"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/calculators' }, { name: 'Auto Loan Calculator', item: '/calculators/auto-loan' }]} />
            <AutoLoanClient />

            <section className="mx-auto mt-8 max-w-4xl space-y-4 text-slate-800">
                <h2 className="text-2xl font-bold">How do you calculate an auto loan payment?</h2>
                <p><strong>Amount financed</strong> in this estimate is the vehicle price plus estimated sales tax, minus your cash down payment and trade-in equity. Title, registration, dealer fees and optional add-ons are not included. If your quote finances those items, compare its disclosed amount financed and payment with this estimate rather than adding the fees to the vehicle price, which can change the modeled sales tax. The monthly payment is <strong>P &times; r &divide; (1 &minus; (1 + r)<sup>&minus;n</sup>)</strong>, where P is the amount financed, r is the annual contract interest rate divided by 12 and n is the number of months.</p>
                <p><strong>Trade-in equity</strong> is what the dealer pays for your old car minus what you still owe. An $8,000 trade-in with a $10,000 payoff has $2,000 of negative equity. If the lender rolls it into the new loan, it adds $2,000 to the amount financed. That payoff is not an extra sales-tax credit. The calculator can estimate tax with or without a trade-in allowance; fees are not included. See the <a className="underline" href="https://www.consumerfinance.gov/ask-cfpb/should-i-trade-in-my-car-if-its-not-paid-off-en-2045/">CFPB trade-in guidance</a>.</p>
                <p>For example, $30,000 financed at an 8% fixed rate for 60 months is about <strong>{usd(calcMonthlyPI(30000, 8, 5))} a month</strong>, with about {usd(calcMonthlyPI(30000, 8, 5) * 60 - 30000)} of interest over the full term.</p>
                <h3 className="text-xl font-bold">Does a trade-in lower sales tax?</h3>
                <p>It depends on the transaction and state. On a $30,000 vehicle with an $8,000 trade-in and a $10,000 old-loan payoff, the taxable price is $22,000 if the full trade-in allowance applies and $30,000 if it does not. The $2,000 of negative equity affects the amount financed, not the tax base. For example, an eligible Texas dealer trade-in generally reduces the taxable price; a California dealer trade-in generally does not. Confirm the taxable amount and applicable rate on your buyer’s order. See the <a className="underline" href="https://comptroller.texas.gov/taxes/publications/96-254/mv-sales.php">Texas Comptroller</a> and <a className="underline" href="https://cdtfa.ca.gov/taxes-and-fees/applying-tax-sales-purchases-faq.htm">California tax agency</a>.</p>
                <h3 className="text-xl font-bold">48 vs. 72 months on the same loan</h3>
                <p>For $30,000 at the same 8% fixed rate, 48 months costs about <strong>{usd(calcMonthlyPI(30000, 8, 4))} a month</strong> and {usd(calcMonthlyPI(30000, 8, 4) * 48 - 30000)} in interest. At 72 months, the monthly payment falls to <strong>{usd(calcMonthlyPI(30000, 8, 6))}</strong>, but total interest rises to {usd(calcMonthlyPI(30000, 8, 6) * 72 - 30000)}. Fees and changes in the rate are excluded. Use the <a className="underline" href="https://www.consumerfinance.gov/ask-cfpb/how-do-i-compare-auto-loan-offers-what-should-i-look-at-besides-the-monthly-payment-en-753/">CFPB offer comparison checklist</a> and the <Link className="underline" href="/blog/auto-loan-calculator-car-affordability">car affordability guide</Link> to compare dealer and lender quotes. If you plan to trade in early, see the <Link className="underline" href="/blog/auto-loan-terms-60-72-84-month">60-, 72- and 84-month balance comparison</Link>.</p>
                <p>Teaching this trade-off? Use the <a className="underline" href="/classroom/auto-loan-term-worksheet" data-google-vignette="false">printable auto-loan term worksheet</a> and <a className="underline" href="/classroom/auto-loan-answer-key" data-google-vignette="false">teacher answer key</a>. No account or calculator is required.</p>
                <h3 className="text-xl font-bold">What a $1,500 add-on costs when financed</h3>
                <p>Suppose the vehicle deal already requires a $30,000 loan, and the dealer offers an optional $1,500 service contract. If you roll exactly $1,500 into the loan at the same 8% rate for 60 months, the payment rises from <strong>{usdCents(calcMonthlyPI(30000, 8, 5))}</strong> to <strong>{usdCents(calcMonthlyPI(31500, 8, 5))}</strong>. The add-on costs <strong>{usdCents(addOnMonthlyCost * 60)}</strong> over the scheduled term, including <strong>{usdCents(addOnMonthlyCost * 60 - 1500)}</strong> in interest. This illustration excludes any separate tax or fee on the add-on.</p>
                <p>Get written versions of the same offer with and without optional products. Compare the out-the-door price, trade-in payoff, cash due at signing, amount financed, APR and total of payments before signing. The <a className="underline" href="https://www.consumerfinance.gov/ask-cfpb/what-is-a-truth-in-lending-disclosure-for-an-auto-loan-en-787/">CFPB’s Truth-in-Lending guide</a> explains how to read the financing disclosures. This calculator does not add dealer fees or optional products automatically, so use the written amount financed to reconcile a quote.</p>
                <h3 className="text-xl font-bold">Average auto loan rates right now</h3>
                <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                    <table className="w-full text-sm [&_th]:p-2 [&_td]:p-2 [&_th]:text-left [&_tr]:border-b [&_td]:whitespace-nowrap">
                        <thead><tr><th scope="col">Loan type (Q3 2026)</th><th scope="col">Average rate</th><th scope="col">Average payment</th><th scope="col">Average amount financed</th></tr></thead>
                        <tbody>
                            <tr><th scope="row">New vehicle</th><td>6.36%</td><td>$773</td><td>$43,898</td></tr>
                            <tr><th scope="row">Used vehicle</th><td>11.16%</td><td>$551</td><td>$28,358</td></tr>
                        </tbody>
                    </table>
                </div>
                <p className="text-sm text-slate-600">Source: <a className="underline" href="https://www.experianplc.com/newsroom/press-releases/2026/car-segment-gains-ground-in-new-vehicle-financing-in-q3-2026--ac">Experian State of the Automotive Finance Market, Q3 2026</a>. Banks alone charged an average of 7.54% on 60-month new-car loans in Q3 2026, according to the <a className="underline" href="https://www.federalreserve.gov/releases/g19/20261207/">Federal Reserve G.19 release of December 7, 2026</a>. Averages hide a wide range by credit score, so plug the rate from your own preapproval into the calculator above.</p>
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
