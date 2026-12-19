export type PaycheckYear = 2026 | 2027;
const SOCIAL_SECURITY_BASE = { 2026: 184500, 2027: 192300 } as const;

export type FilingStatus = 'single' | 'joint' | 'head';

export const PAY_PERIODS = { weekly: 52, biweekly: 26, semimonthly: 24, monthly: 12 } as const;
export const NO_STATE_WAGE_TAX = new Set(['AK', 'FL', 'NV', 'NH', 'SD', 'TN', 'TX', 'WA', 'WY']);

// IRS 2026 Pub. 15-T, Worksheet 1A, Section 1. Lower edges of marginal bands.
const STANDARD: Record<FilingStatus, number[]> = {
    single: [7500, 19900, 57900, 113200, 209275, 263725, 648100],
    joint: [19300, 44100, 120100, 230700, 422850, 531750, 788000],
    head: [15550, 33250, 83000, 121250, 217300, 271750, 656150],
};
const STEP_TWO: Record<FilingStatus, number[]> = {
    single: [8050, 14250, 33250, 60900, 108938, 136163, 328350],
    joint: [16100, 28500, 66500, 121800, 217875, 272325, 400450],
    head: [12075, 20925, 45800, 64925, 112950, 140175, 332375],
};
// IRS Publication 15-T (2027), Worksheet 1A annual percentage method.
// Rows are [column A lower bound, column C base amount, column D rate].
const TABLES_2027 = {
    joint: { standard: [[0,0,0],[20300,0,0.1],[45900,2560,0.12],[124350,11974,0.22],[238550,37098,0.24],[436950,84714,0.32],[549400,120698,0.35],[813950,213290.5,0.37]], stepTwo: [[0,0,0],[16600,0,0.1],[29400,1280,0.12],[68625,5987,0.22],[125725,18549,0.24],[224925,42357,0.32],[281150,60349,0.35],[413425,106645.25,0.37]] },
    single: { standard: [[0,0,0],[8000,0,0.1],[20800,1280,0.12],[60025,5987,0.22],[117125,18549,0.24],[216325,42357,0.32],[272550,60349,0.35],[669375,199237.75,0.37]], stepTwo: [[0,0,0],[8300,0,0.1],[14700,640,0.12],[34313,2993.5,0.22],[62863,9274.5,0.24],[112463,21178.5,0.32],[140575,30174.5,0.35],[338988,99618.88,0.37]] },
    head: { standard: [[0,0,0],[16325,0,0.1],[34575,1825,0.12],[85975,7993,0.22],[125425,16672,0.24],[224625,40480,0.32],[280875,58480,0.35],[677675,197360,0.37]], stepTwo: [[0,0,0],[12463,0,0.1],[21588,912.5,0.12],[47288,3996.5,0.22],[67013,8336,0.24],[116613,20240,0.32],[144738,29240,0.35],[343138,98680,0.37]] },
} as const;
const RATES = [.10, .12, .22, .24, .32, .35, .37];
const money = (x: number) => Math.round((x + Number.EPSILON) * 100) / 100;

export const STATE_PAYROLL_SOURCES: Record<string, string> = {
    IL: 'https://tax.illinois.gov/forms/withholding/currentyear/il-700-t-withholding-guide-tables.html',
    MI: 'https://www.michigan.gov/taxes/-/media/Project/Websites/taxes/Forms/SUW/TY2026/446_Withholding-Guide_2026.pdf',
};

export function calcStatePaycheck(state: string, taxableWages: number, periods: number, allowances = 0, extraAllowances = 0, year: PaycheckYear = 2026) {
    if (NO_STATE_WAGE_TAX.has(state)) return 0;
    if (year === 2027) return undefined; // 2026 state tables are not reused.
    if (state === 'IL') return money(.0495 * Math.max(0, taxableWages - (2925 * allowances + 1000 * extraAllowances) / periods));
    if (state === 'MI') return money(.0425 * Math.max(0, taxableWages - 5900 * allowances / periods));
    return undefined;
}

export interface PaycheckInputs {
    year?: PaycheckYear;
    gross: number;
    periods: number;
    filing: FilingStatus;
    multipleJobs: boolean;
    otherIncome: number;
    w4Deductions: number;
    credits: number;
    extraFederal: number;
    retirement: number;
    section125: number;
    postTax: number;
    ytdFicaWages: number;
    ytdMedicareWages?: number;
    stateTax?: number;
    localTax: number;
}

export function calcPaycheck(input: PaycheckInputs) {
    const year = input.year ?? 2026;
    const gross = money(Math.max(0, input.gross));
    const ficaWages = Math.max(0, gross - input.section125);
    const federalWages = Math.max(0, ficaWages - input.retirement);
    const offset = input.multipleJobs ? 0 : input.filing === 'joint' ? 12900 : 8600;
    const adjusted = Math.max(0, federalWages * input.periods + input.otherIncome - input.w4Deductions - offset);
    const bands = (input.multipleJobs ? STEP_TWO : STANDARD)[input.filing];
    const annual2026 = () => bands.reduce((tax, start, index) =>
        tax + Math.max(0, Math.min(adjusted, bands[index + 1] ?? Infinity) - start) * RATES[index], 0);
    const schedule = TABLES_2027[input.filing][input.multipleJobs ? 'stepTwo' : 'standard'];
    const [lower, baseTax, rate] = [...schedule].reverse().find(row => adjusted >= row[0]) ?? schedule[0];
    const annualTentative = year === 2027 ? baseTax + (adjusted - lower) * rate : annual2026();
    const federal = money(Math.max(0, annualTentative - input.credits) / input.periods + input.extraFederal);
    const socialSecurity = money(Math.max(0, Math.min(ficaWages, SOCIAL_SECURITY_BASE[year] - input.ytdFicaWages)) * .062);
    const medicare = money(ficaWages * .0145);
    const additionalMedicare = money(Math.min(ficaWages, Math.max(0, (input.ytdMedicareWages ?? input.ytdFicaWages) + ficaWages - 200000)) * .009);
    const deductions = money(input.section125 + input.retirement + input.postTax);
    const beforeState = money(gross - deductions - federal - socialSecurity - medicare - additionalMedicare - input.localTax);
    const net = input.stateTax === undefined ? undefined : money(beforeState - input.stateTax);
    return { gross, federal, socialSecurity, medicare, additionalMedicare, deductions, beforeState, net };
}
