'use client';

import { useId, useState } from 'react';

type Offer = { name: string; loan: number; rate: number; term: number; a: number; b: number; c: number; credits: number };
const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const pi = (loan: number, rate: number, years: number) => { const r = rate / 1200, n = years * 12; return r === 0 ? loan / n : loan * r / (1 - (1 + r) ** -n); };
function fiveYear(o: Offer) {
    const pay = pi(o.loan, o.rate, o.term); const r = o.rate / 1200;
    let bal = o.loan; for (let m = 0; m < 60; m++) bal = bal * (1 + r) - pay;
    const principal = o.loan - Math.max(0, bal);
    const upfront = o.a + o.b + o.c - o.credits;
    return { pay, upfront, costOfBorrowing: pay * 60 - principal + upfront };
}

export default function LoanEstimateCompare() {
    const id = useId();
    const [offers, setOffers] = useState<Offer[]>([
        { name: 'Lender 1', loan: 400000, rate: 6.875, term: 30, a: 1995, b: 1150, c: 2400, credits: 0 },
        { name: 'Lender 2', loan: 400000, rate: 6.625, term: 30, a: 5995, b: 1100, c: 2300, credits: 0 },
        { name: 'Lender 3', loan: 400000, rate: 7.0, term: 30, a: 1200, b: 1150, c: 2350, credits: 1500 },
    ]);
    const set = (i: number, k: keyof Offer, v: string) => setOffers(prev => prev.map((o, j) => j === i ? { ...o, [k]: k === 'name' ? v : Math.max(0, Number(v) || 0) } : o));
    const results = offers.map(fiveYear);
    const best = results.reduce((b, r, i) => (r.costOfBorrowing < results[b].costOfBorrowing ? i : b), 0);
    const rows: [keyof Offer, string, number?][] = [['loan', 'Loan amount ($)'], ['rate', 'Interest rate (%)', 0.125], ['term', 'Term (years)'], ['a', 'Section A: origination charges ($)'], ['b', 'Section B: services you cannot shop ($)'], ['c', 'Section C: services you can shop ($)'], ['credits', 'Lender credits, shown in Section J ($)']];
    return (
        <section className="not-prose my-8 rounded-2xl border border-slate-200 p-4 sm:p-6" aria-labelledby={id}>
            <h2 id={id} className="text-2xl font-black">Compare three Loan Estimates</h2>
            <p className="mt-1 text-sm text-slate-600">Copy each figure from page 2 of the Loan Estimate. The tool finds the 5-year cost of borrowing: interest, plus Sections A–C, minus lender credits. Prepaids, escrow and taxes (Sections E–H) are left out because they should match across lenders.</p>
            <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[560px] text-sm">
                    <thead><tr><th className="p-2 text-left">Item</th>{offers.map((o, i) => <th key={i} className="p-2"><input aria-label={`Name for offer ${i + 1}`} className="w-full rounded border border-slate-300 px-2 py-1 font-bold" value={o.name} onChange={e => set(i, 'name', e.target.value)} /></th>)}</tr></thead>
                    <tbody>
                        {rows.map(([k, label, step]) => <tr key={k} className="border-t border-slate-100"><th scope="row" className="p-2 text-left font-medium">{label}</th>{offers.map((o, i) => <td key={i} className="p-2"><input type="number" min={0} step={step ?? 1} aria-label={`${label}, ${o.name}`} className="w-full rounded border border-slate-300 px-2 py-1 tabular-nums" value={o[k] as number} onChange={e => set(i, k, e.target.value)} /></td>)}</tr>)}
                        <tr className="border-t-2 border-slate-300"><th scope="row" className="p-2 text-left">Monthly principal and interest</th>{results.map((r, i) => <td key={i} className="p-2 tabular-nums">{fmt(r.pay)}</td>)}</tr>
                        <tr className="border-t border-slate-100"><th scope="row" className="p-2 text-left">Lender and shoppable costs after credits</th>{results.map((r, i) => <td key={i} className="p-2 tabular-nums">{fmt(r.upfront)}</td>)}</tr>
                        <tr className="border-t border-slate-100"><th scope="row" className="p-2 text-left">5-year cost of borrowing</th>{results.map((r, i) => <td key={i} className={`p-2 tabular-nums font-black ${i === best ? 'text-emerald-700' : ''}`}>{fmt(r.costOfBorrowing)}{i === best ? ' ✓ lowest' : ''}</td>)}</tr>
                    </tbody>
                </table>
            </div>
            <p className="mt-3 text-xs text-slate-500">If you expect to sell or refinance sooner than five years, the offer with the lowest upfront costs often wins even at a higher rate. Lock dates and loan amounts must match for a fair comparison. Estimates only, not a lender quote.</p>
        </section>
    );
}
