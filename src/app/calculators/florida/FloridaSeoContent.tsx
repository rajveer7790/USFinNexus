import React from 'react';
import Link from 'next/link';

export default function FloridaSeoContent() {
    return (
        <section className="bg-white border-t border-gray-100 py-10 mt-6">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg prose-blue">
                <h2 className="text-3xl font-black text-navy-900 mb-6">
                    Buying in Florida: The Insurance Crisis and HOAs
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
                        <h4 className="text-lg font-bold text-navy-900 mb-2">Can I afford these sky-high HOA fees?</h4>
                        <p className="text-gray-600">
                            Florida is famous for massive gated communities and condo associations. You must manually input the expected &quot;HOA Fee /mo&quot; into our calculator. Remember, mortgage lenders strictly include HOA fees when calculating your Debt-to-Income (DTI) ratio. A $500/month condo fee will severely reduce the maximum purchase price you qualify for.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold text-navy-900 mb-2">Are there closing costs for buyers in Florida?</h4>
                        <p className="text-gray-600">
                            Yes. Most prominently, Florida charges a Documentary Stamp Tax (&quot;Doc Stamps&quot;) on mortgages. It is calculated at $0.35 per $100 of the mortgage amount. Check out our <Link href="/calculators/closing-costs" className="text-blue-600 hover:underline">Closing Costs Calculator</Link> to estimate cash needed at closing, then confirm it with your lender.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
