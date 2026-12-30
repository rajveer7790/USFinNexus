import CalculatorGuide from '@/components/seo/CalculatorGuide';
import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import Link from 'next/link';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import SemrushIntentSection from '@/components/seo/SemrushIntentSection';
import CalculatorFAQ from '@/components/CalculatorFAQ';

import HELOCClient from './HELOCClient';
import HomeEquityPaymentTable from './HomeEquityPaymentTable';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'HELOC & Home Equity Loan Calculator: Monthly Payment',
    description: 'Estimate HELOC payments during the draw and repayment periods, test rate changes, and compare a fixed home equity loan payment and total interest.',
    openGraph: {
        type: 'website',
        title: 'HELOC & Home Equity Loan Calculator: Monthly Payment',
        description: 'Estimate HELOC payments during the draw and repayment periods, test rate changes, and compare a fixed home equity loan payment and total interest.',
        url: 'https://usfinnexus.com/calculators/heloc',
        images: [{ url: 'https://usfinnexus.com/images/og/heloc.webp', width: 1200, height: 630, alt: 'HELOC and Home Equity Loan Calculator' }],
    },
    alternates: { canonical: 'https://usfinnexus.com/calculators/heloc' },
    twitter: {
        card: 'summary_large_image',
        title: 'HELOC & Home Equity Loan Calculator: Monthly Payment',
        description: 'Estimate HELOC payments during the draw and repayment periods, test rate changes, and compare a fixed home equity loan payment and total interest.',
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
        answer: 'Most variable HELOCs are priced at the prime rate plus or minus a lender margin. The prime rate rose from 7.00% to 7.25% effective December 10, 2026, after the Federal Reserve’s December 9 decision took effect. A HELOC priced at prime plus 1 percentage point would then have an 8.25% index-plus-margin rate before any contract-specific caps or other adjustments. See the Federal Reserve’s <a href="https://www.federalreserve.gov/datadownload/Preview.aspx?pi=400&amp;preview=H15%2FH15%2FRIFSPBLP_N.D&amp;rel=H15">H.15 bank prime-rate series</a> and check the index, margin, reset frequency and caps in your HELOC agreement.',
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
    {
        question: 'What is the monthly payment on a 10-year home equity loan?',
        answer: 'At an illustrative 8.5% fixed rate, a 10-year home equity loan costs about $620 a month for $50,000 and about $1,240 a month for $100,000. The 10-year term saves interest compared with 15 years: about $48,780 of interest on $100,000 versus about $77,250. Use the payment table with your quoted rate.',
    },
    {
        question: 'What fees come with a HELOC?',
        answer: 'Common fees include application or origination fees, points, appraisal, title and recording costs to open the line, plus possible annual, transaction, inactivity or early-closure fees. Federal rules require the lender to itemize its fees and estimate third-party fees before you open the plan.',
    },
    {
        question: 'Can I cancel a HELOC after I sign?',
        answer: 'If the HELOC is secured by your principal dwelling, you generally have until midnight of the third business day after opening the plan, receiving the rescission notice and receiving all material disclosures, whichever comes last, to rescind it in writing.',
    },
    {
        question: 'Can a bank freeze or lower my HELOC limit?',
        answer: 'Yes, in specific cases set by Regulation Z, such as a significant decline in your home’s value below the appraised value, a material change in your finances that makes the lender reasonably believe you cannot repay, or a default on a material obligation of the agreement.',
    },
];

