/** An eligible trade-in tax credit uses vehicle value, not equity. */
export function autoLoanTradeInBreakdown(price: number, down: number, tradeValue: number, payoff: number, taxRate: number, creditApplies: boolean) {
    if (![price, down, tradeValue, payoff, taxRate].every(Number.isFinite)
        || price <= 0 || Math.min(down, tradeValue, payoff, taxRate) < 0 || taxRate > 100) return null;
    const taxableAmount = Math.max(0, price - (creditApplies ? tradeValue : 0));
    const estimatedTax = taxableAmount * (taxRate / 100);
    const netTradeEquity = tradeValue - payoff;
    const amountFinanced = price + estimatedTax - down - netTradeEquity;
    if (!Number.isFinite(amountFinanced) || amountFinanced < 0) return null;
    return { taxableAmount, estimatedTax, netTradeEquity, amountFinanced };
}
