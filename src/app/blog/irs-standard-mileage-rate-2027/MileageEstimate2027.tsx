'use client';

import { useState } from 'react';
import Link from 'next/link';
import { parseHundredths } from '../irs-standard-mileage-rate-2026/estimate-mileage';
import { estimateMileage2027 } from './estimate-mileage';

const fields = [
    { label: 'Eligible business miles in 2027', hint: '76.5¢ per mile', optional: false },
    { label: 'Eligible business parking ($)', hint: 'Optional', optional: true },
    { label: 'Eligible business tolls ($)', hint: 'Optional', optional: true },
] as const;
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const money = (value: number) => usd.format(value / 100);

export default function MileageEstimate2027() {
    const [inputs, setInputs] = useState(['', '', '']);
    const [miles, parking, tolls] = fields.map((field, i) => parseHundredths(inputs[i], field.optional));
    const result = miles !== null && parking !== null && tolls !== null
        ? estimateMileage2027(miles, parking, tolls) : null;
    const invalid = fields.some((field, i) => inputs[i].trim() !== '' && parseHundredths(inputs[i], field.optional) === null);
    return <section className="not-prose my-7 scroll-mt-24 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6" aria-labelledby="schedule-c-mileage-2027">
        <h3 id="schedule-c-mileage-2027" className="text-xl font-bold text-slate-950">2027 Schedule C mileage estimator</h3>
        <p className="mt-2 text-sm text-slate-700">For eligible self-employed filers using the standard mileage method. Include only qualifying business trips in 2027, not personal trips or commuting.</p>
        <p className="mt-2 text-sm text-slate-700">Filing your 2026 return in 2027? Use the <Link className="font-semibold text-blue-800 underline" href="/blog/irs-standard-mileage-rate-2026#schedule-c-mileage">2026 split-rate estimator</Link> instead.</p>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {fields.map((field, i) => <label className={`block min-w-0 text-sm font-semibold text-slate-900 ${i === 0 ? 'sm:col-span-2' : ''}`} key={field.label}>
                {field.label} <span className="block text-xs font-normal text-slate-600">{field.hint}</span>
                <input type="text" inputMode="decimal" autoComplete="off" maxLength={10} value={inputs[i]}
                    className="mt-1 block w-full min-w-0 rounded-md border border-slate-500 bg-white px-3 py-2 text-base text-slate-950"
                    aria-invalid={inputs[i].trim() !== '' && parseHundredths(inputs[i], field.optional) === null}
                    onChange={e => setInputs(prev => prev.map((value, index) => i === index ? e.target.value : value))} />
            </label>)}
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className="rounded border border-slate-600 bg-white px-3 py-2 text-sm font-semibold text-slate-900" onClick={() => setInputs(['6000', '120', '85'])}>Try the example</button>
            <button type="button" className="rounded border border-slate-600 bg-white px-3 py-2 text-sm font-semibold text-slate-900" onClick={() => setInputs(['', '', ''])}>Clear inputs</button>
        </div>
        <div aria-live="polite" className="mt-4 rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-900">
            {result && parking !== null && tolls !== null ? <dl className="space-y-2">
                <div className="flex flex-wrap justify-between gap-x-3 gap-y-1"><dt>Business mileage</dt><dd>{money(result.mileage)}</dd></div>
                <div className="flex flex-wrap justify-between gap-x-3 gap-y-1"><dt>Eligible parking and tolls</dt><dd>{money(parking + tolls)}</dd></div>
                <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 border-t border-slate-200 pt-3 font-bold"><dt>Estimated business deduction</dt><dd className="text-lg">{money(result.total)}</dd></div>
            </dl> : <p>{invalid ? 'Use numbers from 0 to 1,000,000 with up to two decimal places, without commas.' : 'Enter your business mileage (or 0) to see the estimate. Parking and tolls can be left blank.'}</p>}
        </div>
        <p className="mt-3 text-xs text-slate-700">This estimates a deductible expense, not your tax savings, refund or reimbursement. Do not add fuel or other costs already covered by standard mileage. Inputs are calculated in your browser.</p>
    </section>;
}
