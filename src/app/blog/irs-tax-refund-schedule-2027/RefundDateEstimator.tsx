'use client';

import { useId, useState } from 'react';

const DAY = 86400000;
const long = (ms: number) => new Date(ms).toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default function RefundDateEstimator() {
  const [date, setDate] = useState('2027-02-01');
  const [method, setMethod] = useState('efile');
  const [credit, setCredit] = useState(false);
  const ids = useId();
  const start = Date.parse(date + 'T00:00:00Z');
  const valid = Number.isFinite(start);
  const paper = method === 'paper';
  const checkpoint = start + (paper ? 42 : 21) * DAY;
  const held = credit && checkpoint < Date.UTC(2027, 2, 2);

  return (
    <section aria-labelledby={ids + 'h'} className="not-prose my-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-900 sm:p-5">
      <h3 id={ids + 'h'} className="text-lg font-bold">Refund date estimator</h3>
      <p className="mt-1 text-sm text-slate-700">Shows when to start asking questions, not a promised deposit date.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={ids + 'd'} className="block text-sm font-semibold">{paper ? 'Date the IRS received your return' : 'Date the IRS accepted your return'}</label>
          <input id={ids + 'd'} type="date" value={date} min="2027-01-01" max="2027-12-31" onChange={e => setDate(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base" />
        </div>
        <div>
          <label htmlFor={ids + 'm'} className="block text-sm font-semibold">How you filed</label>
          <select id={ids + 'm'} value={method} onChange={e => setMethod(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base">
            <option value="efile">E-file</option>
            <option value="paper">Paper return by mail</option>
          </select>
        </div>
      </div>
      <label htmlFor={ids + 'c'} className="mt-4 flex items-start gap-2 text-sm">
        <input id={ids + 'c'} type="checkbox" checked={credit} onChange={e => setCredit(e.target.checked)} className="mt-1 h-4 w-4 shrink-0" />
        <span>I claimed the Earned Income Tax Credit or the Additional Child Tax Credit</span>
      </label>
      <div className="mt-4 rounded-lg bg-white p-3 ring-1 ring-slate-200" aria-live="polite">
        {!valid ? <p className="text-sm">Choose a date to see your checkpoint.</p> : <>
          <p className="text-sm text-slate-600">{held ? 'Plan for' : paper ? 'Check again after about 6 weeks' : 'Most refunds are issued by'}</p>
          <p className="text-xl font-black">{held ? 'Early March 2027' : long(checkpoint)}</p>
          <p className="mt-1 text-sm text-slate-700">{held
            ? 'The law holds the whole refund until mid-February, and banks need time after that. Early March is a planning estimate from the 2026 season.'
            : paper ? 'The IRS says mailed returns take 6 or more weeks from the day it receives them.' : 'This is 21 days after acceptance. If it passes with no update, check Where’s My Refund, then call the IRS.'}</p>
        </>}
      </div>
    </section>
  );
}
