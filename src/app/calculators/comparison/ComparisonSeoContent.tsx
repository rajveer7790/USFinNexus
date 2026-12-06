import Link from 'next/link';

export default function ComparisonSeoContent() {
    return <section className="prose prose-slate mx-auto my-8 max-w-4xl px-4">
        <h2>What this mortgage comparison includes</h2>
        <p>Compare up to three fixed-rate scenarios by home price, down payment, rate and term. The results show scheduled principal and interest, not cash to close or the total housing payment. This tool does not model ARM resets, mortgage insurance, taxes, insurance, lender fees or discount points.</p>
        <h3>Example: Compare two rates and the price of points separately</h3>
        <p>On the same $320,000 balance and 30-year term, 7.00% costs $2,128.97 a month in principal and interest; 6.50% costs $2,022.62. If the only extra upfront cost for the lower rate is $4,000, the simple $106.35 monthly difference recovers the charge after about 38 payments. This illustration ignores time value and differing remaining balances. Compare the five-year cost and closing charges on the <a href="https://www.consumerfinance.gov/owning-a-home/loan-estimate/">official Loan Estimate</a> and use the <Link href="/calculators/points-buydown">mortgage points calculator</Link> if your lender quotes points.</p>
    </section>;
}
