'use client';

import { useId, useState } from 'react';
import { comparableLowestCosts, disclosedBorrowingCost } from '@/lib/mortgageDisclosureChecks';

type Offer = { name: string; total: string; principal: string };
const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
const rows = [
    ['total', 'Total paid (first figure)'],
    ['principal', 'Principal paid (second figure)'],
] as const;

export default function LoanEstimateCompare() {
    const id = useId();
    const [offers, setOffers] = useState<Offer[]>(['Lender 1', 'Lender 2', 'Lender 3'].map(name => ({ name, total: '', principal: '' })));
    const [confirmed, setConfirmed] = useState(false);
    const set = (i: number, k: keyof Offer, v: string) => setOffers(prev => prev.map((o, j) => j === i ? { ...o, [k]: v } : o));
    const costs = offers.map(o => disclosedBorrowingCost(o.total, o.principal));
    const lowest = comparableLowestCosts(costs, confirmed);

    return (
        <section className="not-prose my-8 rounded-2xl border border-slate-200 p-4 sm:p-6" aria-labelledby={id}>
            <h2 id={id} className="text-2xl font-black">Compare up to three Loan Estimates</h2>
            <p className="mt-1 text-sm text-slate-600">Copy both numbers from the <strong>In 5 Years</strong> box on page 3. Subtract principal paid from total paid to compare borrowing costs, including scheduled mortgage insurance and loan costs. For a loan that ends sooner, use the figures as disclosed; do not add payments after payoff. See the <a className="underline" href="https://www.consumerfinance.gov/owning-a-home/compare/compare-loan-estimates/">CFPB comparison guide</a>.</p>
            <label className="mt-4 flex items-start gap-2 text-sm">
                <input type="checkbox" checked={confirmed} onChange={e => setConfirmed(e.target.checked)} className="mt-1" />
                <span>Highlight the lowest cost only if the offers use the same loan amount, term, product type and lock assumptions.</span>
            </label>
            <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[540px] text-sm">
                    <thead><tr><th scope="col" className="p-2 text-left">Page 3 amount ($)</th>{offers.map((o, i) => <th scope="col" key={i} className="p-2"><input aria-label={`Name for offer ${i + 1}`} className="w-full rounded border border-slate-300 px-2 py-1 font-bold" value={o.name} onChange={e => set(i, 'name', e.target.value)} /></th>)}</tr></thead>
                    <tbody>
                        {rows.map(([k, label]) => <tr key={k} className="border-t border-slate-100"><th scope="row" className="p-2 text-left font-medium">{label}</th>{offers.map((o, i) => <td key={i} className="p-2"><input inputMode="decimal" aria-label={`${label}, offer ${i + 1}`} placeholder="e.g. 10000" className="w-full rounded border border-slate-300 px-2 py-1 tabular-nums" value={o[k]} onChange={e => set(i, k, e.target.value)} /></td>)}</tr>)}
                        <tr className="border-t-2 border-slate-300"><th scope="row" className="p-2 text-left">Disclosed borrowing cost</th>{costs.map((cost, i) => {
                            const entered = offers[i].total.trim() && offers[i].principal.trim();
                            return <td key={i} className={`p-2 tabular-nums font-black ${lowest[i] ? 'text-emerald-700' : ''}`}>{cost === null ? (entered ? 'Check amounts' : '—') : fmt(cost)}{lowest[i] ? ' • Lowest' : ''}</td>;
                        })}</tr>
                    </tbody>
                </table>
            </div>
            <p className="mt-3 text-xs text-slate-500">Enter dollars without commas or currency symbols. Check cash to close and the full monthly payment separately. If you plan to sell or refinance sooner, compare costs and remaining principal at that earlier date. This tool does not issue a Loan Estimate.</p>
        </section>
    );
}
