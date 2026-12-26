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
import { PMMS } from '@/lib/market-data';
import { calcMonthlyPI } from '@/lib/formulas';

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

const money = (n: number) => Math.round(n).toLocaleString('en-US');
const PI_400K_30 = calcMonthlyPI(400000, PMMS.thirtyYear, 30);
const PI_400K_15 = calcMonthlyPI(400000, PMMS.fifteenYear, 15);
const PI_320K_30 = calcMonthlyPI(320000, PMMS.thirtyYear, 30);
const PI_700K_30 = calcMonthlyPI(700000, PMMS.thirtyYear, 30);
// Illustrative PITI inputs used in the worked examples below.
const EXAMPLE_ESCROW_HOA = 5000 / 12 + 1400 / 12 + 100;
const INCOME_FOR_700K = ((PI_700K_30 + 1200) / 0.28) * 12;
// FHA illustration: $400,000 home, 3.5% down, 6.75% rate, upfront MIP financed.
const FHA_BASE_LOAN = 400000 * 0.965;
const FHA_LOAN = FHA_BASE_LOAN * 1.0175;
const FHA_PI = calcMonthlyPI(FHA_LOAN, 6.75, 30);
const FHA_MIP_MONTHLY = (FHA_LOAN * 0.0055) / 12;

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
        answer: `At ${PMMS.thirtyYear.toFixed(2)}%, Freddie Mac's 30-year average for ${PMMS.label}, principal and interest on a $400,000, 30-year fixed loan is about $${money(PI_400K_30)} a month. On a 15-year loan at the ${PMMS.fifteenYear.toFixed(2)}% average it is about $${money(PI_400K_15)}. Property tax, homeowners insurance, PMI and HOA dues come on top.`,
    },
    {
        question: 'Does this mortgage calculator work for an FHA loan?',
        answer: 'It estimates conventional PMI, not FHA mortgage insurance. For an FHA loan, use the FHA loan calculator: a standard FHA purchase adds a 1.75% upfront MIP that is usually financed, plus annual MIP, which is 0.55% for most 30-year loans of $726,200 or less with under 5% down.',
    },
    {
        question: 'How do I calculate an FHA mortgage payment with MIP, taxes and insurance?',
        answer: 'Start with the base loan (price minus down payment), add the 1.75% upfront mortgage insurance premium if you finance it, and calculate principal and interest on that total. Then add the monthly share of the annual MIP, property tax, homeowners insurance and any HOA dues. The FHA calculator on this site does these steps for you.',
    },
    {
        question: 'How much is the minimum down payment on an FHA loan?',
        answer: 'FHA allows 3.5% down with a credit score of 580 or higher and 10% down with a score of 500 to 579, subject to lender requirements. Many lenders set higher minimum scores than FHA does.',
    },
    {
        question: 'Can I get a mortgage with no down payment?',
        answer: 'Some programs allow zero down, including VA loans for eligible borrowers and USDA loans for eligible rural properties and incomes. Conventional loans can start at 3% down, and FHA at 3.5%. Enter 0% in the down payment field to see the payment, then check eligibility with a lender.',
    },
    {
        question: 'How much income do I need for a $700,000 mortgage?',
        answer: `For a $700,000, 30-year loan at ${PMMS.thirtyYear.toFixed(2)}%, principal and interest are about $${money(PI_700K_30)} a month. Adding $1,200 a month for taxes and insurance and applying the 28% housing-cost planning rule gives a gross income of roughly $${money(Math.round(INCOME_FOR_700K / 1000) * 1000)} a year. Lenders also review other debts, credit, reserves and the loan program, so this is a planning figure, not an approval threshold.`,
    },
    {
        question: 'Is HOA included in my monthly mortgage payment?',
        answer: 'HOA dues are paid to the association, not the lender, but lenders count them in your housing costs when they review your debt-to-income ratio. Enter the monthly dues in the HOA field to see the full monthly cost.',
    },
    {
        question: 'Should I choose a 15-year or 30-year mortgage?',
        answer: `A 15-year loan has a lower rate and far less total interest but a higher payment. On $400,000, the 30-year payment is about $${money(PI_400K_30)} and the 15-year payment about $${money(PI_400K_15)} at Freddie Mac's ${PMMS.label} averages. Switch the loan term in the calculator to compare your own numbers.`,
    },
    {
        question: 'Can I use this calculator for a second home or investment property?',
        answer: 'Yes for the basic principal, interest, tax, insurance and HOA math. Lenders often charge higher rates and require larger down payments for second homes and investment properties, so use the rate from your own quote. For rental income analysis, see the rental property calculator.',
    },
    {
        question: 'How do extra payments reduce my mortgage?',
        answer: 'Extra principal reduces the balance sooner, so you pay less interest and finish earlier. Enter an extra monthly amount or turn on bi-weekly payments in the calculator to see the new payoff date and interest saved. Check that your loan has no prepayment penalty.',
    },
];

