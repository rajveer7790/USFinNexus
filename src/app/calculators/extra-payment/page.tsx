import { DEFAULT_SOCIAL_IMAGE } from '@/lib/social-image';
import CalculatorBenchmarks from '@/components/CalculatorBenchmarks';
import type { Metadata } from 'next';
import Link from 'next/link';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import Breadcrumbs from '@/components/Breadcrumbs';
import CalculatorFAQ from '@/components/CalculatorFAQ';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import MortgageCalculator from '../mortgage/MortgageCalculatorClient';

export const dynamic = 'force-static';
export const revalidate = 86400;
export const metadata: Metadata = {
  title: 'Extra Payment Mortgage Calculator',
  description: 'See how extra monthly mortgage payments can shorten payoff time and reduce interest. Free private calculator with amortization and scenario comparisons.',
  alternates: { canonical: 'https://usfinnexus.com/calculators/extra-payment' },
  openGraph: { type: 'website', title: 'Extra Payment Mortgage Calculator', description: 'Model extra principal payments and mortgage interest savings.', url: 'https://usfinnexus.com/calculators/extra-payment', siteName: 'USFinNexus', images: [DEFAULT_SOCIAL_IMAGE],},
  twitter: { card: 'summary_large_image', title: 'Extra Payment Mortgage Calculator', description: 'Model payoff and interest savings from extra mortgage payments.' },
};
const faqs = [
  { question: 'How much can an extra mortgage payment save?', answer: 'The savings depend on balance, rate, remaining term and the timing of each extra principal payment. Use the amortization and extra-payment tabs with your statement figures.' },
  { question: 'Should extra payments be applied to principal?', answer: 'Ask your servicer to apply additional funds to principal and confirm the transaction posted correctly. A payment marked as “paid ahead” may not reduce principal as expected.' },
  { question: 'Can I make one extra mortgage payment each year?', answer: 'One additional principal-and-interest payment per year can shorten a long loan, but the exact result varies. This calculator models a recurring extra monthly amount and a monthly equivalent for biweekly payments, not a timed annual lump sum.' },
];
export default function ExtraPaymentPage() { return <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6"><WebApplicationSchema name="Extra Payment Mortgage Calculator" description="Model mortgage payoff and interest savings from extra principal payments." url="https://usfinnexus.com/calculators/extra-payment" dateModified="2026-12-06" /><Breadcrumbs items={[{ name: 'Calculators', item: '/calculators' }, { name: 'Extra Payment Mortgage Calculator', item: '/calculators/extra-payment' }]} /><MortgageCalculator initialTab="extra" heading="Extra Payment Mortgage Calculator" intro="Extra principal can reduce future interest and shorten the payoff timeline. Compare the effect of a recurring amount, then check your servicer’s prepayment terms." /><article className="prose prose-slate mx-auto mt-10 max-w-3xl"><h2>Model a realistic strategy</h2><p>Compare two recurring monthly scenarios and check the interest and payoff date for each. The biweekly switch models the monthly equivalent of one additional principal-and-interest payment per year, not your servicer’s exact posting schedule. Check your note and the <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-a-prepayment-penalty-en-1957/">CFPB’s prepayment penalty guidance</a> before sending a large payment.</p><h2>Related planning tools</h2><p>Use the <Link href="/calculators/mortgage">Mortgage Calculator</Link> for a full PITI view and the <Link href="/calculators/debt-payoff">Debt Payoff Calculator</Link> for credit-card or personal-loan balances.</p></article><CalculatorFAQ faqs={faqs} title="Extra Payment FAQs" /><ContextualInternalLinks currentSlug="extra-payment" showBlogs showCalculators /><CalculatorBenchmarks slug="extra-payment" /></div>; }
