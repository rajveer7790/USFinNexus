'use client';

import { useId, useState } from 'react';

const DAY = 86400000;
const long = (ms: number) => new Date(ms).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default function RecertificationDates() {
  const [date, setDate] = useState('2027-06-10');
  const id = useId();
  const due = Date.parse(date + 'T00:00:00Z');
  const valid = Number.isFinite(due);
  const rows: [string, number, string][] = valid ? [
    ['Automatic process starts', due - 120 * DAY, 'Watch for an email if you gave consent to use IRS data.'],
    ['Submit a manual request by', due - 90 * DAY, 'Federal Student Aid recommends 90 days ahead.'],
    ['Call your servicer if nothing shows', due - 30 * DAY, 'Our suggested safety check, not a federal deadline.'],
    ['Recertification date', due, 'Your request must be in before this date.'],
  ] : [];
  return (
    <section aria-labelledby={id + 'h'} className="not-prose my-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-900 sm:p-5">
      <h3 id={id + 'h'} className="text-lg font-bold">IDR deadline calculator</h3>
      <label htmlFor={id} className="mt-3 block text-sm font-semibold">Recertification date shown under My Loans</label>
      <input id={id} type="date" value={date} onChange={e => setDate(e.target.value)} className="mt-1 w-full max-w-xs rounded-lg border border-slate-300 bg-white px-3 py-2 text-base" />
      <ol className="mt-4 space-y-2" aria-live="polite">
        {rows.map(([label, ms, note], i) => (
          <li key={label} className={`rounded-lg p-3 ring-1 ${i === 3 ? 'bg-red-50 ring-red-200' : 'bg-white ring-slate-200'}`}>
            <p className="text-sm text-slate-700">{label}</p>
            <p className="text-lg font-black">{long(ms)}</p>
            <p className="text-xs text-slate-600">{note}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
