import CalculatorGuide from '@/components/seo/CalculatorGuide';
import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import nextDynamic from 'next/dynamic';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import RentalPropertySeoContent from './RentalPropertySeoContent';

import RentalPropertyClient from './RentalPropertyClient';
import CalculatorFAQ from '@/components/CalculatorFAQ';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import SemrushIntentSection from '@/components/seo/SemrushIntentSection';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Rental Property Calculator: Cash Flow, Cap Rate & DSCR',
    description: 'Estimate rental cash flow, cap rate, cash-on-cash return, NOI and DSCR against a 1.25x lender guide, with editable vacancy, management and repairs.',

    alternates: { canonical: 'https://usfinnexus.com/calculators/rental-property' },
    openGraph: {
        type: 'website',
        title: 'Rental Property Calculator: Cash Flow, Cap Rate & DSCR',
        description: 'Calculate cash flow, cap rate, and cash-on-cash return for any rental property instantly. Free real estate investment analyzer.',
        url: 'https://usfinnexus.com/calculators/rental-property',
        images: [{ url: 'https://usfinnexus.com/images/og/rental-property.webp', width: 1200, height: 630, alt: 'Rental Property Calculator' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Rental Property Calculator: Cash Flow, Cap Rate & DSCR',
        description: 'Cash flow, cap rate, and cash-on-cash return for any rental property. Free real estate investment calculator.',
        images: ['https://usfinnexus.com/images/og/rental-property.webp'],
    },
};

const RENTAL_FAQS = [
    {
        question: 'What is a good Cap Rate for a rental property?',
        answer: 'There is no universal good cap rate. Compare similar properties using the same assumptions for rent, vacancy, operating expenses and reserves. This calculator divides annual operating income after reserves by the purchase price. It excludes financing.',
    },
    {
        question: 'What is a good Cash-on-Cash Return?',
        answer: 'There is no universal target. This tool divides annual cash flow after principal, interest and reserves by modeled cash invested upfront. The first-year estimate does not include appreciation, income taxes or future rent changes.',
    },
    {
        question: 'How do I estimate CapEx and Maintenance?',
        answer: 'Use separate estimates for routine repairs and major replacements. Start with the age and expected costs of large components, and use quotes or property records where available. A reserve is a planning input, not automatically a current tax deduction.',
    },
    {
        question: 'Should I use a property manager?',
        answer: 'Ask for a written quote. Check whether the percentage applies to collected or scheduled rent and whether leasing, renewals and maintenance coordination cost extra. Enter recurring fees and avoid double-counting costs.',
    }
];

export default function RentalPropertyPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <WebApplicationSchema
                name="Rental Property ROI & Cash Flow Calculator"
                description="Analyze rental property investments instantly. Calculate Cash Flow, Cap Rate, Cash-on-Cash Return, and NOI."
                url="https://usfinnexus.com/calculators/rental-property"
                dateModified="2026-12-10"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/#calculators' }, { name: 'Rental Property Calculator', item: '/calculators/rental-property' }]} />
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-navy-900 mt-4">Rental Property Calculator: Cash Flow, Cap Rate &amp; DSCR</h1>
            <p className="text-xs text-gray-500 mt-1 mb-4">Last reviewed: December 7, 2026</p>
            <RentalPropertyClient />

            <section className="prose prose-slate mx-auto my-8 max-w-3xl">
                <h2>How do HOA dues affect the estimate?</h2>
                <p>On a $300,000 property, $150 in monthly dues reduces modeled monthly cash flow by $150 and annual operating income by $1,800. All else equal, the displayed cap rate falls by 0.60 percentage points. Do not enter a separate assessment again if you already included it elsewhere. This is a cash-flow estimate, not taxable profit; see <a href="https://www.irs.gov/publications/p527">IRS Publication 527</a> for rental expense and improvement rules.</p>
            </section>
            <CalculatorGuide slug="rental-property" />
            <SemrushIntentSection slug="rental-property" />
            <ContextualInternalLinks currentSlug="rental-property" showBlogs showCalculators />
            <CalculatorFAQ faqs={RENTAL_FAQS} title="Rental Property Investment — Frequently Asked Questions" />
        <CalculatorBenchmarks slug="rental-property" /></div>
    );
}
