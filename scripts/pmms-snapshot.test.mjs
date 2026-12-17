import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { derivePmms, selectPmmsSnapshot } from '../src/lib/pmms-snapshot.ts';

const saved = JSON.parse(readFileSync(new URL('../src/lib/pmms-current.json', import.meta.url), 'utf8'));

test('cards and chart share the verified date, both rates and prior release', () => {
    const data = derivePmms(saved);
    assert.equal(data.observations.length, 13);
    assert.equal(new Set(data.observations.map(row => row[0])).size, 13);
    const [date, thirty, fifteen] = data.observations.at(-1);
    assert.deepEqual([data.date, data.thirtyYear, data.fifteenYear], [date, thirty, fifteen]);
    assert.deepEqual(Object.values(data.priorWeek), data.observations.at(-2).slice(1));
});

test('two successive releases, including 6- and 8-day holiday gaps, advance together', () => {
    const example = {observations: Array.from({length: 13}, (_, i) => [
        new Date(Date.UTC(2026, 0, 1 + 7*i)).toISOString().slice(0, 10), 6, 5
    ]), yearAgo: {thirtyYear: 6, fifteenYear: 5}};
    const next = (from, date) => ({
        observations: [...from.observations.slice(1), [date, 5.9, 4.9]], yearAgo: example.yearAgo,
    });
    const first = selectPmmsSnapshot(example, next(example, '2026-04-01'));
    const second = selectPmmsSnapshot(first, next(first, '2026-04-09'));
    assert.equal(derivePmms(first).date, '2026-04-01');
    assert.equal(derivePmms(second).date, '2026-04-09');
    assert.equal(derivePmms(second).observations.length, 13);
});

test('missing paired rate, invalid calendar date, duplicate, incomplete or stale data cannot replace the verified snapshot', () => {
    for (const candidate of [
        undefined, {}, saved, {observations: [], yearAgo: saved.yearAgo},
        ...[['2026-12-24', 7.2], ['2026-12-24', 7.2, null], ['2026-12-17', 7.2, 6.5],
            ['2026-13-01', 7.2, 6.5]].map(row => ({
                observations: [...saved.observations.slice(1), row], yearAgo: saved.yearAgo,
            })),
    ]) assert.equal(selectPmmsSnapshot(saved, candidate), saved);
});
