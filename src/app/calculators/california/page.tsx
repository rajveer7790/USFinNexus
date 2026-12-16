import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import CaliforniaSeoContent from './CaliforniaSeoContent';
import SemrushIntentSection from '@/components/seo/SemrushIntentSection';

import MortgageCalculator from '../mortgage-calculator/MortgageCalculatorClient';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'California Mortgage Calculator: Prop 13 & Taxes',
    description: 'Estimate California mortgage PITI with editable property tax, insurance and HOA inputs. Check Prop 13 reassessment and county loan limits separately.',
    alternates: { canonical: 'https://usfinnexus.com/calculators/california' },
    openGraph: {
        type: 'website',
        title: 'California Mortgage Calculator: Prop 13 & Taxes',
        description: 'Estimate California mortgage PITI with editable property tax, insurance and HOA inputs. Check Prop 13 reassessment and county loan limits separately.',
        url: 'https://usfinnexus.com/calculators/california',
        images: [{ url: 'https://usfinnexus.com/icon-512.png', width: 512, height: 512, alt: 'California Mortgage Calculator — USFinNexus' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'California Mortgage Calculator: Prop 13 & Taxes',
        description: 'Estimate California mortgage PITI with editable property tax, insurance and HOA inputs. Check Prop 13 reassessment and county loan limits separately.',
        images: ['https://usfinnexus.com/icon-512.png'],
    },
};

export default function CaliforniaPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="California Mortgage Calculator"
                description="Estimate California mortgage PITI with editable property tax, insurance and HOA inputs. Check Prop 13 reassessment and county loan limits separately."
                url="https://usfinnexus.com/calculators/california"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/calculators' }, { name: 'California Mortgage', item: '/calculators/california' }]} />
                <MortgageCalculator initialState="CA" heading="California Mortgage Calculator" intro="Model a California mortgage using your own tax and insurance assumptions." />
            <p className="mx-auto my-4 max-w-4xl text-sm">The starting tax input models a 1% general levy on an illustrative purchase assessment: $4,000 a year on $400,000, before voter-approved debt and other parcel charges. It is not the seller’s bill or a parcel quote. Check the county assessor and the <a className="underline" href="https://www.boe.ca.gov/proptaxes/supplemental-assessment/">California BOE guidance on supplemental assessments</a>.</p>
            <CaliforniaSeoContent />
            <SemrushIntentSection slug="california" />
        <ContextualInternalLinks currentSlug="california" showBlogs showCalculators />
        <CalculatorBenchmarks slug="california" /></div>
    );
}
