import React from 'react';

export default function CaliforniaSeoContent() {
    return (
        <section className="bg-white border-t border-gray-100 py-10 mt-6">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg prose-blue">
                <h2 className="text-3xl font-black text-navy-900 mb-6">
                    Buying a Home in California: Jumbo Loans and Prop 13
                </h2>
                <p className="lead text-xl text-gray-600">
                    Estimate California mortgage payments using your own tax and insurance figures. The calculator does not apply Proposition 13 or decide whether your loan is conforming.
                </p>
                <h3 className="text-2xl font-bold mt-10 mb-4 text-navy-800">Prop 13: Reassessment and local charges</h3>
                <p>
                    A change in ownership generally triggers reassessment at fair market value, subject to exclusions. The base rate is generally 1% of taxable assessed value, plus applicable voter-approved debt; additional assessments may also appear on the bill. The assessed value growth limit is generally 2% per year between reassessment events, not a cap on every charge. Check the <a href="https://www.boe.ca.gov/proptaxes/faqs/changeinownership.htm">California Board of Equalization’s change-in-ownership guidance</a> and ask the county assessor about supplemental bills.
                </p>
                <p>
                    Example: On a $1 million assessment, the 1% base tax alone is $10,000 per year, or about $833 per month. This does not include local charges, exemptions or a supplemental bill.
                </p>
                <h3 className="text-2xl font-bold mt-10 mb-4 text-navy-800">Conforming and jumbo loan limits in 2026 and 2027</h3>
                <p>
                    The national one-unit baseline is $832,750 in 2026 and $855,400 in 2027; the standard high-cost one-unit ceilings are $1,249,125 and $1,283,100, respectively. Compare the amount you intend to borrow with the <a href="https://www.fhfa.gov/data/conforming-loan-limit">FHFA limit for the county and year</a>. Loans over the applicable conforming limit fall outside that program; rate and approval are separate decisions.
                </p>

                <h3 className="text-2xl font-bold mt-10 mb-4 text-navy-800">
                    Frequently Asked Questions
                </h3>
                
                <div className="space-y-6 mt-6">
                    <div>
                        <h4 className="text-lg font-bold text-navy-900 mb-2">What is Mello-Roos?</h4>
                        <p className="text-gray-600">
                            A &quot;Mello-Roos&quot; is a special tax assessment district common in newer California housing developments (built after 1982). If you buy a newer home, you might have to pay a Mello-Roos fee on top of your normal 1% property tax. This repays bonds used to build local infrastructure like schools and roads. Always ask your realtor if the home is in a Mello-Roos district before making an offer.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold text-navy-900 mb-2">How much is earthquake insurance?</h4>
                        <p className="text-gray-600">
                            Standard California homeowners insurance <strong>does not cover earthquake damage</strong>. You must buy a separate policy (often through the California Earthquake Authority). The premiums vary wildly based on proximity to fault lines and the age/construction of the home, but expect it to add $50 to $200+ to your monthly housing costs if you choose to buy it.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
