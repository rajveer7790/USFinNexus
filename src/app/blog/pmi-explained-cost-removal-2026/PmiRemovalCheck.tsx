'use client';

import { useId, useState } from 'react';

const money = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const pct = (n: number) => `${(n * 100).toFixed(1)}%`;

function Field({ label, value, onChange, step }: { label: string; value: number; onChange: (n: number) => void; step: number }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold">{label}</label>
      <input id={id} type="number" inputMode="decimal" min={0} step={step} value={value} onChange={e => onChange(Math.max(0, Number(e.target.value) || 0))} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base" />
    </div>
  );
}

export default function PmiRemovalCheck() {
  const [original, setOriginal] = useState(400000);
  const [current, setCurrent] = useState(460000);
  const [balance, setBalance] = useState(340000);
  const [years, setYears] = useState(3);
  const [improved, setImproved] = useState(false);
  const id = useId();

  const ready = original > 0 && current > 0;
  const byOriginal = ready ? balance / original : 0;
  const byCurrent = ready ? balance / current : 0;
  const currentLimit = years > 5 ? 0.8 : years >= 2 ? 0.75 : improved ? 0.8 : null;
  const limit = improved && years < 5 ? Math.max(currentLimit ?? 0, years < 2 ? 0.8 : 0.75) : currentLimit;
  const originalOk = ready && byOriginal <= 0.8;
  const currentOk = ready && limit !== null && byCurrent <= limit;

  return (
    <section aria-labelledby={id + 'h'} className="not-prose my-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-900 sm:p-5">
      <h3 id={id + 'h'} className="text-lg font-bold">Can I ask to remove PMI now?</h3>
      <p className="mt-1 text-sm text-slate-700">For a one-unit main or second home with a Fannie Mae loan. Other investors can differ.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="Original value ($)" value={original} onChange={setOriginal} step={1000} />
        <Field label="Loan balance today ($)" value={balance} onChange={setBalance} step={1000} />
        <Field label="Estimated value today ($)" value={current} onChange={setCurrent} step={1000} />
        <Field label="Years since the loan began" value={years} onChange={setYears} step={0.5} />
      </div>
      <label htmlFor={id + 'i'} className="mt-4 flex items-start gap-2 text-sm">
        <input id={id + 'i'} type="checkbox" checked={improved} onChange={e => setImproved(e.target.checked)} className="mt-1 h-4 w-4 shrink-0" />
        <span>I made major improvements that raised the value, such as a kitchen remodel or added space</span>
      </label>
      {ready && <dl className="mt-4 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <div className={`rounded-lg p-3 ring-1 ${originalOk ? 'bg-emerald-50 ring-emerald-200' : 'bg-white ring-slate-200'}`}>
          <dt className="text-sm">Using the original value</dt>
          <dd className="text-xl font-black">{pct(byOriginal)} of value</dd>
          <dd className="mt-1 text-sm">{originalOk ? 'At or below 80%. You can ask in writing now.' : `Pay the balance down by ${money(balance - original * 0.8)} to reach 80%.`}</dd>
        </div>
        <div className={`rounded-lg p-3 ring-1 ${currentOk ? 'bg-emerald-50 ring-emerald-200' : 'bg-white ring-slate-200'}`}>
          <dt className="text-sm">Using today&apos;s value</dt>
          <dd className="text-xl font-black">{pct(byCurrent)} of value</dd>
          <dd className="mt-1 text-sm">{limit === null ? 'Under two years, a higher market value alone does not qualify.' : currentOk ? `Within the ${limit * 100}% limit. Ask the servicer to order its valuation.` : `The limit is ${limit * 100}%. You would need a value of about ${money(balance / limit)}.`}</dd>
        </div>
      </dl>}
      <p className="mt-3 text-xs text-slate-600">You also need to be current, with no payment 30 days late in the past 12 months or 60 days late in the past 24.</p>
    </section>
  );
}
