import React from 'react';

export default function TexasSeoContent() {
    return (
        <section className="bg-white border-t border-gray-100 py-10 mt-6">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg prose-blue">
                <h2 className="text-3xl font-black text-navy-900 mb-6">
                    Buying a Home in Texas: The Property Tax Catch
                </h2>
                <p className="lead text-xl text-gray-600">Enter a property-specific tax estimate and insurance quote to see how they change the Texas monthly payment. This tool does not apply a homestead exemption automatically.</p>
                <h3 className="text-2xl font-bold mt-10 mb-4 text-navy-800">How do local property taxes affect your payment?</h3>
                <p>Use the current appraisal and rates from the taxing jurisdictions. As an illustration, a $500,000 taxable value at a combined 2.2% rate works out to $11,000 annually, or about $917 monthly. That is a hypothetical rate, not a Travis County quote or a statewide standard.</p>
                <h3 className="text-2xl font-bold mt-10 mb-4 text-navy-800">When does the Texas homestead appraisal cap apply?</h3>
                <p>The <a href="https://comptroller.texas.gov/taxes/property-tax/appraisal-tax-limitations.php">Texas Comptroller’s appraisal-cap guidance</a> explains when the limit begins and ends. The 10% limitation applies to eligible appraised values, with new improvements treated separately. It is not a cap on the entire tax bill, and a buyer should not assume the seller’s capped value or exemption will continue.</p>

                <h3 className="text-2xl font-bold mt-10 mb-4 text-navy-800">
                    Frequently Asked Questions
                </h3>
                
                <div className="space-y-6 mt-6">
                    <div>
                        <h4 className="text-lg font-bold text-navy-900 mb-2">Are Texas property taxes paid monthly or yearly?</h4>
                        <p className="text-gray-600">
                            Property tax is billed annually. If your loan has an escrow account, your servicer generally collects estimated taxes with the monthly payment and pays the bill when due. Without escrow, set aside funds and pay the collector directly.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold text-navy-900 mb-2">Why are Texas closing costs slightly different?</h4>
                        <p className="text-gray-600">
                            Texas regulates the basic title insurance premium by the amount of coverage. Who pays can be negotiated, and other settlement fees can differ. Review the <a href="https://www.tdi.texas.gov/title/titlefaqs.html">Texas Department of Insurance guide</a> before comparing quotes.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
