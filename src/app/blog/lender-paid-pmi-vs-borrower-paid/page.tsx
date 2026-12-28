import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import type { Metadata } from 'next';
import Link from 'next/link';
import AuthorBio, { USFinNexusEditorialTeam } from '@/components/AuthorBio';
import Breadcrumbs from '@/components/Breadcrumbs';
import ArticleSchema from '@/components/ArticleSchema';
import { borrower, lender, premium, requestMonth, automaticMonth, comparison } from './comparison';

const canonical = 'https://usfinnexus.com/blog/lender-paid-pmi-vs-borrower-paid';
const title = 'Lender-Paid vs Borrower-Paid PMI: Which Costs Less?';
const description = 'Compare lender-paid PMI (LPMI) and borrower-paid PMI (BPMI), including monthly payments, 80% and 78% cancellation rules, 5-, 15- and 30-year costs, and 2026 taxes.';
const cfpb = 'https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/';
const fed = 'https://www.federalreserve.gov/frrs/regulations/section-6-disclosure-requirements-for-lender-paid-mortgage-insurance.htm';
const irs = 'https://www.irs.gov/publications/p505';
const loanEstimates = 'https://www.consumerfinance.gov/owning-a-home/compare/compare-loan-estimates/';
const money = (value: number, cents = 0) => value.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: cents, maximumFractionDigits: cents });

export const metadata: Metadata = completeEditorialMetadata({
    title, description,
    alternates: { canonical },
    openGraph: { type: 'article', url: canonical, images: [{ url: 'https://usfinnexus.com/images/home-hero-v2.png', width: 1200, height: 630, alt: 'Mortgage financing' }] },
});

