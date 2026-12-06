import Link from 'next/link';
import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import nextDynamic from 'next/dynamic';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import IncomeTaxSeoContent from './IncomeTaxSeoContent';
import CalculatorFAQ from '@/components/CalculatorFAQ';
import SemrushIntentSection from '@/components/seo/SemrushIntentSection';

import IncomeTaxClient from './IncomeTaxClient';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: "Federal Income Tax Calculator: 2026 and 2027 | Free Tool",
    description: 'Estimate 2026 or 2027 U.S. federal income tax using official IRS tax brackets and standard deductions. Includes marginal rate, effective rate and an employee FICA estimate.',
    alternates: { canonical: '/calculators/income-tax' },
    openGraph: {
        type: 'website',
        title: 'Federal Income Tax Calculator: 2026 and 2027',
        description: 'Estimate 2026 or 2027 federal income tax with official IRS brackets and standard deductions.',
        url: 'https://usfinnexus.com/calculators/income-tax',
        images: [{ url: 'https://usfinnexus.com/icon-512.png', width: 512, height: 512, alt: 'Federal Income Tax Calculator: 2026 and 2027' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Federal Income Tax Calculator: 2026 and 2027',
        description: 'Estimate 2026 or 2027 federal income tax with official IRS brackets and standard deductions.',
        images: ['https://usfinnexus.com/icon-512.png'],
    },
};

const INCOME_TAX_FAQS = [
    {
        question: 'What are the federal income tax rates for 2026?',
        answer: 'For tax year 2026, the seven individual federal income tax rates remain 10%, 12%, 22%, 24%, 32%, 35% and 37%. Tax brackets are progressive, so each rate applies only to the portion of taxable income inside that bracket.',
    },
    {
        question: 'What is the 2026 standard deduction?',
        answer: 'For tax year 2026, the standard deduction is $16,100 for single filers, $32,200 for married couples filing jointly, and $24,150 for heads of household. These amounts come from IRS Revenue Procedure 2025-32.',
    },
    {
        question: 'Did the individual TCJA tax rates expire in 2026?',
        answer: 'No. Legislation enacted in 2025 made the individual rate structure permanent. For 2026 the rates remain 10%, 12%, 22%, 24%, 32%, 35% and 37%, subject to the 2026 inflation-adjusted bracket thresholds.',
    },
    {
        question: 'What is the difference between marginal and effective tax rates?',
        answer: 'Your marginal rate is the rate applied to your next dollar of taxable income. Your effective federal income-tax rate is total federal income tax divided by gross income in this calculator. Because the U.S. system is progressive, the effective rate is usually lower than the marginal rate.',
    },
    {
        question: 'Does this calculator include self-employment tax and tax credits?',
        answer: 'No. The tool is a simplified federal estimate for wage-like income. It does not model self-employment tax, tax credits, AMT, NIIT, state or local taxes, or every payroll adjustment. Use official IRS resources or a qualified tax professional for filing decisions.',
    },
];

export default function IncomeTaxPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="Federal Income Tax Calculator: 2026 and 2027"
                description="Estimate 2026 or 2027 federal income tax using official IRS brackets and standard deductions."
                url="https://usfinnexus.com/calculators/income-tax"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/calculators' }, { name: 'Income Tax Calculator', item: '/calculators/income-tax' }]} />
            <IncomeTaxClient />
            <p className="mx-auto my-5 max-w-4xl text-sm">The selected tax year determines the brackets and deduction, not the filing date. The 2027 standard deduction is $16,600 single, $33,200 joint or $24,925 head of household. See <a className="underline" href="https://www.irs.gov/pub/irs-drop/rp-26-35.pdf">IRS Revenue Procedure 2026-35</a> and the <a className="underline" href="https://www.ssa.gov/cola/factsheets/2027.html">SSA wage-base table</a>.</p>
            <p className="mx-auto my-4 max-w-4xl text-sm">For tax year 2027 details and examples, see the <Link className="underline" href="/blog/federal-tax-brackets-standard-deduction-2027">2027 federal brackets and standard deduction guide</Link>.</p>
            <IncomeTaxSeoContent />
            <SemrushIntentSection slug="income-tax" />
            <CalculatorFAQ faqs={INCOME_TAX_FAQS} title="Federal Income Tax Calculator: 2026 and 2027 FAQs" />
        <ContextualInternalLinks currentSlug="income-tax" showBlogs showCalculators />
        <CalculatorBenchmarks slug="income-tax" /></div>
    );
}
