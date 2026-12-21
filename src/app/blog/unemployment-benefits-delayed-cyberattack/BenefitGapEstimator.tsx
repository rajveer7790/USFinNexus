'use client';

import { useId, useState } from 'react';

const money = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

function Field({ label, hint, value, onChange, step = 1 }: { label: string; hint: string; value: number; onChange: (n: number) => void; step?: number }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-slate-900">{label}</label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={0}
        step={step}
        value={Number.isFinite(value) ? value : ''}
        onChange={e => onChange(e.target.value === '' ? 0 : Math.max(0, Number(e.target.value)))}
        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
      />
      <p className="mt-1 text-xs text-slate-600">{hint}</p>
    </div>
  );
}

export default function BenefitGapEstimator() {
  const [weekly, setWeekly] = useState(450);
  const [weeks, setWeeks] = useState(2);
  const [cash, setCash] = useState(600);
  const [bills, setBills] = useState(1100);

  const owed = weekly * weeks;
  const gap = bills - cash;
  const short = gap > 0;

  return (
    <section aria-labelledby="gap-estimator" className="not-prose my-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-900 sm:p-5">
      <h3 id="gap-estimator" className="text-lg font-bold">Estimate your cash gap while payments are held</h3>
      <p className="mt-1 text-sm text-slate-700">Enter your own numbers. Nothing is sent or saved.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="Weekly benefit amount ($)" hint="From your monetary determination or last payment." value={weekly} onChange={setWeekly} step={10} />
        <Field label="Weeks not yet paid" hint="Weeks you certified, or tried to, without a deposit." value={weeks} onChange={setWeeks} />
        <Field label="Cash available today ($)" hint="Checking and savings you can actually spend." value={cash} onChange={setCash} step={10} />
        <Field label="Bills due before you expect payment ($)" hint="Rent, utilities, minimum payments, food, transport." value={bills} onChange={setBills} step={10} />
      </div>
      <dl className="mt-5 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <div className="rounded-lg bg-white p-3 ring-1 ring-slate-200">
          <dt className="text-sm text-slate-600">Benefits waiting to be paid (before any tax withholding)</dt>
          <dd className="text-2xl font-black">{money(owed)}</dd>
        </div>
        <div className={`rounded-lg p-3 ring-1 ${short ? 'bg-red-50 ring-red-200' : 'bg-emerald-50 ring-emerald-200'}`}>
          <dt className="text-sm text-slate-700">{short ? 'Shortfall until the deposit arrives' : 'Left over after those bills'}</dt>
          <dd className={`text-2xl font-black ${short ? 'text-red-800' : 'text-emerald-800'}`}>{money(Math.abs(gap))}</dd>
        </div>
      </dl>
      <p className="mt-3 text-sm text-slate-700">
        {short
          ? `Call the billers in that ${money(gap)} gap before their due dates, starting with housing and utilities, and ask for a written extension or payment plan.`
          : 'Your cash covers the listed bills. Keep a buffer: Connecticut, for example, says deposits can take 24 to 48 hours to appear after the system releases them.'}
      </p>
    </section>
  );
}
