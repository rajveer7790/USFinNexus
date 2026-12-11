import React from 'react';
import Link from 'next/link';

export default function CryptoTaxSeoContent() {
    return (
        <article className="prose prose-orange max-w-none mt-12 bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mt-0">How Cryptocurrency is Taxed in the US</h2>
            <p className="text-gray-600">
                In the United States, the IRS treats cryptocurrency as <strong>property</strong>, not currency, for tax purposes. A sale, exchange or purchase made with crypto generally realizes a gain or loss if the asset is held for investment. A reportable disposition does not always result in tax. Our free Crypto Tax Estimator helps you calculate your potential federal tax liability.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mt-8">What is a Taxable Event in Crypto?</h3>
            <p className="text-gray-600">Common reportable dispositions include:</p>
            <ul className="list-disc pl-6 text-gray-600 mt-2 space-y-2">
                <li><strong>Sell crypto for fiat currency</strong> (like USD).</li>
                <li><strong>Trade one crypto for another crypto</strong> (e.g., trading Bitcoin for Ethereum). Reconcile the U.S. dollar value and adjusted basis even if you did not cash out to a bank account.</li>
                <li><strong>Use crypto to buy goods or services.</strong> If you buy a coffee with Bitcoin, you technically "sold" the Bitcoin to buy the coffee, which may produce a gain or a loss.</li>
            </ul>

            <p>Example: $800 of net short-term gains and $300 of net long-term losses leave $500 of net short-term gains before considering other return items. Enter gains and losses, not gross proceeds. Moving assets between your own wallets generally is not a sale. See the <a href="https://www.irs.gov/filing/digital-assets">IRS digital assets guide</a>.</p>
            <h3 className="text-xl font-semibold text-gray-800 mt-8">Short-Term vs. Long-Term Capital Gains</h3>
            <p className="text-gray-600">The length of time you hold your cryptocurrency dictates your tax rate:</p>

            <div className="bg-orange-50 border-l-4 border-orange-500 p-4 mt-4">
                <h4 className="font-semibold text-orange-900 m-0">Short-Term Capital Gains (Held One Year or Less)</h4>
                <p className="text-orange-800 text-sm mt-1 mb-0">
                    If you hold a coin for one year or less before selling or trading it, any profit is taxed at your <strong>ordinary income tax rate</strong>. This is the same rate applied to your day job\'s salary and can be as high as 37%.
                </p>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mt-4">
                <h4 className="font-semibold text-blue-900 m-0">Long-Term Capital Gains (Held More Than 1 Year)</h4>
                <p className="text-blue-800 text-sm mt-1 mb-0">
                    If you hold a coin for over a year, you are rewarded with significantly lower tax rates. Depending on your total income, your long-term capital gains tax rate will be 0%, 15%, or 20%.
                </p>
            </div>

            <h3 className="text-xl font-semibold text-gray-800 mt-8">2026 vs. 2027 long-term capital gains brackets</h3>
                <div className="overflow-x-auto"><table className="min-w-full text-sm"><caption className="text-left text-xs text-gray-500">Taxable income ceilings for the 0% and 15% rates; 20% applies above the 15% ceiling</caption><thead><tr><th className="text-left p-2">Filing status</th><th className="text-left p-2">2026: 0% up to</th><th className="text-left p-2">2026: 15% up to</th><th className="text-left p-2">2027: 0% up to</th><th className="text-left p-2">2027: 15% up to</th></tr></thead><tbody>
                <tr className="border-t"><td className="p-2">Single</td><td className="p-2">$49,450</td><td className="p-2">$545,500</td><td className="p-2">$51,050</td><td className="p-2">$563,200</td></tr>
                <tr className="border-t"><td className="p-2">Married filing jointly</td><td className="p-2">$98,900</td><td className="p-2">$613,700</td><td className="p-2">$102,100</td><td className="p-2">$633,600</td></tr>
                <tr className="border-t"><td className="p-2">Head of household</td><td className="p-2">$66,200</td><td className="p-2">$579,600</td><td className="p-2">$68,350</td><td className="p-2">$598,400</td></tr>
                <tr className="border-t"><td className="p-2">Married filing separately</td><td className="p-2">$49,450</td><td className="p-2">$306,850</td><td className="p-2">$51,050</td><td className="p-2">$316,800</td></tr>
                </tbody></table></div>
                <p>Short-term gains (assets held one year or less) are taxed at ordinary rates from 10% to 37%. The 3.8% Net Investment Income Tax applies to the smaller of net investment income or MAGI above $200,000 (single or head of household), $250,000 (joint) or $125,000 (separate); those thresholds are not indexed for inflation. Example: a single filer with $180,000 of MAGI before a $70,000 long-term gain owes NIIT on $50,000, or $1,900. 2027 figures come from IRS Rev. Proc. 2026-35; see the <Link href="/blog/capital-gains-tax-brackets-2027">2027 capital gains guide</Link>.</p>
                <h3 className="text-xl font-semibold text-gray-800 mt-8">2026 reporting, basis and additional tax</h3><p>Form 1099-DA reporting can involve different gross-proceeds and covered-asset basis rules depending on acquisition and transaction dates. A broker form does not establish that all basis is known, and transferred assets can require your own records. Reconcile transaction history, wallet transfers, fees and holding periods. Moving assets between accounts you own is generally not a taxable disposition, but digital assets used or withheld to pay the transfer fee can have separate tax consequences. See the <a href="https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-digital-asset-transactions">IRS digital-asset FAQ</a>. See <a href="https://www.irs.gov/businesses/small-businesses-self-employed/digital-assets">IRS digital-asset guidance</a> and <a href="https://www.irs.gov/newsroom/questions-and-answers-on-the-net-investment-income-tax">IRS NIIT thresholds</a>. This estimator uses the lesser of modeled investment gains or MAGI excess for NIIT; other investment income and loss carryovers are excluded.</p><h3 className="text-xl font-semibold text-gray-800 mt-8">Tax-Loss Harvesting</h3>
            <p className="text-gray-600">
                If you sell cryptocurrency for a loss, you can use those losses to offset your gains. If your total losses exceed your total gains for the year, you can use up to $3,000 ($1,500 if married filing separately) of the remaining loss to offset your ordinary income (like your salary). Unused losses may carry forward. Check <a href="https://www.irs.gov/taxtopics/tc409">IRS Topic 409</a> for the deduction and carryover rules. Report taxable transactions even if you do not receive a <a href="https://www.irs.gov/businesses/understanding-your-form-1099-da">Form 1099-DA</a>; compare reported proceeds and basis with your own records.
            </p>
        </article>
    );
}
