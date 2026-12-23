'use client';

import { useId, useState } from 'react';

function Pick({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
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

export default function NextDollar() {
  const [match, setMatch] = useState('partial');
  const [debt, setDebt] = useState('no');
  const [income, setIncome] = useState('under');
  const [plan, setPlan] = useState('ok');

  const steps: string[] = [];
  if (match === 'partial') steps.push('Raise your 401(k) contribution until you get the full employer match.');
  if (debt === 'yes') steps.push('Pay down credit card and other high-rate debt before you save more for retirement.');
  if (income === 'under') steps.push(plan === 'low' ? 'Send the next dollars to your 401(k) or a Roth IRA. Your plan is low cost, so either works.' : 'Put the next dollars in a Roth IRA, up to its annual limit.');
  if (income === 'range') steps.push('Work out your reduced Roth IRA limit first, then contribute only that amount.');
  if (income === 'over') steps.push('Use your 401(k), including its Roth option if it has one. Direct Roth IRA contributions are not allowed at your income.');
  if (!(income === 'over')) steps.push('Go back to the 401(k) with anything left, up to the employee limit.');

  return (
    <section aria-labelledby="next-dollar" className="not-prose my-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-900 sm:p-5">
      <h3 id="next-dollar" className="text-lg font-bold">Where should my next dollar go?</h3>
      <p className="mt-1 text-sm text-slate-700">A common savings order based on four answers. It is general education, not personal advice.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Pick label="Employer match" value={match} onChange={setMatch} options={[['partial', 'I am not getting all of it'], ['full', 'I already get all of it'], ['none', 'My employer has no match']]} />
        <Pick label="High-rate debt, such as credit cards" value={debt} onChange={setDebt} options={[['no', 'No'], ['yes', 'Yes']]} />
        <Pick label="Income against the Roth IRA limit" value={income} onChange={setIncome} options={[['under', 'Below the phase-out'], ['range', 'Inside the phase-out'], ['over', 'Above the phase-out']]} />
        <Pick label="Your 401(k) fund costs" value={plan} onChange={setPlan} options={[['ok', 'Not sure, or average'], ['low', 'Low-cost index funds'], ['high', 'High fees or few choices']]} />
      </div>
      <ol className="mt-4 list-decimal space-y-2 rounded-lg bg-white p-3 pl-8 text-sm ring-1 ring-slate-200" aria-live="polite">
        {steps.map(s => <li key={s}>{s}</li>)}
      </ol>
    </section>
  );
}
