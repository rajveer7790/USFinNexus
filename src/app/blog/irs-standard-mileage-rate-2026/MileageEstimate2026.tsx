'use client';

import { useState } from 'react';
import { estimateMileage2026, parseHundredths } from './estimate-mileage';

const fields = [
    { label: 'Business miles, Jan 1–Jun 30', hint: '72.5¢ per mile', optional: false },
    { label: 'Business miles, Jul 1–Dec 31', hint: '76¢ per mile', optional: false },
    { label: 'Eligible business parking ($)', hint: 'Optional', optional: true },
    { label: 'Eligible business tolls ($)', hint: 'Optional', optional: true },
] as const;
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const money = (value: number) => usd.format(value / 100);

export default function MileageEstimate2026() {
    const [inputs, setInputs] = useState(['', '', '', '']);
    const [first, second, parking, tolls] = fields.map((field, i) => parseHundredths(inputs[i], field.optional));
    const result = first !== null && second !== null && parking !== null && tolls !== null
        ? estimateMileage2026(first, second, parking, tolls) : null;
    const invalid = fields.some((field, i) => inputs[i].trim() !== '' && parseHundredths(inputs[i], field.optional) === null);
    return <section className="not-prose my-7 scroll-mt-24 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6" aria-labelledby="schedule-c-mileage">
        <h3 id="schedule-c-mileage" className="text-xl font-bold text-slate-950">2026 Schedule C mileage estimator</h3>
        <p className="mt-2 text-sm text-slate-700">For eligible Schedule C filers using standard mileage. Enter 0 if you drove no eligible miles in a period. Exclude commuting and personal trips.</p>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {fields.map((field, i) => <label className="block min-w-0 text-sm font-semibold text-slate-900" key={field.label}>
                {field.label} <span className="block text-xs font-normal text-slate-600">{field.hint}</span>
                <input type="text" inputMode="decimal" autoComplete="off" maxLength={10} value={inputs[i]}
                    className="mt-1 block w-full min-w-0 rounded-md border border-slate-500 bg-white px-3 py-2 text-base text-slate-950"
                    onChange={e => setInputs(prev => prev.map((value, index) => i === index ? e.target.value : value))} />
            </label>)}
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className="rounded border border-slate-600 px-3 py-2 text-sm font-semibold text-slate-900" onClick={() => setInputs(['5000','7000','120','85'])}>Try the example</button>
            <button type="button" className="rounded border border-slate-600 px-3 py-2 text-sm font-semibold text-slate-900" onClick={() => setInputs(['','','',''])}>Clear inputs</button>
        </div>
        <div aria-live="polite" className="mt-4 rounded-lg bg-white p-4 text-sm text-slate-900">
            {result ? <dl className="space-y-1">
                <div className="flex justify-between gap-3"><dt>Jan–Jun mileage</dt><dd>{money(result.first)}</dd></div>
                <div className="flex justify-between gap-3"><dt>Jul–Dec mileage</dt><dd>{money(result.second)}</dd></div>
                <div className="flex justify-between gap-3"><dt>Mileage subtotal</dt><dd>{money(result.mileage)}</dd></div>
                <div className="flex justify-between gap-3 border-t pt-2 font-bold"><dt>Estimated Schedule C line 9 total</dt><dd>{money(result.total)}</dd></div>
            </dl> : <p>{invalid ? 'Use numbers from 0 to 1,000,000 with up to two decimal places, without commas.' : 'Enter both mileage totals to see the estimate. Parking and tolls can be left blank.'}</p>}
        </div>
        <p className="mt-3 text-xs text-slate-700">The total is rounded after adding both periods and eligible costs. This is a deduction estimate, not a tax refund or tax due. Inputs are calculated in your browser.</p>
    </section>;
}
