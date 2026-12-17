export type PmmsObservation = readonly [date: string, thirtyYear: number, fifteenYear: number];
export type PmmsSnapshot = Readonly<{
    observations: readonly PmmsObservation[];
    yearAgo: Readonly<{ thirtyYear: number; fifteenYear: number }>;
}>;

const DAY = 86_400_000;
const parseDate = (iso: string) => Date.parse(iso + 'T00:00:00Z');
const rateIsValid = (x: unknown) => typeof x === 'number' && Number.isFinite(x) && x > 0 && x <= 100;

export function isValidPmmsSnapshot(value: unknown): value is PmmsSnapshot {
    if (!value || typeof value !== 'object' || !('observations' in value) || !('yearAgo' in value)) return false;
    const { observations: rows, yearAgo } = value;
    if (!Array.isArray(rows) || !yearAgo || typeof yearAgo !== 'object') return false;
    if (!('thirtyYear' in yearAgo) || !('fifteenYear' in yearAgo)) return false;
    return rows.length === 13
        && rateIsValid(yearAgo.thirtyYear) && rateIsValid(yearAgo.fifteenYear)
        && rows.every((row, i) => {
            if (!Array.isArray(row) || row.length !== 3) return false;
            const [date, thirty, fifteen] = row;
            if (typeof date !== 'string') return false;
            const day = parseDate(date);
            if (!/^\d{4}-\d\d-\d\d$/.test(date) || !Number.isFinite(day)
                || new Date(day).toISOString().slice(0, 10) !== date
                || !rateIsValid(thirty) || !rateIsValid(fifteen)) return false;
            const gap = i ? (day - parseDate(rows[i - 1][0])) / DAY : 7;
            return gap >= 6 && gap <= 8;
        });
}

/** Use the last verified snapshot when the next prospect is incomplete or inconsistent. */
export function selectPmmsSnapshot(verified: PmmsSnapshot, candidate?: unknown): PmmsSnapshot {
    if (!candidate || !isValidPmmsSnapshot(candidate)) return verified;
    if (candidate.observations[12][0] <= verified.observations[12][0]) return verified;
    return candidate;
}

export function derivePmms(snapshot: unknown) {
    if (!isValidPmmsSnapshot(snapshot)) throw new Error('Invalid checked-in Freddie Mac PMMS snapshot');
    const { observations, yearAgo } = snapshot;
    const [date, thirtyYear, fifteenYear] = observations[12];
    const [, priorThirty, priorFifteen] = observations[11];
    return {
        date, thirtyYear, fifteenYear, observations,
        label: new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(parseDate(date)),
        priorWeek: { thirtyYear: priorThirty, fifteenYear: priorFifteen },
        yearAgo,
        source: 'https://www.freddiemac.com/pmms',
    };
}
