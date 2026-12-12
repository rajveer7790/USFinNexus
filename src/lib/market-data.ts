/** Official, source-dated context. Calculator inputs remain editable scenarios. */
export const PMMS = {
    date: '2026-12-10', label: 'December 10, 2026',
    thirtyYear: 7.23, fifteenYear: 6.51,
    /** Same survey, prior week (Dec 3, 2026) and one year earlier, from the PMMS release. */
    priorWeek: { thirtyYear: 7.21, fifteenYear: 6.50 },
    yearAgo: { thirtyYear: 6.22, fifteenYear: 5.54 },
    source: 'https://www.freddiemac.com/pmms',
} as const;

export const FEDERAL_2026 = {
    conformingBaseline: 832750, conformingHighCost: 1249125,
    fhaFloor: 541287, socialSecurityWageBase: 184500,
    irsSource: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf',
    fhfaSource: 'https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-values-for-2026',
    hudSource: 'https://www.hud.gov/program_offices/administration/hudclips/letters/mortgagee',
} as const;

/** 2027 limits announced by FHFA (Nov. 2026) and HUD (Dec. 2026); effective for loans in 2027. */
export const FEDERAL_2027 = {
    conformingBaseline: 855400, conformingHighCost: 1283100,
    fhaFloor: 556010, fhaCeiling: 1283100,
    fhfaSource: 'https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027',
    hudSource: 'https://www.hud.gov/news/hud-no-26-103',
} as const;
