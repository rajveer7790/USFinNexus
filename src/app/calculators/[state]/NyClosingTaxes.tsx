'use client';

import { useId, useState } from 'react';

const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

/** NYS real estate transfer tax rules from tax.ny.gov (rptidx.htm). */
export default function NyClosingTaxes() {
    const id = useId();
    const [price, setPrice] = useState(1250000);
    const [nyc, setNyc] = useState(true);
    const base = Math.ceil(price / 500) * 2;
    const nycAdditional = nyc && price >= 3000000 ? Math.ceil(price / 500) * 1.25 : 0;
    const mansion = price >= 1000000 ? price * 0.01 : 0;
    return (
        <section className="mx-auto mt-8 max-w-4xl rounded-2xl border border-slate-200 p-5" aria-labelledby={id}>
            <h2 id={id} className="text-xl font-bold">New York mansion tax and state transfer tax estimate</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <label className="block text-sm font-semibold" htmlFor={id + 'p'}>Purchase price ($)
                    <input id={id + 'p'} type="number" min={0} step={10000} className="glass-input mt-1" value={price} onChange={e => setPrice(Math.max(0, +e.target.value))} /></label>
                <label className="flex items-center gap-2 text-sm font-semibold sm:mt-6"><input type="checkbox" className="h-4 w-4" checked={nyc} onChange={e => setNyc(e.target.checked)} /> Property is in New York City</label>
            </div>
            <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <div className="rounded-lg bg-slate-50 p-3"><dt className="font-semibold">Mansion tax, paid by the buyer</dt><dd className="text-lg font-black">{mansion ? fmt(mansion) : 'None (under $1 million)'}</dd><dd className="text-xs text-slate-600">1% of the full price on residences at $1 million or more.</dd></div>
                <div className="rounded-lg bg-slate-50 p-3"><dt className="font-semibold">NYS transfer tax, normally paid by the seller</dt><dd className="text-lg font-black">{fmt(base + nycAdditional)}</dd><dd className="text-xs text-slate-600">$2 per $500 (0.4%){nycAdditional ? ', plus $1.25 per $500 for NYC residential sales of $3 million or more' : ''}.</dd></div>
            </dl>
            {nyc && price >= 2000000 && <p className="mt-3 text-sm text-amber-900">NYC sales of $2 million or more also owe the buyer-paid supplemental tax, an incremental rate from 0.25% to 2.9% by price band. Use the schedule in Form TP-584-NYC instructions; it is not included above.</p>}
            <p className="mt-3 text-xs text-slate-500">Not included: the NYC Real Property Transfer Tax, the mortgage recording tax (rates depend on the loan amount and property type; ask your attorney for the ACRIS figure) and title charges. If the buyer does not pay the mansion tax, the seller becomes liable. Source: <a className="underline" href="https://www.tax.ny.gov/bus/transfer/rptidx.htm">NYS Department of Taxation and Finance</a>.</p>
        </section>
    );
}