export default function BlogPost() {
    return (
        <>
            <ArticleSchema title={title} description={description} url={canonical} datePublished="2026-05-26" dateModified="2026-12-28" authorName={USFinNexusEditorialTeam.name} keywords={['lender-paid PMI', 'borrower-paid PMI', 'mortgage insurance', 'PMI cancellation']} />
            <div className="max-w-4xl mx-auto px-4 py-7 sm:py-9">
                <Breadcrumbs items={[{ name: 'Blog', item: '/blog' }, { name: 'LPMI vs BPMI', item: '/blog/lender-paid-pmi-vs-borrower-paid' }]} />
                <article className="prose prose-slate prose-lg max-w-none">
                    <header className="mb-8">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 bg-emerald-100 text-emerald-800">Mortgage Strategies</span>
                        <h1 className="text-3xl md:text-5xl font-black mb-4 text-navy-900 leading-tight">{title}</h1>
                        <p className="text-sm text-gray-600">By {USFinNexusEditorialTeam.name} · Updated December 28, 2026</p>
                    </header>
                    <div className="rounded-xl bg-blue-50 border border-blue-200 p-5 sm:p-6 mb-8">
                        <h2 className="text-xl font-bold text-navy-900 mt-0 mb-3">Quick answer</h2>
                        <p className="m-0">Borrower-paid PMI (BPMI) can end when you meet cancellation rules; lender-paid PMI (LPMI) is often built into a higher fixed interest rate. LPMI may cost less over a shorter holding period, but not always. Compare the total cost at your expected sale or payoff date, not just the first monthly bill.</p>
                    </div>
                    <p>Private mortgage insurance protects the lender if a borrower defaults. It is commonly required on conventional loans with less than 20% down. With LPMI, someone other than the borrower pays the insurer directly; the borrower may pay indirectly through the loan price.</p>
                    <h2>Compare the same $380,000 mortgage</h2>
                    <p>Assume a $400,000 home (also its original value), $20,000 down, a 30-year fixed loan and equal upfront fees. These are hypothetical rates and premiums, not current lender offers. Payments below exclude property taxes, homeowners insurance and HOA costs.</p>
                    <div className="not-prose grid sm:grid-cols-2 gap-4 my-6">
                        <section className="rounded-xl bg-slate-50 border border-slate-200 p-5">
                            <h3 className="font-bold text-lg text-navy-900">Borrower-paid PMI · 6.50%</h3>
                            <p className="text-2xl font-bold text-navy-900 mt-3">{money(borrower.payment + premium, 2)}/mo</p>
                            <p className="text-sm mt-2 text-slate-700">{money(borrower.payment, 2)} principal and interest + {money(premium)} PMI. After PMI ends, the loan payment drops to {money(borrower.payment, 2)}.</p>
                        </section>
                        <section className="rounded-xl bg-blue-50 border border-blue-200 p-5">
                            <h3 className="font-bold text-lg text-navy-900">Lender-paid PMI · 6.75%</h3>
                            <p className="text-2xl font-bold text-navy-900 mt-3">{money(lender.payment, 2)}/mo</p>
                            <p className="text-sm mt-2 text-slate-700">Principal and interest only; no separate monthly PMI premium in this example. The fixed contract rate does not fall when you reach 20% equity.</p>
                        </section>
                    </div>
                    <p>LPMI is {money(borrower.payment + premium - lender.payment, 2)} cheaper per month while the separate PMI premium is charged. After cancellation, BPMI is {money(lender.payment - borrower.payment, 2)} cheaper per month. That difference is principal and interest combined, not pure interest.</p>
                    <h2>When does borrower-paid PMI end?</h2>
                    <p>For many covered conventional mortgages, the Homeowners Protection Act permits a request once the loan is scheduled to reach 80% of its original value, or earlier after extra principal payments. Cancellation requires conditions such as a written request, good payment history, current payments, no junior liens and evidence the property has not lost value, as applicable. For a purchase, original value is generally the lower of the original appraisal and purchase price.</p>
                    <ul>
                        <li><strong>80% request:</strong> payment {requestMonth} (10 years, 4 months), when the scheduled balance first falls below $320,000.</li>
                        <li><strong>78% automatic termination:</strong> payment {automaticMonth} (11 years, 3 months), when the scheduled balance first falls below $312,000, provided payments are current.</li>
                    </ul>
                    <p>The actual dates are on your PMI disclosure. A covered loan also generally has a midpoint termination rule; high-risk or excluded mortgages and FHA/VA programs have different rules. Refer to the <a href={cfpb}>CFPB cancellation guide</a> and your servicer. Lender-paid PMI is not subject to those borrower-paid cancellation rights; see the <a href={fed}>federal LPMI disclosure requirements</a>.</p>
                    <h2>Which option costs less over 5, 15 or 30 years?</h2>
                    <p>At sale or payoff, the remaining principal must be repaid. For equal original loan balances, compare all installments plus remaining principal minus the original balance, plus any separate PMI. This is equivalent to interest plus monthly premiums. The example assumes 135 actual PMI premiums are paid, no extra payments, and no refinancing, tax or time-value effects.</p>
                    <div className="not-prose overflow-x-auto rounded-xl border border-slate-200 my-6" role="region" aria-label="Mortgage holding-period cost comparison" tabIndex={0}>
                        <table className="w-full text-left text-sm min-w-[480px]">
                            <caption className="sr-only">Estimated interest plus separate PMI at payoff, rounded to the nearest dollar</caption>
                            <thead className="bg-slate-100 text-slate-900"><tr>{['Holding period', 'BPMI cost', 'LPMI cost', 'Lower cost'].map(label => <th className="px-4 py-3 font-semibold" scope="col" key={label}>{label}</th>)}</tr></thead>
                            <tbody className="divide-y divide-slate-200">{[60, 180, 360].map(month => {
                                const result = comparison(month);
                                return <tr key={month}><th scope="row" className="px-4 py-4 font-semibold whitespace-nowrap">{month / 12} years</th><td className="px-4 py-4 tabular-nums">{money(result.bpmi)}</td><td className="px-4 py-4 tabular-nums">{money(result.lpmi)}</td><td className="px-4 py-4 font-semibold text-emerald-800">{result.difference > 0 ? 'LPMI' : 'BPMI'} by {money(Math.abs(result.difference))}</td></tr>;
                            })}</tbody>
                        </table>
                    </div>
                    <p className="text-sm text-slate-600">This is nonprincipal cost, not the total amount of cash paid or an APR calculation. Differences are calculated before rounding. Actual premium billing may end before or after the modeled month.</p>
                    <p>Even at year 15, LPMI is still less expensive in this illustration. With 135 premiums, BPMI first becomes less expensive at payoff after payment 301 (25 years, 1 month). If cancellation succeeds after 124 premiums, that crossover is payment 264 (22 years) and BPMI saves {money(-comparison(360, requestMonth).difference)} at maturity instead. A different rate spread, premium, fee or earlier cancellation can change the answer.</p>
                    <h2>How to decide using real lender quotes</h2>
                    <ol>
                        <li>Request written Loan Estimates for the same loan amount, term, down payment and rate-lock period. Compare interest rates, APR, points, lender credits and insurance separately.</li>
                        <li>Ask the lender or servicer when the BPMI premium can end, the requirements to cancel and any upfront insurance cost. For covered LPMI loans, ask for the required generic 10-year cost-and-benefit comparison as well. Do not assume appreciation or refinancing will happen.</li>
                        <li>Compare interest, premiums and loan costs at your likely holding period. A smaller initial monthly payment may help the budget, but it does not guarantee approval or lower total cost.</li>
                    </ol>
                    <p>Use the <a href={loanEstimates}>CFPB Loan Estimate comparison guide</a> and our <Link href="/calculators/mortgage-calculator">mortgage calculator</Link> to compare principal, interest and amortization balances. Check the actual PMI disclosure and add premiums and fees separately for the comparison above.</p>
                    <h2>Is PMI tax deductible in 2026?</h2>
                    <p>Potentially. <a href={irs}>IRS Publication 505</a> confirms that eligible qualified mortgage insurance premiums can again be treated as itemized deductions beginning in tax year 2026, subject to acquisition-debt, qualifying residence and applicable income limits. Mortgage interest is governed by its own deduction rules. There is no separate or guaranteed 100% deduction just because the lender-paid premium is priced into the interest rate.</p>
                    <p>Check the applicable 2026 Schedule A instructions and your Form 1098 before filing. See <Link href="/blog/homeowner-tax-deductions-2026">2026 homeowner tax deductions</Link> and <Link href="/blog/form-1098-mortgage-interest-statement-mismatch-2026">how to check your Form 1098</Link>. Ask a tax professional about your eligibility; the table does not assume any tax savings.</p>
                    <ContextualInternalLinks currentSlug="lender-paid-pmi-vs-borrower-paid" />
                    <section className="mt-10 border-t border-gray-200 pt-6 not-prose">
                        <h2 className="text-xl font-bold mb-3">Official sources</h2>
                        <ul className="list-disc pl-6 space-y-2 text-sm">
                            <li><a href={cfpb} className="text-blue-700 underline">CFPB: PMI removal rules</a></li>
                            <li><a href={fed} className="text-blue-700 underline">Federal Reserve: lender-paid insurance disclosures</a></li>
                            <li><a href={loanEstimates} className="text-blue-700 underline">CFPB: comparing loan estimates</a></li>
                            <li><a href={irs} className="text-blue-700 underline">IRS Publication 505 (2026)</a></li>
                        </ul>
                    </section>
                </article>
                <div className="mt-16"><AuthorBio author={USFinNexusEditorialTeam} /></div>
            </div>
        </>
    );
}
