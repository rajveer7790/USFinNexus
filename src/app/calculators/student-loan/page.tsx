import CalculatorGuide from '@/components/seo/CalculatorGuide';
import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import nextDynamic from 'next/dynamic';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import SemrushIntentSection from '@/components/seo/SemrushIntentSection';
import StudentLoanSeoContent from './StudentLoanSeoContent';
import CalculatorFAQ from '@/components/CalculatorFAQ';
import Link from 'next/link';

import StudentLoanClient from './StudentLoanClient';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Student Loan Calculator: Monthly Payment & Interest',
    description: 'Student loan calculator for monthly payment, total interest and payoff date, with a 10-year payment table and daily interest examples.',
    alternates: { canonical: 'https://usfinnexus.com/calculators/student-loan' },
    openGraph: {
        type: 'website',
        title: 'Student Loan Calculator: Monthly Payment & Interest',
        description: 'See your exact student loan payoff date and how much extra payments save. Free calculator with PDF export.',
        url: 'https://usfinnexus.com/calculators/student-loan',
        images: [{ url: 'https://usfinnexus.com/images/og/student-loan.webp', width: 1200, height: 630, alt: 'Student Loan Calculator' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Student Loan Calculator: Monthly Payment & Interest',
        description: 'When will your student loans be paid off? See how extra payments cut years off your debt.',
        images: ['https://usfinnexus.com/images/og/student-loan.webp'],
    },
};

const STUDENT_LOAN_FAQS = [
    {
        question: 'How exactly do extra payments work?',
        answer: 'When you make an extra payment on a student loan, the entire extra amount goes directly to reducing the principal balance. This bypasses the interest schedule entirely, which means you will pay less total interest over the life of the loan and reach a $0 balance years ahead of schedule.',
    },
    {
        question: 'What is the "advance due date" trap?',
        answer: 'Many student loan servicers will automatically take your extra payment and use it to push your next due date into the future. This does NOT help you pay off the loan faster. You must explicitly tell the servicer to apply the extra funds directly to the principal balance.',
    },
    {
        question: 'Should I refinance my Federal student loans?',
        answer: 'Refinancing to a lower rate can mathematically save you money, but it is incredibly risky if you have Federal loans. By refinancing with a private lender, you permanently lose all federal protections, including Income-Driven Repayment (IDR), forbearance options, and Public Service Loan Forgiveness (PSLF).',
    },
];

export default function StudentLoanPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="Student Loan Payoff Calculator"
                description="Calculate your student loan payoff schedule and see how much interest you save with extra payments."
                url="https://usfinnexus.com/calculators/student-loan"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/#tools' }, { name: 'Student Loan', item: '/calculators/student-loan' }]} />
            <StudentLoanClient />
            <CalculatorGuide slug="student-loan" />
            <SemrushIntentSection slug="student-loan" />
            <p className="mx-auto mt-6 max-w-4xl rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
                Having a servicing problem? Review the <Link className="font-bold text-blue-700 underline" href="/blog/private-student-loan-complaints-2026">2026 CFPB private student loan complaint findings and documentation checklist</Link> before escalating the issue.
            </p>

            <CalculatorFAQ faqs={STUDENT_LOAN_FAQS} title="Student Loans — Frequently Asked Questions" />
        <ContextualInternalLinks currentSlug="student-loan" showBlogs showCalculators />
        <CalculatorBenchmarks slug="student-loan" /></div>
    );
}
