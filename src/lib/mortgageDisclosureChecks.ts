export const FHA_MINIMUM_SHARE = 0.035;

// The buyer's adjusted value is not known here, so use the purchase price as its proxy.
export function fhaInvestmentPriceCeiling(allowableInvestment: number) {
    return Number.isFinite(allowableInvestment) && allowableInvestment > 0 ? Math.floor((allowableInvestment * 1000) / 35) : 0;
}

function parseDollars(value: string) {
    if (!/^\d+(?:\.\d{1,2})?$/.test(value.trim())) return null;
    const cents = Math.round(Number(value) * 100);
    return Number.isSafeInteger(cents) ? cents : null;
}

// Use the amounts already calculated on the official disclosure; do not extrapolate past payoff.
export function disclosedBorrowingCost(total: string, principal: string) {
    const paid = parseDollars(total);
    const repaid = parseDollars(principal);
    return paid !== null && repaid !== null && repaid <= paid ? (paid - repaid) / 100 : null;
}

export function comparableLowestCosts(costs: (number | null)[], confirmedComparable: boolean) {
    const valid = costs.flatMap(cost => cost === null ? [] : [cost]);
    const low = confirmedComparable && valid.length > 1 ? Math.min(...valid) : null;
    return costs.map(cost => low !== null && cost === low);
}
