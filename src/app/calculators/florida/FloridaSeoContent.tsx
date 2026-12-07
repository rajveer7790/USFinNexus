import React from 'react';
import Link from 'next/link';

export default function FloridaSeoContent() {
    return (
        <section className="bg-white border-t border-gray-100 py-10 mt-6">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg prose-blue">
                <h2 className="text-3xl font-black text-navy-900 mb-6">
                    Budgeting for a Florida Mortgage
                </h2>
                <p className="lead text-xl text-gray-600">Estimate your Florida mortgage payment with a property-specific insurance quote, local tax estimate and HOA or condo dues. Wind or flood insurance may need its own budget line.</p>
                <h3 className="text-2xl font-bold mt-10 mb-4 text-navy-800">Before closing: verify wind, flood and condo costs</h3>
                <p>Ask your insurer which wind coverage and deductibles are included, and confirm flood requirements and acceptable policies with the lender. Include any separate premium once, either in the annual insurance field as part of the total or in a separate budget if it will not be escrowed. A $1,200 annual premium adds $100 per month to your housing budget.</p>
                <h3 className="text-2xl font-bold mt-10 mb-4 text-navy-800">After a change in ownership: check reassessment</h3>
                <p>Florida’s <a href="https://www.floridarevenue.com/faq/Pages/FAQDetails.aspx?FAQID=1650&amp;IsDlg=1">Save Our Homes assessment limitation</a> generally limits annual assessed-value growth for an existing homestead to the lower of 3% or CPI growth. The seller’s capped value may reset after an ownership change. Ask the county property appraiser about the next assessment and whether a portability benefit applies; a ZIP default is not a parcel tax quote.</p>

                <h3 className="text-2xl font-bold mt-10 mb-4 text-navy-800">
                    Frequently Asked Questions
                </h3>
                
                <div className="space-y-6 mt-6">
                    <div>
                        <h4 className="text-lg font-bold text-navy-900 mb-2">How should I budget for HOA or condo dues?</h4>
                        <p className="text-gray-600">
                            Enter recurring association dues in the monthly HOA field. A $500 monthly condo fee adds $500 to the housing budget before any separate special assessment. Ask the association about existing or pending assessments, and confirm what the lender will count toward qualification.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold text-navy-900 mb-2">Are there closing costs for buyers in Florida?</h4>
                        <p className="text-gray-600">
                            The Florida Department of Revenue lists a <a href="https://floridarevenue.com/taxes/taxesfees/Pages/doc_stamp.aspx">mortgage documentary stamp tax</a> of $0.35 per $100 or fraction of the secured amount. A separate <a href="https://floridarevenue.com/taxes/taxesfees/Pages/nonrecurring_intangible_tax.aspx">nonrecurring intangible tax</a> can apply at $0.002 per dollar of the taxable amount secured by Florida real estate. On an illustrative $320,000 mortgage fully secured by Florida real estate with no exemptions, those two charges are $1,120 and $640, or $1,760 combined. This does not include deed taxes, other closing charges or monthly expenses. Use the <Link href="/calculators/closing-costs" className="text-blue-600 hover:underline">Closing Costs Calculator</Link> and confirm applicable amounts and who pays with the lender or closing agent.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
