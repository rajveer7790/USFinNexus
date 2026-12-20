'use client';

import { useState } from 'react';
import { estimatePmiRemoval } from './pmiEstimate';

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export default function PmiRemovalClient() {
  const [originalValue, setOriginalValue] = useState('400000');
  const [balance, setBalance] = useState('330000');
  const [annualPmi, setAnnualPmi] = useState('2400');

  const result = estimatePmiRemoval(originalValue, balance, annualPmi);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" aria-label="PMI removal calculator inputs">
      <div className="grid gap-5 md:grid-cols-3">
        <label className="text-sm font-semibold text-slate-700">Original home value
          <span className="mt-1 flex items-center rounded-lg border border-slate-300 bg-white px-3"><span>$</span><input className="w-full border-0 p-2 outline-none" type="number" min="0" step="0.01" inputMode="decimal" value={originalValue} onChange={(e) => setOriginalValue(e.target.value)} /></span>
        </label>
        <label className="text-sm font-semibold text-slate-700">Current loan balance
          <span className="mt-1 flex items-center rounded-lg border border-slate-300 bg-white px-3"><span>$</span><input className="w-full border-0 p-2 outline-none" type="number" min="0" step="0.01" inputMode="decimal" value={balance} onChange={(e) => setBalance(e.target.value)} /></span>
        </label>
        <label className="text-sm font-semibold text-slate-700">Annual PMI premium (optional)
          <span className="mt-1 flex items-center rounded-lg border border-slate-300 bg-white px-3"><span>$</span><input className="w-full border-0 p-2 outline-none" type="number" min="0" step="0.01" inputMode="decimal" value={annualPmi} onChange={(e) => setAnnualPmi(e.target.value)} /></span>
        </label>
      </div>
      {result ? <>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-slate-50 p-4"><p className="text-xs uppercase tracking-wide text-slate-500">Estimated LTV</p><p className="mt-1 text-2xl font-black text-slate-900">{result.ltv.toFixed(1)}%</p><p className="mt-1 text-sm text-slate-600">{result.threshold === 'exact' ? 'Exactly at 80%' : result.threshold === 'above' ? 'Above 80% before rounding' : 'Below 80% before rounding'}</p></div>
        <div className="rounded-xl bg-slate-50 p-4"><p className="text-xs uppercase tracking-wide text-slate-500">80% target balance</p><p className="mt-1 text-2xl font-black text-slate-900">{currency.format(result.target)}</p></div>
        <div className="rounded-xl bg-slate-50 p-4"><p className="text-xs uppercase tracking-wide text-slate-500">Current PMI estimate</p><p className="mt-1 text-2xl font-black text-slate-900">{result.monthly === null ? 'Not entered' : `${currency.format(result.monthly)}/mo`}</p></div>
      </div>
      <p className="mt-5 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-950"><strong>Planning result:</strong> {result.paidOff ? 'The entered balance is zero. Check your final statement with the servicer if any PMI charge remains.' : result.threshold !== 'above' ? 'Your balance is at or below 80% of the original value. Ask the servicer for its PMI-cancellation process and documentation.' : `${currency.format(result.aboveTarget)} in principal reduction is needed to reach the 80% target. This is an estimate, not an automatic cancellation decision.`}</p>
      </> : <p role="status" className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">Enter an original home value above $0 and a nonnegative loan balance, using up to two decimal places. You can leave the annual premium blank; if entered, it must also be nonnegative.</p>}
    </section>
  );
}
