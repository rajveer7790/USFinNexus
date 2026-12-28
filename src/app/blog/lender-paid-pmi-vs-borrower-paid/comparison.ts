/** Fixed illustration, not a quote. Equal starting balances and fees. */
export const principal = 380_000;
export const originalValue = 400_000;
export const term = 360;
export const premium = 158;

function loan(annualRate: number) {
    const r = annualRate / 12;
    const payment = principal * r / (1 - (1 + r) ** -term);
    const balance = (month: number) => month === term ? 0 : principal * (1 + r) ** month - payment * ((1 + r) ** month - 1) / r;
    return { payment, balance };
}

export const borrower = loan(0.065);
export const lender = loan(0.0675);
const milestone = (ltv: number) => Array.from({ length: term }, (_, i) => i + 1).find(month => borrower.balance(month) <= originalValue * ltv)!;
export const requestMonth = milestone(0.8);
export const automaticMonth = milestone(0.78);

/** Nonprincipal cost accumulated to a sale or payoff after the specified payment. */
export function comparison(month: number, premiumMonths = automaticMonth) {
    const bpmi = borrower.payment * month + borrower.balance(month) - principal + premium * Math.min(month, premiumMonths);
    const lpmi = lender.payment * month + lender.balance(month) - principal;
    return { bpmi, lpmi, difference: bpmi - lpmi };
}
