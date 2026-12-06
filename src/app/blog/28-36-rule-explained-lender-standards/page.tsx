import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Target, AlertCircle, Percent, DollarSign, Calculator, LineChart, FileCheck } from 'lucide-react';
import AuthorBio, { USFinNexusEditorialTeam } from '@/components/AuthorBio';
import Breadcrumbs from '@/components/Breadcrumbs';
import ArticleSchema from '@/components/ArticleSchema';

export const metadata: Metadata = completeEditorialMetadata({
    title: "The 28/36 Mortgage Rule: Budget and DTI Examples",
    description: 'Use the 28/36 rule to estimate a housing budget, see how existing debt changes the result, and learn why lender DTI limits vary.',
    alternates: { canonical: 'https://usfinnexus.com/blog/28-36-rule-explained-lender-standards' },
    openGraph: {
        type: 'article',
        title: 'The 28/36 Mortgage Rule: Budget and DTI Examples',
        description: 'See two worked home-budget cases and distinguish the 28/36 planning rule from mortgage underwriting.',
        url: 'https://usfinnexus.com/blog/28-36-rule-explained-lender-standards',
        siteName: 'USFinNexus',
        images: [{ url: 'https://usfinnexus.com/icon-512.png', width: 512, height: 512, alt: '28/36 Mortgage Rule' }]
    }
});

