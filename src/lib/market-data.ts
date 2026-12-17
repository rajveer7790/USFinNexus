import { derivePmms } from './pmms-snapshot';
import snapshot from './pmms-current.json';

/** Source: https://www.freddiemac.com/pmms/archive and FRED MORTGAGE30US / MORTGAGE15US.
 * Refresh the paired snapshot with scripts/refresh-pmms.mjs after checking the official release.
 * Keep this checked-in snapshot unchanged if a release is not verified or paired.
 */
export const PMMS = derivePmms(snapshot);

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
