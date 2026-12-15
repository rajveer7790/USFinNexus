import CalculatorGuide from '@/components/seo/CalculatorGuide';
import { DEFAULT_SOCIAL_IMAGE } from '@/lib/social-image';
import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import Breadcrumbs from '@/components/Breadcrumbs';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import SemrushIntentSection from '@/components/seo/SemrushIntentSection';

import PayoffClient from './PayoffClient';
import CalculatorFAQ from '@/components/CalculatorFAQ';

export const metadata: Metadata = {
    title: 'Extra Mortgage Payment Calculator: Payoff & Interest Saved',
    description: 'See how extra mortgage payments, a 13th payment a year or a lump sum shorten your loan and cut interest, with a payoff table for $100 to $500 a month.',
    alternates: { canonical: '/calculators/mortgage-payoff' },
    openGraph: {
        type: 'website',
        url: 'https://usfinnexus.com/calculators/mortgage-payoff',
        title: 'Extra Mortgage Payment Calculator: Payoff & Interest Saved',
        description: 'Estimate how extra principal payments change your mortgage payoff date and total interest.',
    images: [{ url: 'https://usfinnexus.com/images/og/mortgage-payoff.webp', width: 1200, height: 630, alt: 'Extra Mortgage Payment Calculator' }],},
    twitter: {
        card: 'summary_large_image',
        title: 'Extra Mortgage Payment Calculator: Payoff & Interest Saved',
        description: 'Estimate how extra principal changes your payoff date and total interest.',
        images: ['https://usfinnexus.com/images/og/mortgage-payoff.webp'],
    },
};

export default function MortgagePayoffPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <WebApplicationSchema
                name="Extra Mortgage Payment Calculator"
                description="Model extra mortgage principal payments, payoff timing and estimated interest savings."
                url="https://usfinnexus.com/calculators/mortgage-payoff"
                dateModified="2026-12-10"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/calculators' }, { name: 'Mortgage Payoff', item: '/calculators/mortgage-payoff' }]} />
            <PayoffClient />
            <CalculatorGuide slug="mortgage-payoff" />
            <SemrushIntentSection slug="mortgage-payoff" />

            <article className="prose prose-slate max-w-4xl mx-auto mt-12">
                <h2>How to calculate a faster mortgage payoff</h2>
                <p>
                    Enter the current principal balance, remaining months, note rate and extra principal directly. Monthly, annual and immediate one-time payments are modeled without reducing the original required payment. The extra-payment view compares the scheduled loan with the accelerated plan. Results are estimates; your servicer&apos;s daily interest, payment timing and escrow handling can create small differences.
                </p>
                <h2>Extra-payment scenarios worth comparing</h2>
                <ul>
                    <li><strong>Monthly extra principal:</strong> test $100, $250, $500 or an amount that fits your cash-flow plan.</li>
                    <li><strong>Biweekly equivalent:</strong> compare one additional monthly payment per year with a true servicer-supported biweekly plan.</li>
                    <li><strong>Five-year target:</strong> increase extra principal until the modeled payoff date is about five years earlier.</li>
                    <li><strong>Payoff versus investing:</strong> compare the guaranteed interest avoided with the uncertain, taxable return of an alternative investment.</li>
                </ul>
                <h2>Mortgage prepayment and early repayment calculator</h2>
                <p>
                    Prepayment, early repayment, additional payment and extra principal all describe the same thing: money paid above the scheduled payment that goes straight to principal. Enter a monthly amount, a once-a-year extra payment or a one-time lump sum above, and the calculator shows your new payoff date and the interest you avoid. To repay the whole loan early, ask your servicer for a payoff statement, which adds interest through the payoff date to the remaining balance.
                </p>
                <p>
                    Before you prepay, look at the &quot;Prepayment Penalty&quot; row on page 1 of your Loan Estimate or Closing Disclosure. It says whether the loan has one and, if it does, the maximum amount.
                </p>
                <h2>Before sending extra principal</h2>
                <p>
                    Confirm that your loan has no prepayment penalty, maintain an emergency reserve, and tell the servicer to apply the additional amount to principal. Paying a mortgage by credit card usually adds fees or cash-advance risk and is not the same as making an extra principal payment.
                </p>
                <p>
                    Also compare the <Link href="/calculators/amortization">amortization calculator</Link>, the <Link href="/blog/pay-off-mortgage-early-strategy">mortgage payoff strategy guide</Link>, and the <Link href="/blog/mortgage-recast-vs-refinance">recast-versus-refinance guide</Link> if you want a lower required payment rather than an earlier payoff. See the <a href="https://www.consumerfinance.gov/ask-cfpb/how-does-paying-down-a-mortgage-work-en-1943/">CFPB explanation of principal and interest</a> to understand where your regular payment goes.
                </p>
            </article>
        <ContextualInternalLinks currentSlug="mortgage-payoff" showBlogs showCalculators />
        <CalculatorFAQ faqs={[{question:"Does an extra payment lower my required payment?",answer:"Not automatically. Extra principal generally shortens payoff and reduces interest while the contractual payment remains due. A servicer-approved recast is a different transaction."},{question:"Can I enter a one-time lump sum?",answer:"Yes. This model applies it immediately to principal while keeping the original required payment. An annual extra payment is applied every 12 months."},{question:"Does this include escrow?",answer:"No. Taxes, homeowners insurance and escrow refunds are separate from loan principal and interest. They do not disappear when you make extra principal payments."},{question:"Is this a payoff statement?",answer:"No. Obtain a dated payoff statement from your servicer for daily interest, fees and exact good-through dates before paying the balance in full."},{question:"Should I pay fees for a biweekly program?",answer:"Compare the quoted setup and debit fees with making extra principal yourself. One extra monthly payment per year can be approximated by adding one-twelfth of the monthly P&I each month, without claiming the timing is identical."}]} /><CalculatorBenchmarks slug="mortgage-payoff" /></div>
    );
}
