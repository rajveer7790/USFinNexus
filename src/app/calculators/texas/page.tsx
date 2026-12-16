import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import TexasSeoContent from './TexasSeoContent';

import MortgageCalculator from '../mortgage-calculator/MortgageCalculatorClient';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Texas Mortgage Calculator: Taxes, Insurance & HOA',
    description: 'Estimate Texas principal, interest, property taxes, insurance and HOA fees. Use local tax data and check homestead eligibility separately.',
    alternates: { canonical: 'https://usfinnexus.com/calculators/texas' },
    openGraph: {
        type: 'website',
        title: 'Texas Mortgage Calculator: Taxes, Insurance & HOA',
        description: 'Estimate Texas principal, interest, property taxes, insurance and HOA fees. Use local tax data and check homestead eligibility separately.',
        url: 'https://usfinnexus.com/calculators/texas',
        images: [{ url: 'https://usfinnexus.com/icon-512.png', width: 512, height: 512, alt: 'Texas Mortgage Calculator — USFinNexus' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Texas Mortgage Calculator: Taxes, Insurance & HOA',
        description: 'Estimate Texas principal, interest, property taxes, insurance and HOA fees. Use local tax data and check homestead eligibility separately.',
        images: ['https://usfinnexus.com/icon-512.png'],
    },
};

export default function TexasPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="Texas Mortgage Calculator"
                description="Estimate Texas principal, interest, property taxes, insurance and HOA fees. Use local tax data and check homestead eligibility separately."
                url="https://usfinnexus.com/calculators/texas"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/calculators' }, { name: 'Texas Mortgage', item: '/calculators/texas' }]} />
                <MortgageCalculator initialState="TX" heading="Texas Mortgage Calculator" intro="Model a Texas mortgage using your own tax and insurance assumptions." />
            <TexasSeoContent />
        <ContextualInternalLinks currentSlug="texas" showBlogs showCalculators />
        <CalculatorBenchmarks slug="texas" /></div>
    );
}
