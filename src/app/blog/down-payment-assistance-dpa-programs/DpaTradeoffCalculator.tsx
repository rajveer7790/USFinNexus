'use client';
import { useState } from 'react';

type Kind = 'grant' | 'forgivable' | 'deferred' | 'repayable';
const KINDS: { id: Kind; label: string; note: string }[] = [
    { id: 'grant', label: 'Grant', note: 'Never repaid' },
    { id: 'forgivable', label: 'Forgivable loan', note: 'Wiped out if you stay' },
    { id: 'deferred', label: 'Deferred 0% loan', note: 'Repaid when you sell or refinance' },
    { id: 'repayable', label: 'Repayable 2nd loan', note: 'Monthly payment' },
];
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const pmt = (p: number, apr: number, months: number) => {
    if (p <= 0) return 0;
    const r = apr / 1200;
    return r === 0 ? p / months : (p * r) / (1 - Math.pow(1 + r, -months));
};
const num = (s: string) => Number(s.replace(/[$,\s]/g, ''));

export default function DpaTradeoffCalculator() {
    const [priceT, setPriceT] = useState('350,000');
    const [cashT, setCashT] = useState('12,250');
    const [dpaT, setDpaT] = useState('18,000');
    const [rateT, setRateT] = useState('6.5');
    const [kind, setKind] = useState<Kind>('forgivable');
    const [forgiveT, setForgiveT] = useState('5');
    const [secondRateT, setSecondRateT] = useState('3');
    const [sellT, setSellT] = useState('4');

    const price = num(priceT), cash = num(cashT), dpa = num(dpaT), rate = num(rateT);
    const forgive = num(forgiveT), secondRate = num(secondRateT), sell = num(sellT);
    const ok = [price, cash, dpa, rate, forgive, secondRate, sell].every(Number.isFinite)
        && price > 0 && cash >= 0 && dpa >= 0 && cash + dpa < price && rate >= 0 && rate <= 20
        && forgive >= 0 && forgive <= 30 && secondRate >= 0 && secondRate <= 15 && sell >= 0 && sell <= 30;

    const loanWithout = price - cash;
    const loanWith = price - cash - dpa;
    const firstWithout = pmt(loanWithout, rate, 360);
    const firstWith = pmt(loanWith, rate, 360);
    const second = kind === 'repayable' ? pmt(dpa, secondRate, 360) : 0;
    const monthlySaving = firstWithout - (firstWith + second);
    const owedAtSale = (() => {
        if (kind === 'grant') return 0;
        if (kind === 'forgivable') return sell >= forgive ? 0 : dpa;
        if (kind === 'deferred') return dpa;
        const r = secondRate / 1200, k = Math.min(sell * 12, 360);
        if (r === 0) return Math.max(0, dpa - second * k);
        return Math.max(0, dpa * Math.pow(1 + r, k) - second * ((Math.pow(1 + r, k) - 1) / r));
    })();
    const ltvWithout = (loanWithout / price) * 100, ltvWith = (loanWith / price) * 100;

    const field = 'mt-1 block w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-base text-slate-900 outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-200';

    return (
        <section className="not-prose my-8 rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm sm:p-6" aria-labelledby="dpa-calc-title">
            <p className="text-xs font-bold uppercase tracking-widest text-sky-700">Interactive</p>
            <h3 id="dpa-calc-title" className="mt-1 text-xl font-black sm:text-2xl">Is this down payment assistance worth it?</h3>
            <p className="mt-1 text-sm text-slate-700">Enter an offer. The tool compares your payment with and without the help, and shows what you could owe if you sell early. It assumes the assistance lowers your first mortgage and a 30-year fixed loan, before taxes, insurance and mortgage insurance.</p>

            <div className="mt-4 grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <label htmlFor="dpa-price" className="text-sm font-semibold">Home price ($)<input id="dpa-price" inputMode="decimal" value={priceT} onChange={e => setPriceT(e.target.value)} className={field} /></label>
                <label htmlFor="dpa-cash" className="text-sm font-semibold">Your own down payment ($)<input id="dpa-cash" inputMode="decimal" value={cashT} onChange={e => setCashT(e.target.value)} className={field} /></label>
                <label htmlFor="dpa-amount" className="text-sm font-semibold">Assistance amount ($)<input id="dpa-amount" inputMode="decimal" value={dpaT} onChange={e => setDpaT(e.target.value)} className={field} /></label>
                <label htmlFor="dpa-rate" className="text-sm font-semibold">Mortgage rate (%)<input id="dpa-rate" inputMode="decimal" value={rateT} onChange={e => setRateT(e.target.value)} className={field} /></label>
            </div>

            <fieldset className="mt-4">
                <legend className="text-sm font-semibold">Type of assistance</legend>
                <div className="mt-2 grid grid-cols-2 gap-2 lg:grid-cols-4">
                    {KINDS.map(k => (
                        <button key={k.id} type="button" onClick={() => setKind(k.id)} aria-pressed={kind === k.id}
                            className={`rounded-xl border p-3 text-left transition motion-reduce:transition-none ${kind === k.id ? 'border-sky-700 bg-sky-700 text-white shadow' : 'border-slate-300 bg-white hover:border-sky-500'}`}>
                            <span className="block text-sm font-bold">{k.label}</span>
                            <span className={`block text-xs ${kind === k.id ? 'text-sky-100' : 'text-slate-600'}`}>{k.note}</span>
                        </button>
                    ))}
                </div>
            </fieldset>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {kind === 'forgivable' && <label htmlFor="dpa-forgive" className="text-sm font-semibold">Fully forgiven after (years)<input id="dpa-forgive" inputMode="numeric" value={forgiveT} onChange={e => setForgiveT(e.target.value)} className={field} /></label>}
                {kind === 'repayable' && <label htmlFor="dpa-second" className="text-sm font-semibold">Second-loan rate (%), 30 years<input id="dpa-second" inputMode="decimal" value={secondRateT} onChange={e => setSecondRateT(e.target.value)} className={field} /></label>}
                <label htmlFor="dpa-sell" className="text-sm font-semibold">If I sell or refinance in year<input id="dpa-sell" inputMode="numeric" value={sellT} onChange={e => setSellT(e.target.value)} className={field} /></label>
            </div>

            {!ok ? (
                <p className="mt-4 text-sm font-semibold text-rose-700" role="alert">Check the numbers: your cash plus assistance must be less than the price, the rate 0–20%, and years 0–30.</p>
            ) : (
                <div key={`${kind}-${price}-${cash}-${dpa}-${rate}-${forgive}-${secondRate}-${sell}`} className="mt-5 animate-fade-in motion-reduce:animate-none" aria-live="polite">
                    <div className="grid gap-3 sm:grid-cols-3">
                        <div className="rounded-xl bg-sky-50 p-4">
                            <p className="text-xs font-semibold text-slate-600">Monthly payment with help</p>
                            <p className="text-2xl font-black text-sky-800">{usd(firstWith + second)}</p>
                            <p className="text-xs text-slate-600">vs {usd(firstWithout)} without</p>
                        </div>
                        <div className={`rounded-xl p-4 ${monthlySaving >= 0 ? 'bg-emerald-50' : 'bg-rose-50'}`}>
                            <p className="text-xs font-semibold text-slate-600">{monthlySaving >= 0 ? 'You save each month' : 'You pay more each month'}</p>
                            <p className={`text-2xl font-black ${monthlySaving >= 0 ? 'text-emerald-800' : 'text-rose-800'}`}>{usd(Math.abs(monthlySaving))}</p>
                            <p className="text-xs text-slate-600">Loan-to-value {ltvWith.toFixed(1)}% vs {ltvWithout.toFixed(1)}%</p>
                        </div>
                        <div className={`rounded-xl p-4 ${owedAtSale > 0 ? 'bg-amber-50' : 'bg-emerald-50'}`}>
                            <p className="text-xs font-semibold text-slate-600">Assistance owed if you leave in year {sell}</p>
                            <p className={`text-2xl font-black ${owedAtSale > 0 ? 'text-amber-800' : 'text-emerald-800'}`}>{usd(owedAtSale)}</p>
                            <p className="text-xs text-slate-600">{kind === 'grant' ? 'Grants are not repaid.' : kind === 'forgivable' ? (owedAtSale ? `Not yet forgiven (needs ${forgive} years).` : 'Fully forgiven by then.') : kind === 'deferred' ? 'Due in full on sale or refinance.' : 'Remaining balance of the second loan.'}</p>
                        </div>
                    </div>
                    <div className="mt-4" aria-hidden="true">
                        <div className="flex h-4 overflow-hidden rounded-full bg-slate-100">
                            <div className="bg-slate-400" style={{ width: `${(cash / price) * 100}%` }} />
                            <div className="bg-emerald-500" style={{ width: `${(dpa / price) * 100}%` }} />
                            <div className="bg-sky-700" style={{ width: `${(loanWith / price) * 100}%` }} />
                        </div>
                    </div>
                    <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-700">
                        <li><span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-slate-400" />Your cash {usd(cash)}</li>
                        <li><span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />Assistance {usd(dpa)}</li>
                        <li><span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-sky-700" />First mortgage {usd(loanWith)}</li>
                    </ul>
                    <p className="mt-3 text-xs text-slate-600">Some forgivable programs forgive a share each year instead of all at once, and some charge a higher first-mortgage rate. Use the exact terms in your offer.</p>
                </div>
            )}
        </section>
    );
}
