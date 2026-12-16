'use client';
import { useState } from 'react';
import Link from 'next/link';

const TERMS = [36, 48, 60, 84];
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
/** Largest principal a fixed monthly payment repays at a given APR and term. */
const maxPrincipal = (payment: number, apr: number, months: number) => {
    const r = apr / 1200;
    return r === 0 ? payment * months : (payment * (1 - Math.pow(1 + r, -months))) / r;
};

export default function BorrowingPowerCalculator() {
    const [payText, setPayText] = useState('500');
    const [aprText, setAprText] = useState('12');
    const [feeText, setFeeText] = useState('0');
    const [term, setTerm] = useState(60);
    const pay = Number(payText), apr = Number(aprText), fee = Number(feeText);
    const valid = Number.isFinite(pay) && pay > 0 && pay <= 50_000 && Number.isFinite(apr) && apr >= 0 && apr <= 36 && Number.isFinite(fee) && fee >= 0 && fee < 20;
    const principal = valid ? maxPrincipal(pay, apr, term) : 0;
    const cash = principal * (1 - fee / 100);
    const interest = pay * term - principal;

    const field = 'mt-1 block w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-base outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-200';

    return (
        <section id="how-much-can-i-borrow" className="not-prose mx-auto my-8 max-w-4xl scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm sm:p-6" aria-labelledby="borrow-title">
            <h2 id="borrow-title" className="text-xl font-black sm:text-2xl">How much personal loan can I afford?</h2>
            <p className="mt-1 text-sm text-slate-700">Start from the monthly payment you can fit in your budget. This works backward to the largest loan that payment repays. Lenders decide the amount you qualify for using your credit, income and existing debts.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <label htmlFor="borrow-pay" className="text-sm font-semibold">Monthly payment you can afford ($)
                    <input id="borrow-pay" inputMode="decimal" value={payText} onChange={e => setPayText(e.target.value)} className={field} />
                </label>
                <label htmlFor="borrow-apr" className="text-sm font-semibold">Interest rate (%)
                    <input id="borrow-apr" inputMode="decimal" value={aprText} onChange={e => setAprText(e.target.value)} className={field} />
                </label>
                <label htmlFor="borrow-fee" className="text-sm font-semibold">Origination fee withheld (%)
                    <input id="borrow-fee" inputMode="decimal" value={feeText} onChange={e => setFeeText(e.target.value)} className={field} />
                </label>
            </div>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Loan term">
                {TERMS.map(t => (
                    <button key={t} type="button" onClick={() => setTerm(t)} aria-pressed={term === t}
                        className={`min-h-[40px] rounded-full border px-4 text-sm font-semibold transition motion-reduce:transition-none ${term === t ? 'border-sky-700 bg-sky-700 text-white' : 'border-slate-300 hover:border-sky-500'}`}>
                        {t / 12} years
                    </button>
                ))}
            </div>
            {!valid ? (
                <p className="mt-4 text-sm font-semibold text-rose-700" role="alert">Enter a payment above $0, a rate from 0% to 36% and a fee under 20%.</p>
            ) : (
                <div key={`${pay}-${apr}-${fee}-${term}`} className="mt-4 grid animate-fade-in gap-3 rounded-xl bg-sky-50 p-4 motion-reduce:animate-none sm:grid-cols-3" aria-live="polite">
                    <div>
                        <p className="text-xs font-semibold text-slate-600">Loan amount this payment repays</p>
                        <p className="text-2xl font-black text-sky-800">{usd(principal)}</p>
                    </div>
                    <div>
                        <p className="text-xs font-semibold text-slate-600">Cash you receive{fee > 0 ? ` after a ${fee}% fee` : ''}</p>
                        <p className="text-xl font-bold">{usd(cash)}</p>
                    </div>
                    <div>
                        <p className="text-xs font-semibold text-slate-600">Total interest over {term / 12} years</p>
                        <p className="text-xl font-bold">{usd(interest)}</p>
                    </div>
                </div>
            )}
            <p className="mt-3 text-xs text-slate-600">Estimate only, not a credit decision. To see how a new payment changes your debt-to-income ratio, use the <Link href="/calculators/dti" className="font-semibold text-sky-800 underline">DTI calculator</Link>.</p>
        </section>
    );
}
