import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import FloridaSeoContent from './FloridaSeoContent';

import MortgageCalculator from '../mortgage-calculator/MortgageCalculatorClient';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Florida Mortgage Calculator: Insurance & Taxes',
    description: 'Estimate Florida mortgage payments with editable property taxes, insurance and HOA costs. Verify wind and flood coverage separately.',
    alternates: { canonical: 'https://usfinnexus.com/calculators/florida' },
    openGraph: {
        type: 'website',
        title: 'Florida Mortgage Calculator: Insurance & Taxes',
        description: 'Estimate Florida mortgage payments with editable property taxes, insurance and HOA costs. Verify wind and flood coverage separately.',
        url: 'https://usfinnexus.com/calculators/florida',
        images: [{ url: 'https://usfinnexus.com/icon-512.png', width: 512, height: 512, alt: 'Florida Mortgage Calculator — USFinNexus' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Florida Mortgage Calculator: Insurance & Taxes',
        description: 'Estimate Florida mortgage payments with editable property taxes, insurance and HOA costs. Verify wind and flood coverage separately.',
        images: ['https://usfinnexus.com/icon-512.png'],
    },
};

export default function FloridaPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="Florida Mortgage Calculator"
                description="Estimate Florida mortgage payments with editable property taxes, insurance and HOA costs. Verify wind and flood coverage separately."
                url="https://usfinnexus.com/calculators/florida"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/calculators' }, { name: 'Florida Mortgage', item: '/calculators/florida' }]} />
                <MortgageCalculator initialState="FL" heading="Florida Mortgage Calculator" intro="Model a Florida mortgage using your own tax and insurance assumptions." />
            <FloridaSeoContent />
        <ContextualInternalLinks currentSlug="florida" showBlogs showCalculators />
        <CalculatorBenchmarks slug="florida" /></div>
    );
}
