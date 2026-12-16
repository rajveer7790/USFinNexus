import Link from 'next/link';
import AffordabilityClient from './AffordabilityClient';
import CalculatorFAQ from '@/components/CalculatorFAQ';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';

export default function SalaryScenarioPage({ amount }: { amount: number }) {
  const n = amount.toLocaleString('en-US');
  const usd = (v: number) => '$' + Math.round(v).toLocaleString('en-US');
  const grossMonthly = amount / 12;
  const exampleDebts = 500;
  const housingBudget = Math.min(grossMonthly * 0.28, grossMonthly * 0.36 - exampleDebts);
  const profile = amount <= 75000
    ? { label: 'Entry and mid-career planning', detail: 'At this income, recurring debts, a down payment and local taxes can move the payment range quickly. Test a lower-debt case before using the upper scenario.' }
    : amount <= 120000
      ? { label: 'Mid-career planning', detail: 'At this income, compare the payment with savings goals, childcare or other recurring obligations before treating the upper scenario as a target.' }
      : amount <= 150000
        ? { label: 'Higher-income planning', detail: 'At this income, taxes, insurance, HOA dues and the down payment can matter as much as the headline salary. Model the full housing payment.' }
        : { label: 'High-income planning', detail: 'At this income, a larger payment may qualify on paper while still competing with taxes, investments, reserves and other long-term goals.' };
  const faqs = [
    { question: `How much house can I afford on $${n} in 2026?`, answer: 'It depends on debts, down payment, rate, taxes, insurance and reserves. Use this as a planning scenario, then confirm with a lender.' },
    { question: 'Is the salary before or after taxes?', answer: 'The calculator uses gross monthly income before taxes for DTI-style planning. Your household budget should also consider take-home pay.' },
    { question: 'How much income do I need for a larger house?', answer: 'Estimate the full monthly payment on your target home, add other debt payments, and divide by your chosen budget share as a planning check. A lender can calculate qualifying income separately.' },
  ];
  return <div className="mx-auto max-w-7xl px-4 py-8"><header className="mx-auto mb-8 max-w-4xl"><p className="text-sm font-black uppercase tracking-[0.2em] text-blue-700">Updated December 6, 2026 · {profile.label}</p><h1 className="mt-3 text-4xl font-black">How Much House Can I Afford on ${n}?</h1><p className="mt-4 text-xl text-slate-600"><strong>Quick answer:</strong> At {usd(grossMonthly)} gross per month, a 28% housing and 36% total-debt illustration with {usd(exampleDebts)} in monthly debts leaves about <strong>{usd(housingBudget)} per month for housing</strong>. This is a starting budget, not a maximum house price or approval.</p><p className="mt-3 text-base text-slate-600">{profile.detail}</p></header><AffordabilityClient initialMonthlyIncome={amount / 12} showHeading={false}/><article className="prose prose-slate mx-auto mt-10 max-w-3xl"><h2>How the {usd(housingBudget)} example works</h2>
    <p>Take the smaller of {usd(grossMonthly * 0.28)} (28% for housing) and {usd(grossMonthly * 0.36 - exampleDebts)} (36% for housing and other monthly debt, minus the {usd(exampleDebts)} already committed). These are illustrative budgeting ratios, not lender rules. From that housing budget, subtract taxes, homeowners insurance, mortgage insurance, and HOA dues if applicable before treating the remainder as principal and interest.</p>
    <p>Test the same budget against your take-home pay and what you want to keep for <Link href="/blog/mortgage-cash-reserves-after-closing-2026">cash reserves after closing</Link>. The <a href="https://www.consumerfinance.gov/owning-a-home/prepare/figure-out-how-much-you-want-to-spend/">CFPB housing budget guide</a> shows which costs to include.</p><h2>Use this salary scenario carefully</h2><p>The interactive tool converts each budget into an estimated price using your down payment, rate and housing costs. The modeled payment can land below the full budget. For example, a fixed down payment can stay at the 80% loan-to-value boundary if a higher purchase price would trigger the tool’s illustrative mortgage insurance and exceed the budget. The 43% total-debt scenario is a separate stretch estimate, not a lender limit. Compare the result with the <Link href="/calculators/mortgage-calculator">Mortgage Calculator</Link> and <Link href="/calculators/dti">DTI Calculator</Link>, while keeping cash reserves for maintenance and irregular costs.</p><p>For a side-by-side view, return to <Link href="/calculators/affordability/by-salary">the salary comparison table</Link> and test a nearby income. Your lender may count income and obligations differently.</p></article><CalculatorFAQ faqs={faqs} title="Salary Affordability FAQs"/><ContextualInternalLinks currentSlug={`affordability-salary-${amount}`} showBlogs showCalculators/></div>;
}
