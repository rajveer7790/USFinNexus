export function calculateExpirationPayoff(strategy: string, spot: number, strike: number, premium: number, contracts: number) {
    if (!['long_call', 'short_call', 'long_put', 'short_put', 'covered_call'].includes(strategy)
        || ![spot, strike, premium, contracts].every(Number.isFinite)
        || spot <= 0 || strike <= 0 || premium < 0 || !Number.isSafeInteger(contracts) || contracts < 1) return null;

    const shares = contracts * 100;
    const totalPremium = premium * shares;
    if (strategy === 'covered_call') {
        // Own 100 shares per contract bought at the current price, and sell one call per 100 shares.
        const breakEven = Math.max(0, spot - premium);
        const max = Math.max(spot * 1.5, strike * 1.2);
        const pts = [...Array.from({ length: 51 }, (_, i) => i * max / 50), spot, strike, breakEven];
        const chartData = [...new Set(pts.map(p => Number(p.toFixed(2))))].sort((a, b) => a - b)
            .map(price => ({ price, profit: Number((((price - spot) + premium - Math.max(0, price - strike)) * shares).toFixed(2)) }));
        return { chartData, totalPremium, breakEven, maxProfit: Math.max(0, (strike - spot + premium) * shares), maxLoss: Math.max(0, (spot - premium) * shares) };
    }
    const isCall = strategy.endsWith('call');
    const isLong = strategy.startsWith('long');
    const breakEven = isCall ? strike + premium : premium <= strike ? strike - premium : null;
    const min = 0;
    const max = Math.max(spot * 1.5, strike * 1.1, (breakEven ?? 0) * 1.1);
    const points = [...Array.from({ length: 51 }, (_, index) => min + index * max / 50), spot, strike];
    if (breakEven !== null) points.push(breakEven);

    const chartData = [...new Set(points.map(point => Number(point.toFixed(2))))]
        .sort((a, b) => a - b)
        .map(price => {
            const intrinsic = Math.max(0, isCall ? price - strike : strike - price);
            return { price, profit: Number(((intrinsic * shares - totalPremium) * (isLong ? 1 : -1)).toFixed(2)) };
        });

    const putCap = Math.max(0, (strike - premium) * shares);
    return {
        chartData, totalPremium, breakEven,
        maxProfit: isLong ? (isCall ? 'Unlimited' : putCap) : totalPremium,
        maxLoss: isLong ? totalPremium : (isCall ? 'Unlimited' : putCap),
    };
}
