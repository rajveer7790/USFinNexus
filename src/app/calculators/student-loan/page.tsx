import CalculatorGuide from '@/components/seo/CalculatorGuide';
import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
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
    title: 'Student Loan Calculator 2026-27: Payment at 6.52%-9.07%',
    description: 'Calculate federal student loan payments with 2026-27 rates (6.52% undergrad, 8.07% grad, 9.07% PLUS), total interest, extra payments and payoff date.',
    alternates: { canonical: 'https://usfinnexus.com/calculators/student-loan' },
    openGraph: {
        type: 'website',
        title: 'Student Loan Calculator 2026-27: Payment at 6.52%-9.07%',
        description: 'Estimate your payoff date and how extra payments can affect total interest.',
        url: 'https://usfinnexus.com/calculators/student-loan',
        images: [{ url: 'https://usfinnexus.com/images/og/student-loan.webp', width: 1200, height: 630, alt: 'Student Loan Calculator' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Student Loan Calculator 2026-27: Payment at 6.52%-9.07%',
        description: 'When will your student loans be paid off? See how extra payments cut years off your debt.',
        images: ['https://usfinnexus.com/images/og/student-loan.webp'],
    },
};

const STUDENT_LOAN_FAQS = [
    {
        question: 'How exactly do extra payments work?',
        answer: 'Payments typically cover accrued interest before reducing principal. Check how your servicer applies extra funds and whether you can direct them to a specific loan. Paying down principal sooner can reduce future interest.',
    },
    {
        question: 'Does an advanced due date tell me how my payment was allocated?',
        answer: 'No. An advanced due date tells you when your next bill is due, not how much principal fell. Ask your servicer for its allocation rules, check the statement and keep paying on your planned schedule if you want faster payoff.',
    },
    {
        question: 'Should I refinance my Federal student loans?',
        answer: 'Compare both the rate and the protections you would give up. Refinancing federal loans into private loans removes access to federal income-driven repayment and forgiveness programs for the refinanced balance.',
    },
];

export default function StudentLoanPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="Student Loan Payoff Calculator"
                description="Calculate your student loan payoff schedule and see how much interest you save with extra payments."
                url="https://usfinnexus.com/calculators/student-loan"
                dateModified="2026-12-10"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/#tools' }, { name: 'Student Loan', item: '/calculators/student-loan' }]} />
            <StudentLoanClient />
            <StudentLoanSeoContent />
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