export default function MortgagePage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <WebApplicationSchema
                name="Mortgage Calculator"
                description="Estimate your monthly mortgage payment with principal, interest, taxes, insurance, PMI and HOA fees."
                url="https://usfinnexus.com/calculators/mortgage-calculator"
                dateModified="2026-12-26"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/calculators' }, { name: 'Mortgage Calculator', item: '/calculators/mortgage-calculator' }]} />
            <p className="text-xs text-gray-500 mt-1 mb-4">Rates from Freddie Mac&apos;s {PMMS.label} survey &middot; loan limits checked December 26, 2026</p>
            <LoanTypeTabs />
            <MortgageCalculatorClient heading="Mortgage Calculator with Taxes, Insurance and PMI" />
            <p className="mx-auto my-4 max-w-4xl text-sm">This calculator estimates payments. It does not determine loan eligibility. See the <Link className="underline" href="/blog/2027-conforming-loan-limits">2027 conforming loan limits</Link> and <Link className="underline" href="/blog/fha-loan-limits-2027">2027 FHA loan limits</Link>, then confirm the applicable limit with your lender. For a loan with 3.5% down and FHA mortgage insurance, use the <Link className="underline" href="/calculators/fha">FHA mortgage calculator with MIP</Link>, which adds the upfront and annual FHA premiums for you.</p>
            <section className="prose prose-slate mx-auto my-8 max-w-4xl" aria-labelledby="mortgage-formula">
                <h2 id="mortgage-formula">Mortgage payment formula and 2027 loan limits</h2>
                <p>The principal-and-interest payment is <strong>M = P × r(1 + r)<sup>n</sup> ÷ [(1 + r)<sup>n</sup> − 1]</strong>, where P is the loan amount, r the monthly rate (annual rate ÷ 12) and n the number of payments. A $400,000, 30-year loan at {PMMS.thirtyYear.toFixed(2)}% (Freddie Mac&apos;s {PMMS.label} average) works out to about <strong>${money(PI_400K_30)} a month</strong> before taxes, insurance, PMI and HOA dues.</p>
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
                <p>For example, a $400,000 home with $80,000 down leaves a $320,000 loan. At {PMMS.thirtyYear.toFixed(2)}% for 30 years, principal and interest are about ${money(PI_320K_30)} per month. Adding $5,000 in annual property tax, $1,400 in annual insurance and $100 in monthly HOA dues brings the budget to about <strong>${money(PI_320K_30 + EXAMPLE_ESCROW_HOA)} a month</strong>, assuming no mortgage insurance. This is not the same as borrowing $400,000.</p>
            </section>
            <section className="prose prose-slate mx-auto my-8 max-w-4xl" aria-labelledby="mortgage-fha-payment">
                <h2 id="mortgage-fha-payment">FHA mortgage payment: MIP, down payment and a worked example</h2>
                <p>An FHA loan lets eligible buyers put down as little as <strong>3.5%</strong> with a credit score of 580 or higher (10% down with a score of 500 to 579). The cost is mortgage insurance: a <strong>1.75% upfront premium</strong>, usually financed into the loan, and an <strong>annual premium</strong> billed monthly. For most 30-year loans of $726,200 or less with under 5% down, the annual rate is 0.55%. With less than 10% down, the premium generally lasts for the life of the loan.</p>
                <p>For example, on a $400,000 home with 3.5% down, the base loan is ${money(FHA_BASE_LOAN)}. Financing the 1.75% upfront premium raises it to about ${money(FHA_LOAN)}. At an illustrative 6.75% rate for 30 years, principal and interest are about <strong>${money(FHA_PI)} a month</strong>, and annual MIP adds about <strong>${money(FHA_MIP_MONTHLY)} a month</strong> in the first year, before property tax, insurance and HOA dues. The 6.75% rate is an assumption, not a quote.</p>
                <p>Use the <Link href="/calculators/fha">FHA mortgage calculator with MIP</Link> for your own numbers, compare programs in the <Link href="/calculators/fha-va-usda">FHA, VA and USDA calculator</Link>, or see the <Link href="/calculators/va">VA loan calculator</Link> if you are eligible for zero down. A conventional loan with 3% to 5% down may cost less per month if your credit score is strong; run both and compare. Check <Link href="/mortgage-rates#by-loan-type">FHA, VA and jumbo rates today</Link> before you choose.</p>
            </section>
            <SemrushIntentSection slug="mortgage" />
            <LoanLimitCheck />
            <MortgageSeoContentV2 />
            <section className="mx-auto my-10 max-w-4xl rounded-2xl border border-blue-100 bg-blue-50 p-6">
                <h2 className="text-xl font-bold text-slate-950">Plan beyond the first payment</h2>
                <p className="mt-2 text-slate-700">The starting payment estimate includes PMI when applicable. The loan amortization schedule tracks principal, interest and balance, not future PMI, property taxes or insurance. For a covered conventional loan, check your PMI disclosure and ask your servicer about the 80% request threshold and scheduled 78% automatic termination. Eligibility and current payments matter; the <a className="underline" href="https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/">CFPB guide to PMI removal</a> explains the conditions.</p>
                <p className="mt-2 text-slate-700">If taxes or insurance changed after an escrow analysis, use the <Link className="font-semibold text-blue-700 underline" href="/calculators/escrow-shortage">escrow shortage calculator</Link>. Need a starting rate? Check the <Link className="font-semibold text-blue-700 underline" href="/mortgage-rates">latest Freddie Mac weekly mortgage rates</Link>, <Link className="font-semibold text-blue-700 underline" href="/mortgage-rates#credit-score">how your credit score changes the rate</Link>, or the <Link className="font-semibold text-blue-700 underline" href="/calculators/down-payment">down payment calculator</Link>.</p>
            </section>
            <CalculatorFAQ faqs={MORTGAGE_FAQS} title="Mortgage Calculator FAQs" />
        <ContextualInternalLinks currentSlug="mortgage" showBlogs showCalculators />
        <CalculatorBenchmarks slug="mortgage" /></div>
    );
}