export default function HELOCPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="HELOC & Home Equity Loan Calculator"
                description="Calculate HELOC and home equity loan payments, available equity, and total interest across draw and repayment periods."
                url="https://usfinnexus.com/calculators/heloc"
                dateModified="2026-12-30"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/calculators' }, { name: 'HELOC & Home Equity Loan Calculator', item: '/calculators/heloc' }]} />
            <HELOCClient />
            <HomeEquityPaymentTable />
            <section className="mx-auto my-8 max-w-4xl space-y-3">
                <h2 className="text-2xl font-bold">How much can the payment rise after the draw period?</h2>
                <p>For a $75,000 outstanding balance repaid over 20 years, the estimated monthly principal and interest is $674.79 at 9% or $774.14 at 11%, about $99 more per month. The two rates are illustrations, not offers. Actual payments depend on your rate and contract.</p>
                <p>This tool models an interest-only draw followed by scheduled principal and interest. Some plans require principal during the draw or a balloon repayment when it ends. If the contract says the entire $75,000 comes due at the end of draw, the amortizing monthly estimate does not apply. Review the <a className="underline" href="https://files.consumerfinance.gov/f/documents/cfpb_heloc-booklet-web.pdf_202610.pdf">CFPB HELOC booklet</a> and confirm the end-of-draw terms with the lender.</p>
            </section>
            <section className="mx-auto my-8 max-w-4xl space-y-3">
                <h2 className="text-2xl font-bold">How to test a variable HELOC rate before you borrow</h2>
                <p>Ask the lender for the index, margin, rate caps and the date any introductory rate ends. Use the balance you expect to owe at the end of the draw period, not the full credit line unless you expect to borrow it all. Run the quoted rate and a higher repayment rate on the same balance to see how much budget room you would need. A variable-rate payment can rise even if you never borrow another dollar. See the <a className="underline" href="https://www.consumerfinance.gov/ask-cfpb/what-is-a-home-equity-line-of-credit-heloc-en-107/">CFPB guide to HELOC repayment</a>.</p>
            </section>
            <section className="mx-auto my-8 max-w-4xl space-y-3" aria-labelledby="heloc-fees">
                <h2 id="heloc-fees" className="text-2xl font-bold">HELOC closing costs and fees to ask about</h2>
                <p>The payment table leaves out fees, so add them before comparing offers. Federal Regulation Z requires a HELOC lender to itemize its own fees to open, use or maintain the line, with the amount and when each is due, and to give a good-faith estimate of third-party fees to open it (<a className="underline" href="https://www.ecfr.gov/current/title-12/chapter-X/part-1026/subpart-E/section-1026.40">12 CFR 1026.40(d)</a>). Look for:</p>
                <ul className="list-disc space-y-1 pl-6">
                    <li><strong>Opening costs:</strong> application or origination fees, points, appraisal, title search and recording.</li>
                    <li><strong>Ongoing fees:</strong> an annual or membership fee, per-draw transaction fees or inactivity fees.</li>
                    <li><strong>Exit costs:</strong> an early-closure fee, or repayment of closing costs the lender paid if you close the line within a set period.</li>
                    <li><strong>Minimums:</strong> a minimum draw at closing or a minimum outstanding balance, which the lender must disclose.</li>
                </ul>
                <p>A lender that waives closing costs may charge more in another way, such as a higher margin or an early-closure fee, so compare the full agreement, not just the rate.</p>
                <h2 className="pt-4 text-2xl font-bold">Your rights after you open a HELOC</h2>
                <ul className="list-disc space-y-1 pl-6">
                    <li><strong>Three business days to cancel.</strong> When a HELOC is secured by your principal dwelling, you can generally rescind it until midnight of the third business day after opening, receiving the rescission notice and all material disclosures, whichever is last (<a className="underline" href="https://www.ecfr.gov/current/title-12/chapter-X/part-1026/subpart-B/section-1026.15">12 CFR 1026.15</a>).</li>
                    <li><strong>A variable rate must follow a public index</strong> the lender does not control, such as the prime rate.</li>
                    <li><strong>The lender can freeze or cut the line</strong> only in listed situations, including a significant drop in your home’s value below the appraised value, a material change in your finances that makes repayment doubtful, or a default on a material obligation.</li>
                    <li><strong>It can demand full repayment early</strong> only for fraud or material misrepresentation, failure to meet the repayment terms, or action that harms the lender’s security in the home.</li>
                </ul>
            </section>
            <CalculatorGuide slug="heloc" />
            <SemrushIntentSection slug="heloc" />

            <p className="mx-auto mt-6 max-w-4xl text-sm text-slate-600">Compare HELOCs with other second-lien options in our <Link className="font-semibold text-blue-700 hover:underline" href="/blog/second-mortgage-guide">second-mortgage guide</Link>.</p>
            <CalculatorFAQ faqs={HELOC_FAQS} title="HELOC — Frequently Asked Questions" />
        <ContextualInternalLinks currentSlug="heloc" showBlogs showCalculators />
        <CalculatorBenchmarks slug="heloc" /></div>
    );
}
