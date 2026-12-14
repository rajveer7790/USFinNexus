import CalculatorGuide from '@/components/seo/CalculatorGuide';
import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import nextDynamic from 'next/dynamic';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import DtiSeoContentV2 from './DtiSeoContentV2';

import DtiClient from './DtiClient';
import CalculatorFAQ from '@/components/CalculatorFAQ';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import SemrushIntentSection from '@/components/seo/SemrushIntentSection';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'DTI Calculator 2027: Debt-to-Income Ratio for Mortgages',
    description: 'Calculate front-end and back-end debt-to-income ratios and see how they compare with conventional 28/36, FHA 31/43 and VA 41% guides. Free, no login.',
    alternates: { canonical: '/calculators/dti' },
    openGraph: {
        type: 'website',
        title: 'DTI Calculator 2027: Debt-to-Income Ratio for Mortgages',
        description: 'Calculate DTI and understand how lenders may use debt-to-income ratios in mortgage underwriting.',
        url: 'https://usfinnexus.com/calculators/dti',
        images: [{ url: 'https://usfinnexus.com/images/og/dti.webp', width: 1200, height: 630, alt: 'Debt-to-Income Ratio Calculator' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'DTI Calculator 2027: Debt-to-Income Ratio for Mortgages',
        description: 'Calculate your debt-to-income ratio and compare planning benchmarks.',
        images: ['https://usfinnexus.com/images/og/dti.webp'],
    },
};

const DTI_FAQS = [
    {
        question: 'What is a debt-to-income ratio?',
        answer: 'DTI is recurring monthly debt divided by gross monthly income. It is one factor lenders may consider when evaluating mortgage ability to repay.',
    },
    {
        question: 'Does the CFPB General Qualified Mortgage rule cap DTI at 43%?',
        answer: 'No. The CFPB replaced the former fixed 43% DTI limit in the General Qualified Mortgage definition with price-based thresholds. Specific mortgage programs, automated underwriting systems and lenders can still apply their own DTI requirements.',
    },
    {
        question: 'What is a good DTI ratio?',
        answer: 'For a mortgage, A 36% total-debt ratio is a budgeting reference, not an approval threshold. A St. Louis Fed analysis published in June 2026 found mortgage denial rates stayed around 8% to 10% for DTIs between 20% and 50%, then jumped above 50%. No single ratio guarantees approval.',
    },
    {
        question: 'What is the maximum DTI for a mortgage?',
        answer: 'It depends on the loan. Fannie Mae’s standard maximum is 50% through Desktop Underwriter. For manual underwriting, its standard maximum is 36%, rising to 45% only when its eligibility matrix permits it. Its Selling Guide lists transaction-specific exceptions. FHA uses 31% housing and 43% total as manual benchmarks, and allows higher ratios with compensating factors. VA uses 41% as a guide alongside residual income.',
    },
    {
        question: 'What debt should I include in this calculator?',
        answer: 'For a planning estimate, include recurring required debt payments such as auto loans, student loans and minimum revolving-debt payments. Mortgage underwriting rules can count some obligations differently, so a lender-calculated DTI may differ.',
    },
    {
        question: 'How can I lower my DTI?',
        answer: 'Reducing recurring debt payments or increasing documented gross income can lower DTI. Before changing debt or credit specifically to qualify for a mortgage, consider discussing the timing with your lender because underwriting and credit effects vary.',
    },
];

export default function DtiPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="Debt-to-Income Ratio Calculator"
                description="Calculate recurring monthly debt as a percentage of gross monthly income."
                url="https://usfinnexus.com/calculators/dti"
                dateModified="2026-12-14"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/calculators' }, { name: 'Debt-to-Income Ratio Calculator', item: '/calculators/dti' }]} />
            <p className="text-xs text-gray-500 mt-1 mb-4">Reviewed December 14, 2026 &middot; Fannie Mae, FHA and CFPB rules checked</p>
            <div className="pt-8"><DtiClient /></div>
            <CalculatorGuide slug="dti" />
            <SemrushIntentSection slug="dti" />
            <DtiSeoContentV2 />
            <CalculatorFAQ faqs={DTI_FAQS} title="Debt-to-Income Ratio Calculator FAQs" />
        <ContextualInternalLinks currentSlug="dti" showBlogs showCalculators />
        <CalculatorBenchmarks slug="dti" /></div>
    );
}
