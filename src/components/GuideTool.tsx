'use client';

import { useId, type ReactNode } from 'react';

/** Shared pieces for the small calculators inside guides. */
export const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export function monthlyPayment(loan: number, rate: number, months: number): number {
  if (loan <= 0 || months <= 0) return 0;
  const i = rate / 1200;
  return i === 0 ? loan / months : (loan * i) / (1 - (1 + i) ** -months);
}

export function ToolFrame({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="not-prose my-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-900 sm:p-5">
      <h3 id={id} className="text-lg font-bold">{title}</h3>
      <p className="mt-1 text-sm text-slate-700">{note}</p>
      {children}
    </section>
  );
}

export function NumberField({ label, value, onChange, step = 1000, max }: { label: string; value: number; onChange: (n: number) => void; step?: number; max?: number }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold">{label}</label>
      <input id={id} type="number" inputMode="decimal" min={0} max={max} step={step} value={value}
        onChange={e => { const n = Math.max(0, Number(e.target.value) || 0); onChange(max === undefined ? n : Math.min(max, n)); }}
        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base" />
    </div>
  );
}

export function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold">{label}</label>
      <select id={id} value={value} onChange={e => onChange(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base">
        {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </div>
  );
}

export function ResultCard({ label, value, detail, good = false }: { label: string; value: string; detail?: string; good?: boolean }) {
  return (
    <div className={`rounded-lg p-3 ring-1 ${good ? 'bg-emerald-50 ring-emerald-200' : 'bg-white ring-slate-200'}`}>
      <dt className="text-sm text-slate-700">{label}</dt>
      <dd className="text-xl font-black">{value}</dd>
      {detail && <dd className="mt-1 text-sm text-slate-700">{detail}</dd>}
    </div>
  );
}
