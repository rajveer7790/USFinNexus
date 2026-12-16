import React from 'react';
import Link from 'next/link';

export default function DownPaymentSeoContent() {
    return (
        <section className="bg-white border-t border-gray-100 py-10 mt-6">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg prose-blue">
                <h2 className="text-3xl font-black text-navy-900 mb-6">
                    Do You Need 20% Down to Buy a House?
                </h2>
                <p className="lead text-xl text-gray-600">
                    No. Some loans allow less than 20% down, but eligibility and mortgage insurance vary. Use this tool to set a savings target, not to check whether you qualify. See the <a href="https://www.consumerfinance.gov/owning-a-home/prepare/determine-your-down-payment/">CFPB down-payment guide</a>.
                </p>
                <h3>Examples by loan type</h3>
                <ul>
                    <li><strong>VA and USDA:</strong> Zero-down options may be available if you, the property and the loan qualify.</li>
                    <li><strong>Conventional:</strong> Some programs allow 3% down. Many low-down-payment conventional loans require private mortgage insurance.</li>
                    <li><strong>FHA:</strong> Some borrowers qualify for 3.5% down. The minimum depends on credit and program rules.</li>
                </ul>

                <h3 className="text-2xl font-bold mt-10 mb-4 text-navy-800">
                    The Cost of Putting Down Less Than 20% (PMI)
                </h3>
                <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 my-6">
                    <p className="mb-0 text-navy-900 font-medium">
                        If you put down less than 20% on a conventional loan, you may pay <strong>Private Mortgage Insurance (PMI)</strong>. This fee protects the lender in case you default on the loan. Your lender can provide your specific cost.
                    </p>
                </div>
                <p>
                    A larger down payment reduces what you borrow, but waiting has costs too. Use the <Link href="/calculators/mortgage-calculator">mortgage calculator</Link> to compare estimated monthly payments and check your lender’s Loan Estimate for the actual insurance charge.
                </p>

                <h3 className="text-2xl font-bold mt-10 mb-4 text-navy-800">
                    Don&apos;t Forget About Closing Costs
                </h3>
                <p>
                    Your down payment is not the only cash you need on closing day. You must also pay &quot;Closing Costs&quot;-the massive bundle of fees for appraisals, taxes, title insurance, and lender underwriting.
                </p>
                <p>
                    On a $400,000 home, a 5% down payment is $20,000. At $5,000 saved and $1,000 a month with 0% APY, it takes 15 months to reach that target. A separate 2–5% planning allowance for closing costs is $8,000–$20,000, giving a combined budget of $28,000–$40,000 before credits and deposits. Use the <Link href="/calculators/closing-costs">closing costs calculator</Link> to itemize that estimate.
                </p>

                <h3 className="text-2xl font-bold mt-10 mb-4 text-navy-800">
                    Frequently Asked Questions
                </h3>
                
                <div className="space-y-6 mt-6">
                    <div>
                        <h4 className="text-lg font-bold text-navy-900 mb-2">Can I use gift money for a down payment?</h4>
                        <p className="text-gray-600">
                            Depending on the loan, eligible gifts may cover part or all of the down payment. Ask your lender about donor, documentation and minimum borrower contribution rules. See our <Link href="/blog/gifted-down-payment-rules-documentation">gifted down payment guide</Link>.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold text-navy-900 mb-2">What happens when I hit 20% equity?</h4>
                        <p className="text-gray-600">
                            For many conventional loans, you may request borrower-paid PMI cancellation at 80% of original value if you meet the conditions. Generally it terminates on the scheduled 78% date if payments are current. See the <a href="https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/">CFPB PMI guide</a>. FHA and VA loans have separate rules.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
