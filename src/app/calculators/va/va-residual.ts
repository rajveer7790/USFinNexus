export type Region = 'Northeast' | 'Midwest' | 'South' | 'West';
export const REGIONS: Region[] = ['Northeast', 'Midwest', 'South', 'West'];
/** 38 CFR 36.4340(e) residual income tables, family sizes 1-5. */
const TABLE_80K: Record<Region, number[]> = { Northeast: [450, 755, 909, 1025, 1062], Midwest: [441, 738, 889, 1003, 1039], South: [441, 738, 889, 1003, 1039], West: [491, 823, 990, 1117, 1158] };
const TABLE_UNDER_80K: Record<Region, number[]> = { Northeast: [390, 654, 788, 888, 921], Midwest: [382, 641, 772, 868, 902], South: [382, 641, 772, 868, 902], West: [425, 713, 859, 967, 1004] };

export function vaResidualGuideline(region: Region, familySize: number, loanAmount: number) {
    const big = loanAmount >= 80000;
    const row = (big ? TABLE_80K : TABLE_UNDER_80K)[region];
    const size = Math.max(1, Math.min(7, Math.round(familySize)));
    return size <= 5 ? row[size - 1] : row[4] + (size - 5) * (big ? 80 : 75);
}

export function residualRow(region: Region, loan: number) {
    return (loan >= 80000 ? TABLE_80K : TABLE_UNDER_80K)[region];
}

export function calculateVaResidual(
    income: number | '', taxes: number, housing: number, upkeep: number, debts: number,
    childCare: number, countChildCare: boolean, family: number, region: Region, loan: number,
) {
    if (income === '' || !Number.isFinite(income) || income <= 0) return null;
    const toCents = (value: number) => Math.round(value * 100);
    const [pay, tax, home, maintenance, other, care] = [income, taxes, housing, upkeep, debts, childCare].map(toCents);
    if (pay <= 0 || ![pay, tax, home, maintenance, other, care].every(value => Number.isSafeInteger(value) && value >= 0)) return null;
    const residual = pay - tax - home - maintenance - other - care;
    const guideline = vaResidualGuideline(region, family, loan);
    const dti = Math.round((home + other + (countChildCare ? care : 0)) * 100 / pay);
    return { residual: residual / 100, guideline, dti, hasExtraResidual: residual >= guideline * 120 };
}
