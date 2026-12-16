'use client';

import React from 'react';
import Link from 'next/link';

export default function InterestOnlySeoContent() {
    return (
        <section className="bg-white border-t border-gray-100 py-10 mt-6">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg prose-blue">
                <h2 className="text-3xl font-black text-navy-900 mb-6">Compare an interest-only loan with a standard mortgage</h2>
                <p>During the interest-only period, required payments generally cover interest but do not reduce principal. When the interest-only period ends, the remaining balance may have to amortize over fewer years. Depending on your contract, the rate may also change or a balloon payment may be due. This calculator models a constant rate, no optional prepayments and an amortizing repayment phase.</p>
                <h3>Example: $400,000 at the same 6.5% rate</h3>
                <p>For an illustrative 30-year loan, a 10-year interest-only period starts at <strong>$2,166.67</strong> a month. Paying principal and interest over the remaining 20 years raises the modeled payment to <strong>$2,982.29</strong>. A standard 30-year amortizing loan with the same balance and rate costs <strong>$2,528.27</strong> in principal and interest from month one. All three amounts exclude taxes and insurance and are not loan quotes.</p>
                <h3>Check the payment you would owe after the interest-only period</h3>
                <p>Ask the lender for the payment rules after the initial period, including any index, margin, rate caps and balloon. Each interest-only payment leaves the principal unchanged unless you also pay extra principal. A drop in home value can make selling or refinancing harder. The <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-an-interest-only-loan-en-101/">CFPB interest-only loan guide</a> advises borrowers not to assume the property can be sold or the loan refinanced before the payment changes.</p>
                <p>Compare the result with the <Link href="/calculators/mortgage-calculator">standard mortgage calculator</Link>, including local housing costs.</p>
            </div>
        </section>
    );
}