export default function BlogPost() {
    return (
        <>
        <ArticleSchema
            title="The 28/36 Mortgage Rule: Budget and DTI Examples"
            description="Use the 28/36 rule to estimate a housing budget, see how existing debt changes the result, and learn why lender DTI limits vary."
            url="https://usfinnexus.com/blog/28-36-rule-explained-lender-standards"
            datePublished="2026-05-26"
            dateModified="2026-12-06"
            authorName="USFinNexus Editorial Team"
            keywords={['28/36 Rule', 'Mortgage Approval', 'DTI', '2026']}
        />
        <div className="max-w-4xl mx-auto px-4 py-7 sm:py-9">
            <Breadcrumbs items={[{ name: 'Blog', item: '/blog' }, { name: 'The 28/36 Rule Explained', item: '/blog/28-36-rule-explained-lender-standards' }]} />
            <article className="prose prose-slate max-w-none">

            <header className="mb-10">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-4" style={{ background: 'rgba(234, 179, 8, 0.12)', color: '#ca8a04' }}>
                    Mortgage Qualification
                </span>
                <h1 className="text-3xl md:text-5xl font-black mb-6 leading-tight" style={{ color: 'var(--color-text)' }}>
                    The 28/36 Mortgage Rule: Budget and DTI Examples
                </h1>
                <div className="flex flex-wrap items-center gap-3 text-sm font-medium" style={{ color: 'var(--color-text-muted)' }}>
                    <span>By {USFinNexusEditorialTeam.name}</span>
                    <span>·</span>
                    <span>May 26, 2026</span>
                    <span>·</span>
                    <span>8 min read</span>
                </div>
            </header>

            <div className="prose prose-lg max-w-none" style={{ color: 'var(--color-text)' }}>
                <p className="lead text-xl font-medium mb-8" style={{ color: 'var(--color-text-muted)' }}>
                    The <strong>28/36 rule</strong> is a planning benchmark: aim for housing costs at or below 28% of gross monthly income and total scheduled debt payments, including housing, at or below 36%. These percentages are not universal underwriting limits, and passing the benchmark does not guarantee approval.
                </p>

                <p>
                    Use this as a first pass, then test the payment against take-home pay and ask the lender which qualifying income and obligations it counts. The <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/">CFPB&apos;s debt-to-income guide</a> explains why limits vary by loan product and lender.
                </p>

                <h2 className="text-2xl font-bold mt-12 mb-4">How Is the 28/36 DTI Formula Calculated?</h2>
                <p>
                    For this planning calculation, divide the proposed monthly housing payment, or total including other monthly debts, by your <em>gross monthly income</em> before taxes and paycheck deductions. A lender may use a different qualifying income figure if income is variable or not fully documentable.
                </p>

                <div className="grid sm:grid-cols-2 gap-6 my-8 not-prose">
                    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-blue-100 p-2 rounded-lg text-blue-700 font-black text-xl">28%</div>
                            <h3 className="font-bold text-lg m-0">The Front-End Ratio</h3>
                        </div>
                        <p className="text-gray-600 text-sm">
                            Also known as the "Housing Ratio." For the 28% benchmark, use principal, interest, property taxes, insurance, mortgage insurance if applicable, and HOA dues.
                        </p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-red-100 p-2 rounded-lg text-red-700 font-black text-xl">36%</div>
                            <h4 className="font-bold text-lg m-0">The Back-End Ratio</h4>
                        </div>
                        <p className="text-gray-600 text-sm">
                            Also known as the "Total Debt Ratio." For the 36% benchmark, add other scheduled obligations such as car loans, student loans and minimum credit card payments to the proposed housing payment.
                        </p>
                    </div>
                </div>

                <h2 className="text-2xl font-bold mt-12 mb-4">What Does the 28/36 Rule Look Like With Real Numbers?</h2>
                <p>
                    Here are two illustrative planning calculations using the same income and different monthly debts.
                </p>
                <p>
                    <strong>The Borrower Profile:</strong>
                    <br/>Sarah earns a salary of $96,000 per year. She has a $350/month auto loan and pays $150/month toward student loans. She wants to know the maximum mortgage payment she can afford.
                </p>

                <h3 className="text-xl font-bold mt-8 mb-4">Step 1: Calculate Gross Monthly Income</h3>
                <p>
                    $96,000 ÷ 12 months = <strong>$8,000 Gross Monthly Income</strong>.
                </p>

                <h3 className="text-xl font-bold mt-8 mb-4">Step 2: Apply the 28% Front-End Limit</h3>
                <p>
                    $8,000 × 0.28 = <strong>$2,240 Maximum Housing Payment</strong>.
                    <br/><em>Under this benchmark, Sarah budgets up to $2,240 for total housing costs.</em>
                </p>

                <h3 className="text-xl font-bold mt-8 mb-4">Step 3: Apply the 36% Back-End Limit</h3>
                <p>
                    $8,000 × 0.36 = <strong>$2,880 Maximum Total Debt</strong>.
                    <br/>Sarah’s total debt budget under the benchmark is $2,880. Subtract her existing non-housing debts (Car: $350 + Student Loan: $150 = $500).
                    <br/>$2,880 - $500 existing debt = <strong>$2,380 Adjusted Housing Payment</strong>.
                </p>

                <div className="card p-6 mb-8 border-l-4 border-yellow-500 bg-yellow-50">
                    <div className="flex gap-4">
                        <AlertCircle className="w-6 h-6 shrink-0 text-yellow-600 mt-1" />
                        <div>
                            <h3 className="font-bold mb-2">Use the lower number for this planning rule</h3>
                            <p className="text-sm m-0 text-gray-700">
                                To stay within both benchmarks, use the lower number. In Sarah’s example that is <strong>$2,240</strong>, not a lender approval or guaranteed spending limit.
                            </p>
                        </div>
                    </div>
                </div>

                <h2 className="text-2xl font-bold mt-12 mb-4">What if You Have Heavy Debt?</h2>
                <p>
                    Now suppose Sarah has the same $8,000 gross monthly income but owes $1,200 a month on other debts.
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-8">
                    <li>28% Front-End Limit = $2,240.</li>
                    <li>36% Back-End Limit = $2,880.</li>
                    <li>Subtract $1,200 existing debt = <strong>$1,680 Adjusted Housing Limit</strong>.</li>
                </ul>
                <p>
                    The planning budget falls to <strong>$1,680</strong> because the total-debt benchmark is now lower. Compare the two cases before deciding how much cash to keep for closing and emergencies.
                </p>
                <div className="overflow-x-auto"><table><caption>Same $8,000 monthly income, two debt scenarios</caption><thead><tr><th scope="col">Other monthly debt</th><th scope="col">28% housing benchmark</th><th scope="col">36% less other debt</th><th scope="col">Housing budget under both</th></tr></thead><tbody>
                <tr><th scope="row">$500</th><td>$2,240</td><td>$2,380</td><td>$2,240</td></tr>
                <tr><th scope="row">$1,200</th><td>$2,240</td><td>$1,680</td><td>$1,680</td></tr>
                </tbody></table></div>

                <h2 className="text-2xl font-bold mt-12 mb-4">Is the 28/36 Rule a Strict Law? (The Exceptions)</h2>
                <p>
                    No. <a href="https://selling-guide.fanniemae.com/sel/b3-6-02/debt-income-ratios">Fannie Mae’s published guidance</a> distinguishes its manual underwriting limit (normally 36%, with eligible exceptions up to 45%) from its Desktop Underwriter limit (50% for the applicable loan casefiles). These are total-DTI ceilings or eligibility rules for specific files, not proof that a borrower at those levels qualifies. Other programs and lenders may apply different standards.
                </p>
                <p>
                    The <a href="https://www.consumerfinance.gov/rules-policy/final-rules/qualified-mortgage-definition-under-truth-lending-act-regulation-z-general-qm-loan-definition/">CFPB’s General Qualified Mortgage rule</a> replaced the former fixed 43% threshold with price-based criteria. Lenders still have to consider ability to repay. Do not use a loan program’s cap as your spending target.
                </p>

                <h2 className="text-2xl font-bold mt-12 mb-4">Why the Rule Exists (And Why You Should Follow It)</h2>
                <p>
                    Just because a lender will approve you at a 45% DTI does not mean you should take the loan. Lenders calculate your ratios using your <em>Gross</em> income, but you pay your mortgage with your <em>Net</em> (take-home) pay.
                </p>
                <p>
                    For example, $3,600 of total debt on $8,000 gross income is 45% DTI. If take-home pay is $5,500, those debt payments consume about 65% of it before groceries, utilities or savings. That is the share for all debt, not just housing.
                </p>

                <hr className="my-10 border-gray-200" />

                <div className="card p-6 sm:p-10 text-center bg-gradient-to-br from-navy-900 to-blue-900 text-white rounded-3xl shadow-xl">
                    <Target className="w-12 h-12 mx-auto text-blue-300 mb-4" />
                    <h3 className="text-2xl font-bold mb-3 text-white">Estimate Your Debt-to-Income Ratio</h3>
                    <p className="text-blue-100 mb-8 max-w-xl mx-auto">
                        Use your proposed housing payment, income and other debts to estimate both ratios. The result is a planning tool, not a loan decision or purchase-price limit.
                    </p>
                    <Link href="/calculators/dti" className="inline-block bg-white text-navy-900 font-bold py-4 px-8 rounded-full hover:bg-gray-100 transition-colors shadow-lg">
                        Calculate My 28/36 Ratios
                    </Link>
                </div>


                <hr className="my-12 border-gray-200" />

                <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 my-10 shadow-sm">
                    <h2 className="text-3xl font-black mb-6 text-slate-900">Advanced Strategies to Improve Your DTI Before Applying</h2>
                    <p className="text-lg text-slate-700 mb-6">
                        If your Debt-to-Income ratio is above a planning benchmark, do not assume automatic denial. Ask the lender which obligations and income were counted, then consider legitimate ways to reduce required payments, document eligible income or adjust the purchase budget.
                    </p>

                    <h3 className="text-2xl font-bold mt-8 mb-4 text-slate-800">1. Ask how short-term installments are counted</h3>
                    <p className="text-slate-700 mb-4"><a href="https://selling-guide.fanniemae.com/sel/b3-6-05/monthly-debt-obligations">Fannie Mae’s monthly debt policy</a> generally includes installment debt with more than ten remaining payments, and shorter debts can still count if the payment is significant. Leases follow their own rules. Ask before paying down a loan: an extra principal payment does not automatically change its payment schedule or its treatment.</p>
                    <h3 className="text-2xl font-bold mt-8 mb-4 text-slate-800">2. Compare total cost before restructuring debt</h3>
                    <p className="text-slate-700 mb-4">A consolidation offer may lower the required monthly payment but extend the term or add fees. New borrowing can also change mortgage underwriting. Get the lender’s treatment in writing before opening a new account near closing.</p>

                    <h3 className="text-2xl font-bold mt-8 mb-4 text-slate-800">3. Adding a Co-Borrower (Non-Occupant)</h3>
                    <p className="text-slate-700 mb-4">
                        Some programs permit non-occupant co-borrowers under specific rules. The 28/36 calculation does not establish whether your program accepts one.
                    </p>
                    <p className="text-slate-700 mb-4">
                        Where allowed, ask the lender which qualifying income and existing obligations it will include for each borrower. Adding a borrower can raise or lower the calculated ratio, and the parties generally assume repayment obligations.
                    </p>

                    <h3 className="text-2xl font-bold mt-8 mb-4 text-slate-800">Frequently Asked Questions</h3>
                    <div className="space-y-6 mt-6">
                        <div className="bg-white p-5 rounded-xl border border-slate-200">
                            <h4 className="font-bold text-lg mb-2">Does my spouse's debt count if they are not on the loan?</h4>
                            <p className="text-slate-600">It depends on your state and the loan type. In "Community Property" states, FHA and VA loans require the lender to include your non-borrowing spouse's debts in your DTI ratio. Conventional loans generally do not.</p>
                        </div>
                        <div className="bg-white p-5 rounded-xl border border-slate-200">
                            <h4 className="font-bold text-lg mb-2">How is variable income (bonuses, commissions) calculated?</h4>
                            <p className="text-slate-600">The required history and averaging method depend on the program and income type. Ask what documentation is needed and whether the lender will count that income before you set your budget.</p>
                        </div>
                        <div className="bg-white p-5 rounded-xl border border-slate-200">
                            <h4 className="font-bold text-lg mb-2">Do utilities and groceries count toward the 36%?</h4>
                            <p className="text-slate-600">Ordinary groceries and utility bills are not part of this debt-payment benchmark. Mortgage underwriting can count obligations that do not appear on a credit report, so ask what is included. Budget living expenses separately.</p>
                        </div>
                    </div>
                </div>


                <hr className="my-12 border-gray-200" />



                <AuthorBio author={USFinNexusEditorialTeam} updatedDate="December 6, 2026" />
            </div>
            <ContextualInternalLinks currentSlug="28-36-rule-explained-lender-standards" />


                <section className="mt-10 border-t border-gray-200 pt-6 not-prose">
                    <h2 className="text-xl font-bold mb-3">Sources and further reading</h2>
                    <ul className="list-disc pl-6 space-y-2 text-sm">
                    <li><a href="https://www.consumerfinance.gov/owning-a-home/" target="_blank" rel="noopener noreferrer">Consumer Financial Protection Bureau, owning a home</a></li>
                    <li><a href="https://www.hud.gov/buying" target="_blank" rel="noopener noreferrer">HUD, buying a home</a></li>
                    </ul>
                </section>
</article>
        </div>


        </>
    );
}
