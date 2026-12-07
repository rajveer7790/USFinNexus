import Link from 'next/link';

export default function DripSeoContent() {
    return (
        <article className="prose prose-purple max-w-none mt-12 bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mt-0">How dividend reinvestment changes a portfolio</h2>
            <p>A dividend reinvestment plan, or DRIP, uses your dividends to buy more shares. Those shares can earn future dividends, but payouts and share prices can fall. Check your brokerage’s reinvestment, fractional-share and fee policies.</p>

            <h3>Worked example: reinvest dividends or keep the cash?</h3>
            <p>Start with $10,000 and add $6,000 at the start of each year for 20 years. Assume a 3.5% initial yield, 6% annual dividend growth per share, 5% annual share-price growth and no tax on modeled dividends. Reinvesting projects a portfolio of about <strong>$395,583</strong>. Taking the dividends in cash instead projects about <strong>$234,848 in investments and $83,047 in cash</strong>. Cash earns no interest in this model. These figures illustrate the inputs, not an expected return.</p>

            <h3>When does this tool add contributions and dividends?</h3>
            <p>The annual model adds the contribution first, calculates dividends at the year’s starting yield, then applies the price change to the portfolio, including any reinvested dividends. It adjusts next year’s yield for both dividend growth per share and price change. It does not simulate actual payout dates, trades, fees or inflation.</p>

            <h3>Are reinvested dividends taxable?</h3>
            <p>Reinvesting generally does not change whether a dividend is taxable in a regular brokerage account. Qualified dividends may receive lower federal rates if the requirements are met. The calculator uses one dividend-tax assumption, not your full federal or state tax calculation. It does not model capital gains or taxes on retirement withdrawals. See <a href="https://www.irs.gov/taxtopics/tc404">IRS Topic 404 on dividends</a>.</p>
            <p>Compare <Link href="/blog/dividend-vs-growth-investing-2026">dividend and growth investing</Link> or run a different scenario with the <Link href="/calculators/investment">investment growth calculator</Link>.</p>
        </article>
    );
}
