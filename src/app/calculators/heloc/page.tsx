import CalculatorGuide from '@/components/seo/CalculatorGuide';
import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import Link from 'next/link';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import nextDynamic from 'next/dynamic';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import SemrushIntentSection from '@/components/seo/SemrushIntentSection';
import HelocSeoContent from './HelocSeoContent';
import CalculatorFAQ from '@/components/CalculatorFAQ';

import HELOCClient from './HELOCClient';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'HELOC Calculator: Draw and Repayment Payments',
    description: 'Estimate your HELOC limit, compare draw and repayment payments, and test a fixed home equity loan for the same balance.',
    openGraph: {
        type: 'website',
        title: 'HELOC Calculator: Draw and Repayment Payments',
        description: 'Calculate your HELOC payments, available equity, and total interest. Compare draw-period interest-only payments vs full repayment period costs. Free, no signup.',
        url: 'https://usfinnexus.com/calculators/heloc',
        images: [{ url: 'https://usfinnexus.com/images/og/heloc.webp', width: 1200, height: 630, alt: 'HELOC and Home Equity Loan Calculator' }],
    },
    alternates: { canonical: 'https://usfinnexus.com/calculators/heloc' },
    twitter: {
        card: 'summary_large_image',
        title: 'HELOC Calculator: Draw and Repayment Payments',
        description: 'Calculate your HELOC available equity, draw-period payments, and repayment-period costs. Free, no signup.',
        images: ['https://usfinnexus.com/images/og/heloc.webp'],
    },
};

const HELOC_FAQS = [
    {
        question: 'What is the difference between the Draw Period and Repayment Period?',
        answer: 'During the draw period you can usually withdraw up to your available limit. Some plans require only interest while others require principal payments too. In repayment, you generally stop drawing and repay principal and interest. The calculator defaults to a 10-year draw and 20-year repayment; check your contract.',
    },
    {
        question: 'Does a HELOC have a fixed or variable interest rate?',
        answer: 'Many HELOCs have variable rates that track a published index plus a lender margin. The contract controls the index, reset frequency, caps and any fixed-rate options.',
    },
    {
        question: 'What is the prime rate for HELOCs now?',
        answer: 'Most variable HELOCs are priced at the prime rate plus or minus a lender margin. The prime rate rose to 7.25% effective December 9, 2026, after the Federal Reserve raised its target range to 4.00%–4.25%. A HELOC priced at prime plus 1 would then carry about 8.25% until the next change.',
    },
    {
        question: 'What is the payment on a $100,000 home equity loan?',
        answer: 'A home equity loan usually has a fixed rate and a set term. At an illustrative 8.5% fixed rate over 15 years, $100,000 costs about $985 a month and about $77,250 in interest over the life of the loan. A HELOC at a similar rate would cost about $708 a month interest-only during the draw period.',
    },
    {
        question: 'Is a HELOC or a home equity loan better?',
        answer: 'A home equity loan suits a one-time cost you want to repay on a fixed schedule. A HELOC suits costs that come in stages, like a renovation, because you pay interest only on what you draw. The HELOC payment can rise when rates go up or when the draw period ends.',
    },
    {
        question: 'How much of my home equity can I borrow?',
        answer: 'Multiply the home value by the lender’s CLTV cap and subtract all existing liens. At an illustrative 80% cap on a $500,000 home with $300,000 of existing debt, the modeled capacity is $100,000. This is not an approval.',
    },
];

export default function HELOCPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="HELOC & Home Equity Loan Calculator"
                description="Calculate HELOC and home equity loan payments, available equity, and total interest across draw and repayment periods."
                url="https://usfinnexus.com/calculators/heloc"
                dateModified="2026-12-13"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/#calculators' }, { name: 'HELOC Calculator', item: '/calculators/heloc' }]} />
            <HELOCClient />
            <section className="mx-auto my-8 max-w-4xl space-y-3">
                <h2 className="text-2xl font-bold">How much can the payment rise after the draw period?</h2>
                <p>For a $75,000 outstanding balance repaid over 20 years, the estimated monthly principal and interest is $674.79 at 9% or $774.14 at 11%, about $99 more per month. The two rates are illustrations, not offers. Actual payments depend on your rate and contract.</p>
                <p>This tool models an interest-only draw followed by scheduled principal and interest. Some plans require principal during the draw or a balloon repayment when it ends. If the contract says the entire $75,000 comes due at the end of draw, the amortizing monthly estimate does not apply. Review the <a className="underline" href="https://files.consumerfinance.gov/f/documents/cfpb_heloc-booklet-web.pdf_202610.pdf">CFPB HELOC booklet</a> and confirm the end-of-draw terms with the lender.</p>
            </section>
            <section className="mx-auto my-8 max-w-4xl space-y-3">
                <h2 className="text-2xl font-bold">How to test a variable HELOC rate before you borrow</h2>
                <p>Ask the lender for the index, margin, rate caps and the date any introductory rate ends. Use the balance you expect to owe at the end of the draw period, not the full credit line unless you expect to borrow it all. Run the quoted rate and a higher repayment rate on the same balance to see how much budget room you would need. A variable-rate payment can rise even if you never borrow another dollar. See the <a className="underline" href="https://www.consumerfinance.gov/ask-cfpb/what-is-a-home-equity-line-of-credit-heloc-en-107/">CFPB guide to HELOC repayment</a>.</p>
            </section>
            <CalculatorGuide slug="heloc" />
            <SemrushIntentSection slug="heloc" />

            <p className="mx-auto mt-6 max-w-4xl text-sm text-slate-600">Compare HELOCs with other second-lien options in our <Link className="font-semibold text-blue-700 hover:underline" href="/blog/second-mortgage-guide">second-mortgage guide</Link>.</p>
            <CalculatorFAQ faqs={HELOC_FAQS} title="HELOC — Frequently Asked Questions" />
        <ContextualInternalLinks currentSlug="heloc" showBlogs showCalculators />
        <CalculatorBenchmarks slug="heloc" /></div>
    );
}
