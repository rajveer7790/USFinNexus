/** Keep a cleared field distinct from a deliberately entered zero. */
export function parsePersonalLoanNumber(text: string, min: number, max: number): number | null {
    if (text.trim() === '') return null;
    const value = Number(text);
    return Number.isFinite(value) && value >= min && value <= max ? value : null;
}

export function personalLoanAnnuityFactor(monthlyRate: number, months: number): number {
    return monthlyRate === 0 ? months : -Math.expm1(-months * Math.log1p(monthlyRate)) / monthlyRate;
}

export function personalLoanBudget(payment: number, annualNoteRate: number, months: number, withheldFee: number) {
    const principal = Math.min(payment * months, payment * personalLoanAnnuityFactor(annualNoteRate / 1200, months));
    return { principal, cash: principal * (1 - withheldFee / 100), interest: payment * months - principal };
}

export function estimatePersonalLoanApr(payment: number, annualNoteRate: number, months: number, cash: number, withheldFee: number) {
    if (withheldFee === 0) return annualNoteRate;
    let low = 0, high = 10;
    for (let i = 0; i < 100; i++) {
        const mid = (low + high) / 2;
        if (payment * personalLoanAnnuityFactor(mid, months) > cash) low = mid;
        else high = mid;
    }
    return (low + high) / 2 * 1200;
}

/** The withheld fee lowers proceeds; it is not another scheduled payment. */
export function personalLoanScheduledCosts(principal: number, annualNoteRate: number, months: number, withheldFee: number) {
    const fee = principal * (withheldFee / 100);
    const netProceeds = principal - fee;
    const monthlyPayment = principal / personalLoanAnnuityFactor(annualNoteRate / 1200, months);
    const totalRepaid = monthlyPayment * months;
    const totalInterest = Math.max(0, totalRepaid - principal);
    return { fee, netProceeds, monthlyPayment, totalRepaid, totalInterest, costAboveCash: totalInterest + fee };
}
