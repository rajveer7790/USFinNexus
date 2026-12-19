import assert from 'node:assert/strict';
import test from 'node:test';
import { buildCalendar, calendars, socialDates, ssiDates } from '../src/lib/social-security-2027-calendar.ts';

function events(file) {
  const raw = buildCalendar(file);
  assert.ok(raw.endsWith('END:VCALENDAR\r\n'));
  assert.doesNotMatch(raw, /(?<!\r)\n|RRULE|VALARM/);
  assert.ok(raw.split('\r\n').every(line => Buffer.byteLength(line) <= 75));
  return [...raw.matchAll(/BEGIN:VEVENT\r\n([\s\S]*?)END:VEVENT/g)].map(([, block]) =>
    Object.fromEntries(block.trim().split('\r\n').map(line => {
      const colon = line.indexOf(':');
      return [line.slice(0, colon), line.slice(colon + 1)];
    }))
  );
}
const compact = date => date.replaceAll('-', '');
const dateOf = event => event['DTSTART;VALUE=DATE'];

test('SSA boundary dates and Wednesday bands match the 2027 schedule', () => {
  assert.deepEqual(ssiDates.map(([date]) => date), [
    '2026-12-31', '2027-02-01', '2027-03-01', '2027-04-01', '2027-04-30',
    '2027-06-01', '2027-07-01', '2027-07-30', '2027-09-01', '2027-10-01',
    '2027-11-01', '2027-12-01', '2027-12-30',
  ]);
  for (let i = 0; i < 12; i++) {
    const first = new Date(Date.UTC(2027, i, 1));
    const firstWed = 1 + (3 - first.getUTCDay() + 7) % 7;
    for (let n = 1; n <= 3; n++) {
      assert.equal(socialDates[i][n], new Date(Date.UTC(2027, i, firstWed + n * 7)).toISOString().slice(0, 10));
    }
  }
  assert.deepEqual(socialDates.map(row => row[0]), [
    '2026-12-31', '2027-02-03', '2027-03-03', '2027-04-02', '2027-05-03', '2027-06-03',
    '2027-07-02', '2027-08-03', '2027-09-03', '2027-10-01', '2027-11-03', '2027-12-03',
  ]);
});

test('all downloads contain exact dates and exclusive next-day endings', () => {
  for (const [i, { file }] of calendars.entries()) {
    const expected = i === 0 ? ssiDates.map(([date]) => date) : i === 5
      ? [...ssiDates.map(([date]) => date), ...socialDates.map(row => row[0])].sort()
      : socialDates.map(row => row[i - 1]);
    const list = events(file);
    assert.deepEqual(list.map(dateOf), expected.map(compact));
    assert.equal(new Set(list.map(e => e.UID)).size, list.length);
    for (const [j, date] of expected.entries()) {
      const next = new Date(date);
      next.setUTCDate(next.getUTCDate() + 1);
      assert.equal(list[j]['DTEND;VALUE=DATE'], compact(next.toISOString().slice(0, 10)));
    }
  }
  assert.equal(buildCalendar('invalid.ics'), null);
});

test('combined file retains both same-day payments and labels SSI benefit months', () => {
  const combined = events('ssi-and-social-security.ics');
  assert.equal(combined.length, 25);
  assert.equal(new Set(combined.map(dateOf)).size, 23);
  for (const day of ['20261231', '20271001']) {
    const titles = combined.filter(e => dateOf(e) === day).map(e => e.SUMMARY);
    assert.equal(titles.length, 2);
    assert.ok(titles.some(title => title.startsWith('SSI payment')));
    assert.ok(titles.includes('Social Security payment (scheduled)'));
  }
  assert.equal(combined.find(e => dateOf(e) === '20271230').SUMMARY, 'SSI payment: January 2028 benefit');
});
