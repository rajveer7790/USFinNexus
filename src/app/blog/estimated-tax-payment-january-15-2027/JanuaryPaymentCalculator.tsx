'use client';

import { useId, useState } from 'react';

const money = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const cents = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

function Field({ label, hint, value, onChange }: { label: string; hint: string; value: number; onChange: (n: number) => void }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-slate-900">{label}</label>
      <input id={id} type="number" inputMode="decimal" min={0} step={100} value={value} onChange={e => onChange(Math.max(0, Number(e.target.value) || 0))}
        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900" />
      <p className="mt-1 text-xs text-slate-600">{hint}</p>
    </div>
  );
}

export default function JanuaryPaymentCalculator() {
  const [tax26, setTax26] = useState(30000);
  const [tax25, setTax25] = useState(20000);
  const [withheld, setWithheld] = useState(12000);
  const [paid, setPaid] = useState(6000);
  const [high, setHigh] = useState(false);
  const highId = useId();

  const under1000 = tax26 - withheld < 1000;
  const target = Math.min(tax26 * 0.9, tax25 * (high ? 1.1 : 1));
  const january = under1000 ? 0 : Math.max(0, target - withheld - paid);
  const withReturn = Math.max(0, tax26 - withheld - paid - january);
  // Simple interest at the Q1 2027 underpayment rate, January 15 to April 15 (90 days).
  const cost = january * 0.08 * 90 / 365;

  return (
    <section aria-labelledby="january-calculator" className="not-prose my-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-900 sm:p-5">
      <h3 id="january-calculator" className="text-lg font-bold">January 15, 2027 payment calculator</h3>
      <p className="mt-1 text-sm text-slate-700">Uses the 90%, 100% and 110% targets in Form 1040-ES. Nothing is sent or saved.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="Expected 2026 total tax ($)" hint="Income plus self-employment tax, after refundable credits." value={tax26} onChange={setTax26} />
        <Field label="2025 total tax ($)" hint="From your 2025 return. This is not the balance you paid." value={tax25} onChange={setTax25} />
        <Field label="2026 federal withholding ($)" hint="Full-year total from pay stubs, pensions and 1099s." value={withheld} onChange={setWithheld} />
        <Field label="2026 estimated payments made ($)" hint="April, June and September, plus any refund applied." value={paid} onChange={setPaid} />
      </div>
      <label htmlFor={highId} className="mt-4 flex items-start gap-2 text-sm">
        <input id={highId} type="checkbox" checked={high} onChange={e => setHigh(e.target.checked)} className="mt-1 h-4 w-4 shrink-0" />
        <span>My 2025 adjusted gross income was above $150,000 ($75,000 if married filing separately for 2026)</span>
      </label>
      <dl className="mt-5 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <div className="rounded-lg bg-blue-50 p-3 ring-1 ring-blue-200">
          <dt className="text-sm text-slate-700">Pay by January 15 to reach your target</dt>
          <dd className="text-2xl font-black text-blue-900">{money(january)}</dd>
        </div>
        <div className="rounded-lg bg-white p-3 ring-1 ring-slate-200">
          <dt className="text-sm text-slate-600">Estimated balance left for your return</dt>
          <dd className="text-2xl font-black">{money(withReturn)}</dd>
        </div>
      </dl>
      <p className="mt-3 text-sm text-slate-700">
        {under1000
          ? 'You expect to owe less than $1,000 after withholding, so estimated payments are generally not required.'
          : january > 0
            ? `Your target is ${money(target)}. Leaving that January amount unpaid until April 15 would add about ${cents(cost)} at the 8% rate for early 2027.`
            : `Your target is ${money(target)}, and your withholding and payments already cover it. An earlier late installment can still carry a penalty.`}
      </p>
      <p className="mt-2 text-xs text-slate-600">Planning estimate. It does not cover farmers, fishers, a 2025 tax year shorter than 12 months, or the annualized income method.</p>
    </section>
  );
}
