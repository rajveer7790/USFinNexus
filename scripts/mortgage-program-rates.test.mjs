import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PROGRAM_RATE_SNAPSHOT, programRateDate, programRateRows, programRateFaq, mortgageRatePageDate } from '../src/lib/mortgage-program-rates.ts';

test('all program rows match the checked purchase report including three-decimal formatting', () => {
    const rates = programRateRows(PROGRAM_RATE_SNAPSHOT);
    assert.deepEqual(rates.map(row => row.type), ['30-year conventional','15-year conventional','30-year FHA','30-year VA','30-year USDA','30-year jumbo']);
    assert.deepEqual(rates.map(row => row.rate), Object.values(PROGRAM_RATE_SNAPSHOT.rates).map(rate => rate.toFixed(3) + '%'));
    assert.equal(rates.length, 6);
    assert.match(PROGRAM_RATE_SNAPSHOT.sourceUrl, /current-mortgage-rates-/);
    assert.ok(PROGRAM_RATE_SNAPSHOT.dataDate <= PROGRAM_RATE_SNAPSHOT.publishedDate);
    for (const date of [PROGRAM_RATE_SNAPSHOT.dataDate, PROGRAM_RATE_SNAPSHOT.publishedDate, PROGRAM_RATE_SNAPSHOT.reviewedDate]) assert.equal(new Date(date + "T00:00:00Z").toISOString().slice(0, 10), date);
    for (const rate of Object.values(PROGRAM_RATE_SNAPSHOT.rates)) assert.ok(Number.isFinite(rate) && rate > 0 && rate <= 100);
    assert.ok(PROGRAM_RATE_SNAPSHOT.publishedDate <= PROGRAM_RATE_SNAPSHOT.reviewedDate);
});

test('new snapshot changes table and FAQ dates and values together, without changing weekly PMMS', () => {
    const next = {
        ...PROGRAM_RATE_SNAPSHOT,
        dataDate: '2027-01-04', publishedDate: '2027-01-05', reviewedDate: '2027-01-05',
        rates: { conventional30: 5.123, conventional15: 5.234, fha30: 5.345, va30: 5.456, usda30: 5.567, jumbo30: 5.678 },
    };
    const answer = programRateFaq(next);
    assert.match(answer, /January 4, 2027/);
    assert.match(answer, /January 5, 2027/);
    for (const row of programRateRows(next)) assert.ok(answer.includes(row.rate), row.type);
    assert.match(answer, /not APRs, Freddie Mac figures or offers/);
    assert.equal(programRateDate('2027-01-01'), 'January 1, 2027');
    assert.equal(mortgageRatePageDate('2026-12-31', next), '2027-01-05');
    assert.equal(mortgageRatePageDate('2027-01-07', next), '2027-01-07');
});

test('the public section, FAQ and sitemap use the shared program data and preserve the data date', () => {
    const page = readFileSync(new URL('../src/app/mortgage-rates/page.tsx', import.meta.url), 'utf8');
    const sitemap = readFileSync(new URL('../src/app/sitemap.ts', import.meta.url), 'utf8');
    assert.match(page, /programRateRows\(PROGRAM_RATE_SNAPSHOT\)/);
    assert.match(page, /programRateFaq\(PROGRAM_RATE_SNAPSHOT\)/);
    assert.match(page, /dateTime=\{PROGRAM_RATE_SNAPSHOT.dataDate\}/);
    assert.match(page, /dateTime=\{PROGRAM_RATE_SNAPSHOT.publishedDate\}/);
    assert.match(page, /retain the last verified data with its original date/);
    assert.match(page, /dateModified=\{mortgageRatePageDate\(PMMS.date\)\}/);
    assert.match(sitemap, /new Date\(mortgageRatePageDate\(PMMS.date\)\)/);
    assert.doesNotMatch(page, /6\.674%|6\.774%|7\.085%|7\.208%|DAILY_SNAPSHOT/);
});
