/** Residential NYS estimates only. Excludes NYC local and supplemental taxes. */
export function estimateNyClosingTaxes(consideration: number, inNyc: boolean) {
    const price = Number.isFinite(consideration) ? Math.max(0, consideration) : 0;
    const taxableUnits = Math.ceil(price / 500);
    const base = price > 500 ? taxableUnits * 2 : 0;
    const nycAdditional = inNyc && price >= 3000000 ? taxableUnits * 1.25 : 0;
    const mansion = price >= 1000000 ? price * 0.01 : 0;
    return { base, nycAdditional, mansion };
}
