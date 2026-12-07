type ProjectionInput = {
    initialInvestment: number;
    annualContribution: number;
    dividendYield: number;
    annualDividendGrowth: number;
    annualStockAppreciation: number;
    years: number;
    dripEnabled: boolean;
    taxRate: number;
    inTaxAdvantagedAccount: boolean;
};

export function projectDrip(input: ProjectionInput) {
    const bounded = (value: number, min: number, max: number) =>
        Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : min;
    let balance = bounded(input.initialInvestment, 0, 1e12);
    let totalContributions = balance;
    const contribution = bounded(input.annualContribution, 0, 1e12);
    const years = Math.trunc(bounded(input.years, 1, 70));
    let currentYield = bounded(input.dividendYield, 0, 100) / 100;
    const priceMultiplier = 1 + bounded(input.annualStockAppreciation, -99, 100) / 100;
    const dividendMultiplier = 1 + bounded(input.annualDividendGrowth, -100, 100) / 100;
    const dividendTax = input.inTaxAdvantagedAccount ? 0 : bounded(input.taxRate, 0, 100) / 100;
    let grossDividends = 0;
    let finalGrossDividend = 0;
    let netCashReceived = 0;
    const chartData = [{ year: 0, Balance: balance, TotalContributions: totalContributions }];

    for (let year = 1; year <= years; year++) {
        // Annual model: contributions, then dividends and reinvestment, then price change.
        balance += contribution;
        totalContributions += contribution;
        finalGrossDividend = balance * currentYield;
        grossDividends += finalGrossDividend;
        const netDividend = finalGrossDividend * (1 - dividendTax);
        if (input.dripEnabled) balance += netDividend;
        else netCashReceived += netDividend;
        balance *= priceMultiplier;
        currentYield *= dividendMultiplier / priceMultiplier;
        if (![balance, totalContributions, grossDividends, finalGrossDividend, netCashReceived].every(Number.isFinite)) {
            return { available: false as const };
        }
        chartData.push({ year, Balance: balance, TotalContributions: totalContributions });
    }
    return { available: true as const, finalBalance: balance, totalContributions, grossDividends, finalGrossDividend, netCashReceived, chartData };
}
