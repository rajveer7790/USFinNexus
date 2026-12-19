/** Compare amounts in whole cents before estimating any payroll installments. */
export function estimateDeferrals(limit: number, paidText: string, checkText: string) {
    const paid = /^\d+(?:\.\d{0,2})?$|^\.\d{1,2}$/.test(paidText.trim()) ? Number(paidText) : NaN;
    const count = /^\d+$/.test(checkText.trim()) ? Number(checkText) : NaN;
    const checks = Number.isSafeInteger(count) && count >= 0 && count <= 366 ? count : null;
    if (!Number.isFinite(paid) || paid > 100_000) return null;
    const difference = limit * 100 - Math.round(paid * 100);
    const room = Math.max(0, difference);
    const excess = Math.max(0, -difference);
    const average = checks && room ? Math.round(room / checks) : null;
    return { room, excess, checks, average, roundingDifference: average === null || checks === null ? 0 : average * checks - room };
}
