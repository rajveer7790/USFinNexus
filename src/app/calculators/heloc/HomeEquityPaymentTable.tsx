'use client';
import { useState } from 'react';

const AMOUNTS = [25_000, 50_000, 75_000, 100_000, 150_000, 200_000];
const TERMS = [5, 10, 15, 20];
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const pi = (p: number, rate: number, years: number) => {
    const m = rate / 1200, n = years * 12;
    return m === 0 ? p / n : (p * m) / (1 - Math.pow(1 + m, -n));
};

export default function HomeEquityPaymentTable() {
    const [rateText, setRateText] = useState('8.5');
    const [pick, setPick] = useState<{ a: number; t: number }>({ a: 100_000, t: 10 });
    const rate = Number(rateText);
    const valid = Number.isFinite(rate) && rate >= 0 && rate <= 25;
    const sel = valid ? pi(pick.a, rate, pick.t) : 0;

    return (
        <section className="not-prose mx-auto my-8 max-w-4xl rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm sm:p-6" aria-labelledby="he-table-title">
            <h2 id="he-table-title" className="text-xl font-black sm:text-2xl">Home equity loan and HELOC payment table</h2>
            <p className="mt-1 text-sm text-slate-700">Monthly payment by amount and term. Change the rate to match your quote; tap any cell to see total interest.</p>
            <div className="mt-4 flex flex-wrap items-end gap-3">
                <label htmlFor="he-rate" className="text-sm font-semibold">Interest rate (%)
                    <input id="he-rate" inputMode="decimal" value={rateText} onChange={e => setRateText(e.target.value)}
                        className="mt-1 block w-28 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-base outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-200" />
                </label>
                <div className="flex gap-2" role="group" aria-label="Rate presets">
                    {['7.5', '8.5', '9.5', '10.5'].map(r => (
                        <button key={r} type="button" onClick={() => setRateText(r)} aria-pressed={rateText === r}
                            className={`rounded-full border px-3 py-1.5 text-sm font-semibold transition motion-reduce:transition-none ${rateText === r ? 'border-sky-700 bg-sky-700 text-white' : 'border-slate-300 hover:border-sky-500'}`}>{r}%</button>
                    ))}
                </div>
            </div>
            {!valid ? <p className="mt-4 text-sm font-semibold text-rose-700">Enter a rate from 0% to 25%.</p> : (
                <>
                    <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
                        <table className="w-full min-w-[560px] text-right text-sm tabular-nums">
                            <caption className="sr-only">Monthly payment at {rate}% for each loan amount and term</caption>
                            <thead className="bg-slate-50 text-xs uppercase text-slate-600">
                                <tr>
                                    <th scope="col" className="p-2.5 text-left">Amount</th>
                                    <th scope="col" className="p-2.5">HELOC draw<br /><span className="normal-case">interest-only</span></th>
                                    {TERMS.map(t => <th key={t} scope="col" className="p-2.5">{t}-year<br /><span className="normal-case">fixed loan</span></th>)}
                                </tr>
                            </thead>
                            <tbody>
                                {AMOUNTS.map(a => (
                                    <tr key={a} className="border-t border-slate-100">
                                        <th scope="row" className="p-2.5 text-left font-bold">{usd(a)}</th>
                                        <td className="p-2.5 text-slate-600">{usd((a * rate) / 1200)}</td>
                                        {TERMS.map(t => {
                                            const on = pick.a === a && pick.t === t;
                                            return (
                                                <td key={t} className="p-1">
                                                    <button type="button" onClick={() => setPick({ a, t })} aria-pressed={on}
                                                        className={`w-full rounded-lg px-2 py-1.5 text-right font-semibold transition motion-reduce:transition-none ${on ? 'bg-sky-700 text-white shadow' : 'hover:bg-sky-50'}`}>
                                                        {usd(pi(a, rate, t))}
                                                    </button>
                                                </td>
                                            );
                                        })}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div key={`${pick.a}-${pick.t}-${rate}`} className="mt-4 grid animate-fade-in gap-3 rounded-xl bg-sky-50 p-4 motion-reduce:animate-none sm:grid-cols-3" aria-live="polite">
                        <div><p className="text-xs font-semibold text-slate-600">{usd(pick.a)} over {pick.t} years at {rate}%</p><p className="text-2xl font-black text-sky-800">{usd(sel)}/mo</p></div>
                        <div><p className="text-xs font-semibold text-slate-600">Total interest</p><p className="text-xl font-bold">{usd(sel * pick.t * 12 - pick.a)}</p></div>
                        <div><p className="text-xs font-semibold text-slate-600">Same balance, HELOC interest-only</p><p className="text-xl font-bold">{usd((pick.a * rate) / 1200)}/mo</p></div>
                    </div>
                </>
            )}
            <p className="mt-3 text-xs text-slate-600">Principal and interest only, fixed rate, monthly payments. Rates are inputs, not offers. Interest-only HELOC payments pay no principal, and a variable rate can change. Closing costs and fees are not included.</p>
        </section>
    );
}
