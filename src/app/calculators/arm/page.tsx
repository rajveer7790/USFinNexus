import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import nextDynamic from 'next/dynamic';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import ArmSeoContent from './ArmSeoContent';

import ArmCalculatorClient from './ArmCalculatorClient';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import SemrushIntentSection from '@/components/seo/SemrushIntentSection';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'ARM Calculator: First Reset and Rate-Cap Stress Test',
    description: 'Estimate an adjustable-rate mortgage’s starting payment, first reset and lifetime-cap stress scenario. See how index, margin and caps affect the estimate.',

    openGraph: {
        type: 'website',
        title: 'ARM Calculator: First Reset and Rate-Cap Stress Test',
        description: 'Estimate starting payments, the first rate reset and a lifetime-cap stress scenario for an adjustable-rate mortgage.',
        url: 'https://usfinnexus.com/calculators/arm',
        images: [{ url: 'https://usfinnexus.com/images/home-hero-v2.png', width: 1200, height: 630, alt: 'ARM Adjustable Rate Mortgage Calculator 2026 - USFinNexus' }],
    },
    alternates: { canonical: 'https://usfinnexus.com/calculators/arm' },
    twitter: {
        card: 'summary_large_image',
        title: 'ARM Calculator: First Reset and Rate-Cap Stress Test',
        description: 'See your worst-case ARM payment, fully-indexed rate, and rate cap scenarios for 5/6, 7/6 ARMs. Free calculator.',
        images: ['https://usfinnexus.com/icon-512.png'],
    },
};

export default function ArmCalculatorPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="ARM Calculator 2026"
                description="Adjustable-rate mortgage calculator for initial payments, a modeled first reset and a lifetime-cap stress scenario."
                url="https://usfinnexus.com/calculators/arm"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/#calculators' }, { name: 'ARM Calculator', item: '/calculators/arm' }]} />
                            <ArmCalculatorClient />
            <SemrushIntentSection slug="arm" />
            <ArmSeoContent />
        <ContextualInternalLinks currentSlug="arm" showBlogs showCalculators />
        <CalculatorBenchmarks slug="arm" /></div>
    );
}
