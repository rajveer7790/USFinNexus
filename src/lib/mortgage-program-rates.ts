/** Dated purchase-rate averages reported by Fortune using Mortgage Research Center (MRC)
 * data. Replace the complete snapshot only after checking a newer purchase report.
 * Do not use refinance rates, APRs, or Freddie Mac PMMS values for these rows.
 */
export type ProgramRateSnapshot = Readonly<{
    dataDate: string;
    publishedDate: string;
    reviewedDate: string;
    sourceUrl: string;
    rates: Readonly<{
        conventional30: number;
        conventional15: number;
        fha30: number;
        va30: number;
        usda30: number;
        jumbo30: number;
    }>;
}>;

export const PROGRAM_RATE_SNAPSHOT: ProgramRateSnapshot = {
    dataDate: '2026-12-31',
    publishedDate: '2027-01-01',
    reviewedDate: '2027-01-02',
    sourceUrl: 'https://fortune.com/article/current-mortgage-rates-01-01-2027/',
    rates: {
        conventional30: 7.483,
        conventional15: 6.647,
        fha30: 6.857,
        va30: 7.006,
        usda30: 7.194,
        jumbo30: 7.421,
    },
};

export function programRateDate(iso: string) {
    return new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso + 'T00:00:00Z'));
}

const formatRate = (rate: number) => rate.toFixed(3) + '%';

export function programRateRows(snapshot: ProgramRateSnapshot) {
    const { rates } = snapshot;
    return [
        { type: '30-year conventional', rate: formatRate(rates.conventional30), note: 'Separate purchase-rate series' },
        { type: '15-year conventional', rate: formatRate(rates.conventional15), note: 'Shorter fixed term' },
        { type: '30-year FHA', rate: formatRate(rates.fha30), note: 'Mortgage insurance adds to cost' },
        { type: '30-year VA', rate: formatRate(rates.va30), note: 'Funding fee may apply' },
        { type: '30-year USDA', rate: formatRate(rates.usda30), note: 'Eligible rural areas and borrowers' },
        { type: '30-year jumbo', rate: formatRate(rates.jumbo30), note: 'Above applicable conforming limit' },
    ];
}

export function programRateFaq(snapshot: ProgramRateSnapshot) {
    const { rates } = snapshot;
    return `Mortgage Research Center data available ${programRateDate(snapshot.dataDate)}, reported by Fortune on ${programRateDate(snapshot.publishedDate)}, showed 30-year purchase averages of ${formatRate(rates.fha30)} for FHA, ${formatRate(rates.va30)} for VA, ${formatRate(rates.usda30)} for USDA and ${formatRate(rates.jumbo30)} for jumbo loans. Conventional averages in the same report were ${formatRate(rates.conventional30)} for 30 years and ${formatRate(rates.conventional15)} for 15 years. These dated interest-rate averages are not APRs, Freddie Mac figures or offers from lenders. Compare the full costs of your loan, including insurance or applicable funding fees.`;
}

export function mortgageRatePageDate(pmmsDate: string, snapshot: ProgramRateSnapshot = PROGRAM_RATE_SNAPSHOT) {
    return pmmsDate > snapshot.reviewedDate ? pmmsDate : snapshot.reviewedDate;
}
