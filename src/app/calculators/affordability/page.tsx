import CalculatorGuide from '@/components/seo/CalculatorGuide';
import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PMMS } from '@/lib/market-data';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import nextDynamic from 'next/dynamic';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import AffordabilitySeoContentV2 from './AffordabilitySeoContentV2';

import AffordabilityClient from './AffordabilityClient';
import CalculatorFAQ from '@/components/CalculatorFAQ';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import SemrushIntentSection from '@/components/seo/SemrushIntentSection';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'How Much House Can I Afford? 2027 Calculator',
    description: 'Estimate a home price from income, monthly debts, down payment, mortgage rate, taxes, insurance and HOA costs. Compare payment scenarios; this is not a lender preapproval.',
    alternates: { canonical: '/calculators/affordability' },
    openGraph: {
        type: 'website',
        title: 'How Much House Can I Afford? 2027 Calculator',
        description: 'Estimate a home price from income, monthly debts, down payment, mortgage rate, taxes, insurance and HOA costs. Compare payment scenarios; this is not a lender preapproval.',
        url: 'https://usfinnexus.com/calculators/affordability',
        images: [{ url: 'https://usfinnexus.com/images/og/affordability.webp', width: 1200, height: 630, alt: 'Home Affordability Calculator' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'How Much House Can I Afford? 2027 Calculator',
        description: 'Estimate a home price from income, monthly debts, down payment, mortgage rate, taxes, insurance and HOA costs. Compare payment scenarios; this is not a lender preapproval.',
        images: ['https://usfinnexus.com/images/og/affordability.webp'],
    },
};

const AFFORDABILITY_FAQS = [
    {
        question: 'How does a home affordability calculator work?',
        answer: 'It combines gross income, recurring debt, a proposed housing-payment share, down payment, mortgage rate, loan term, property taxes and other assumptions to estimate a home-price range. It is a planning estimate, not a lender preapproval.',
    },
    {
        question: 'How much house can I afford on a $100,000 salary?',
        answer: 'Using the 28% rule, $100,000 a year allows about $2,333 a month for housing. If taxes and insurance take about $500 of that, the remaining $1,833 supports a loan of about $269,820 at 7.21%, Freddie Mac’s December 24, 2026 average. With 10% down, that is a home price near $299,800. Lower debts or a larger down payment raise the range.',
    },
    {
        question: 'What does the typical home cost now?',
        answer: 'The National Association of REALTORS® reported a median existing-home price of $409,400 for November 2026. For illustration, 9% down leaves a $372,554 loan balance. Principal and interest at Freddie Mac’s December 24, 2026 average rate of 7.21% would be about $2,531 a month before taxes and insurance.',
    },
    {
        question: 'Is 43% DTI the current CFPB Qualified Mortgage maximum?',
        answer: 'No. The CFPB removed the former fixed 43% DTI limit from the General Qualified Mortgage definition and replaced it with price-based thresholds. Specific loan programs, automated underwriting systems and lenders can use different DTI requirements.',
    },
    {
        question: 'Why does this calculator show 28% and 43%?',
        answer: 'They are familiar planning reference points. The 28% output models a more conservative housing-cost share and the 43% output models a higher total-debt scenario. Neither percentage guarantees mortgage approval or defines a universal current lending limit.',
    },
    {
        question: 'Does a larger down payment increase affordability?',
        answer: 'A larger down payment generally reduces the amount financed and the monthly principal-and-interest payment for the same home price. It can also affect mortgage-insurance costs. The actual effect depends on the loan program, rate, taxes, insurance and other factors.',
    },
    {
        question: 'What should I include in recurring monthly debt?',
        answer: 'For a planning estimate, include required recurring obligations such as auto loans, student loans and minimum revolving-debt payments. Mortgage underwriting can count certain obligations and income differently, so a lender-calculated DTI can differ from this tool.',
    },
];

export default function AffordabilityPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="Home Affordability Calculator"
                description="Estimate a home-price range using income, recurring debt, down payment, mortgage rate and housing-cost assumptions."
                url="https://usfinnexus.com/calculators/affordability"
                dateModified="2026-12-30"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/calculators' }, { name: 'Home Affordability Calculator', item: '/calculators/affordability' }]} />
            <p className="text-xs text-gray-500 mt-1 mb-4">Reviewed December 30, 2026 &middot; 28% and 43% are planning scenarios, not universal approval limits</p>
            <AffordabilityClient />
            {(() => {
                const r = PMMS.thirtyYear / 1200, n = 360, ti = 500;
                const fmt = (v: number) => `$${(Math.round(v / 1000) * 1000).toLocaleString('en-US')}`;
                const rows = [50000, 60000, 75000, 100000, 120000, 140000, 150000, 200000].map(income => {
                    const piti = income / 12 * 0.28;
                    const loan = Math.max(0, piti - ti) * (1 - Math.pow(1 + r, -n)) / r;
                    return { income, piti, loan, price: loan / 0.9 };
                });
                return (
                    <section className="mx-auto my-6 max-w-3xl rounded-xl border border-slate-200 p-3 sm:p-5" aria-labelledby="max-mortgage-income">
                        <h2 id="max-mortgage-income" className="text-lg font-semibold">How much house can I afford based on income? Maximum mortgage by salary</h2>
                        <p className="mt-1 text-sm text-slate-600">Using the 28% front-end guide, a {PMMS.thirtyYear}% 30-year fixed rate (Freddie Mac average, {PMMS.label}), $500 a month for property tax and insurance, 10% down and no other debts. Car, student or card payments lower these figures through the 36% back-end limit; use the calculator above for your own numbers.</p>
                        <div className="mt-3 overflow-x-auto"><table className="w-full text-xs sm:text-sm tabular-nums whitespace-nowrap"><thead><tr className="text-left"><th className="py-1 pr-2">Salary</th><th className="py-1 pr-2">28% of income</th><th className="py-1 pr-2">Max loan</th><th className="py-1">Home price</th></tr></thead>
                            <tbody>{rows.map(x => <tr key={x.income} className="border-t"><td className="py-1 pr-2">${x.income.toLocaleString('en-US')}</td><td className="py-1 pr-2">${Math.round(x.piti).toLocaleString('en-US')}</td><td className="py-1 pr-2">{fmt(x.loan)}</td><td className="py-1">{fmt(x.price)}</td></tr>)}</tbody></table></div>
                        <p className="mt-2 text-xs text-slate-500">Lenders decide how much home you can qualify for using your full debt-to-income ratio, credit and reserves; FHA and VA programs allow higher ratios than 28/36.</p>
                    </section>
                );
            })()}
            <section className="mx-auto my-6 max-w-3xl rounded-xl border border-slate-200 p-5" aria-labelledby="salary-examples-heading">
                <h2 id="salary-examples-heading" className="text-lg font-semibold">Explore affordability by salary</h2>
                <p className="mt-1 text-sm text-slate-600">Compare sample budgets for common income levels. Results also depend on monthly debts, down payment, rates, taxes and insurance.</p>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    {[
                        [60000, '$60,000'], [75000, '$75,000'], [100000, '$100,000'],
                        [120000, '$120,000'], [150000, '$150,000'], [200000, '$200,000'],
                    ].map(([amount, label]) => (
                        <li key={amount}><Link href={`/calculators/affordability/salary-${amount}`} className="text-blue-700 underline">{label} salary scenario</Link></li>
                    ))}
                </ul>
                <p className="mt-3 text-sm text-slate-600">See all examples in the <Link href="/calculators/affordability/by-salary" className="text-blue-700 underline">affordability by salary hub</Link>.</p>
            </section>
            <CalculatorGuide slug="affordability" />
            <p className="mx-auto my-5 max-w-3xl px-4 text-xs leading-5 text-slate-500">Rate reference: <a className="underline" href="https://www.freddiemac.com/pmms/archive">Freddie Mac PMMS, December 24, 2026</a>. Median-price reference: <a className="underline" href="https://www.nar.realtor/newsroom/existing-home-sales-decreased-6-2-percent-in-november">NAR November 2026 existing-home sales report, published December 9, 2026</a>. These national references do not replace a property-specific quote or lender review.</p>
            <SemrushIntentSection slug="affordability" />
            <AffordabilitySeoContentV2 />
            <CalculatorFAQ faqs={AFFORDABILITY_FAQS} title="Home Affordability Calculator FAQs" />
        <ContextualInternalLinks currentSlug="affordability" showBlogs showCalculators />
        <CalculatorBenchmarks slug="affordability" /></div>
    );
}
