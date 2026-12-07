import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import nextDynamic from 'next/dynamic';
import CalculatorSkeleton from '@/components/ui/CalculatorSkeleton';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import BudgetSeoContent from './BudgetSeoContent';
import CalculatorFAQ from '@/components/CalculatorFAQ';

import BudgetClient from './BudgetClient';

export const dynamic = 'force-static';
export const revalidate = 86400;

export const metadata: Metadata = {
    title: 'Budget Calculator 2026 - 50/30/20 Rule Planner',
    description:
        'Plan your monthly budget using the 50/30/20 rule. See where your money goes across needs, wants, and savings. Free budget planner, no signup required.',
    openGraph: {
        type: 'website',
        title: '50/30/20 Budget Calculator 2026',
        description: 'Free monthly budget planner using the 50/30/20 rule. Categorize your spending across needs, wants, and savings. Find opportunities to save more. No signup.',
        url: 'https://usfinnexus.com/calculators/budget',
        images: [{ url: 'https://usfinnexus.com/images/home-hero-v2.png', width: 1200, height: 630, alt: '50/30/20 Budget Calculator 2026 - USFinNexus' }],
    },
    alternates: { canonical: 'https://usfinnexus.com/calculators/budget' },
    twitter: {
        card: 'summary_large_image',
        title: 'Budget Calculator 2026 — 50/30/20 Rule Planner',
        description: 'Plan your monthly budget with the 50/30/20 rule. See needs, wants, and savings split instantly. Free budget planner.',
        images: ['https://usfinnexus.com/icon-512.png'],
    },
};

const BUDGET_FAQS = [
    {
        question: 'What is the 50/30/20 rule?',
        answer: 'The 50/30/20 rule is a massively popular budgeting framework that divides your after-tax income into three buckets: 50% for absolute needs (housing, groceries, utilities), 30% for wants (dining out, entertainment, shopping), and 20% dedicated entirely to savings and debt payoff.',
    },
    {
        question: 'Do I use my gross income or net income for the 50/30/20 rule?',
        answer: 'For a cash-flow budget, use take-home deposits and leave payroll deductions out of your expense buckets. To compare after-tax income including payroll benefits or retirement savings, add those deductions back to income and enter them once in their matching buckets. Do not add back income taxes.',
    },
    {
        question: 'Does paying off a credit card count as a Need or Savings?',
        answer: 'Making the absolute minimum payment required by the bank counts as a 50% "Need" because it prevents you from defaulting. However, any extra money you throw at the debt to destroy the principal balance counts as a 20% "Savings" action.',
    },
    {
        question: 'What if my rent is more than 50% of my income?',
        answer: 'Start with actual essential bills and required minimums. You can reduce flexible spending, adjust the savings target temporarily, or change the plan as costs or income change. The 50/30/20 shares are a guide, not a requirement.',
    },
];

export default function BudgetPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <WebApplicationSchema
                name="50/30/20 Budget Calculator 2026"
                description="Free monthly budget planner using the 50/30/20 rule. Categorize spending and find savings opportunities."
                url="https://usfinnexus.com/calculators/budget"
                dateModified="2026-12-06"
            />
            <Breadcrumbs items={[{ name: 'Calculators', item: '/#calculators' }, { name: 'Budget Planner', item: '/calculators/budget' }]} />
            <BudgetClient />
            <BudgetSeoContent />
            <CalculatorFAQ faqs={BUDGET_FAQS} title="Budget Planner — Frequently Asked Questions" />
        <ContextualInternalLinks currentSlug="budget" showBlogs showCalculators />
        <CalculatorBenchmarks slug="budget" /></div>
    );
}
