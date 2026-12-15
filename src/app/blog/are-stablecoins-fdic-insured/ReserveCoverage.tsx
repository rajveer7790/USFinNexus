'use client';
import { useState } from 'react';

const LIMIT = 250_000;
const STOPS = [1_000_000, 10_000_000, 100_000_000, 1_000_000_000, 10_000_000_000];
const usd = (n: number) => n >= 1e9 ? `$${(n / 1e9).toLocaleString('en-US', { maximumFractionDigits: 1 })} billion` : n >= 1e6 ? `$${(n / 1e6).toLocaleString('en-US', { maximumFractionDigits: 1 })} million` : `$${Math.round(n).toLocaleString('en-US')}`;

export default function ReserveCoverage() {
    const [i, setI] = useState(2);
    const [holding, setHolding] = useState('5000');
    const reserves = STOPS[i];
    const insuredShare = Math.min(LIMIT / reserves, 1);
    const h = Number(holding.replace(/[$,\s]/g, ''));
    const validH = Number.isFinite(h) && h >= 0 && h <= 1e9;
    const pct = insuredShare * 100;

    return (
        <section className="not-prose my-8 rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-sm" aria-labelledby="reserve-sim-title">
            <h3 id="reserve-sim-title" className="text-lg font-black">Why reserve deposits don’t insure your coins</h3>
            <p className="mt-1 text-sm text-slate-700">Move the slider to set how much of an issuer’s reserves sit as deposits at one bank. The FDIC insures the issuer, not you, for up to $250,000 at that bank in total.</p>
            <label htmlFor="reserve-slider" className="mt-4 block text-sm font-semibold">Reserve deposits at one bank: <span className="text-sky-800">{usd(reserves)}</span></label>
            <input id="reserve-slider" type="range" min={0} max={STOPS.length - 1} step={1} value={i} onChange={e => setI(Number(e.target.value))} className="mt-2 w-full accent-sky-700" aria-valuetext={usd(reserves)} />
            <div className="mt-4 space-y-3" aria-live="polite">
                <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-600"><span>Reserves at the bank</span><span>{usd(reserves)}</span></div>
                    <div className="mt-1 h-5 w-full rounded-full bg-sky-200" />
                </div>
                <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-600"><span>FDIC-insured portion (to the issuer)</span><span>{pct >= 1 ? pct.toFixed(1) : String(Number(pct.toPrecision(2)))}%</span></div>
                    <div className="mt-1 h-5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-emerald-500 transition-[width] duration-700 ease-out motion-reduce:transition-none" style={{ width: `${Math.max(pct, 0.6)}%` }} />
                    </div>
                </div>
            </div>
            <label htmlFor="reserve-holding" className="mt-5 block text-sm font-semibold">Your stablecoin holding ($)</label>
            <input id="reserve-holding" inputMode="decimal" value={holding} onChange={e => setHolding(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-base outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-200 sm:w-60" />
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-rose-50 p-3"><p className="text-xs font-semibold text-rose-900">FDIC insurance paid to you if that bank fails</p><p className="text-2xl font-black text-rose-700">$0</p></div>
                <div className="rounded-xl bg-slate-50 p-3"><p className="text-xs font-semibold text-slate-700">What still backs your {validH ? usd(h) : 'holding'}</p><p className="text-sm font-bold text-slate-900">The issuer’s reserves and your priority claim on them, plus your right to redeem</p></div>
            </div>
            <p className="mt-3 text-xs text-slate-600">Illustration of 12 CFR 330.11(a)(3) as amended by the FDIC’s final rule. Reserves can also be held in Treasury bills and other assets the GENIUS Act allows, which deposit insurance never covers.</p>
        </section>
    );
}
