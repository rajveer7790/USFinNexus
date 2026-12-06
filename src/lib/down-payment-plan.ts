export function projectDownPayment(target: number, saved: number, contribution: number, apyPercent: number) {
    const monthlyYield = Math.pow(1 + apyPercent / 100, 1 / 12) - 1;
    let balance = saved;
    let elapsed = 0;
    if (balance >= target) return { status: 'reached', months: 0 } as const;
    if (contribution === 0 && (balance === 0 || monthlyYield === 0)) return { status: 'no-growth', months: null } as const;
    for (; elapsed < 1200 && balance + 1e-8 < target; elapsed++) {
        balance = balance * (1 + monthlyYield) + contribution;
    }
    return balance + 1e-8 >= target
        ? { status: 'projected', months: elapsed } as const
        : { status: 'beyond-horizon', months: null } as const;
}
