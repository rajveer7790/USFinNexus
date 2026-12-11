'use client';

import { useMemo, useState } from 'react';
import { calcMonthlyPI, formatCurrency } from '@/lib/formulas';
import { fhaInvestmentPriceCeiling } from '@/lib/mortgageDisclosureChecks';

type Program = 'conventional' | 'fha' | 'va';
const PROGRAMS: Record<Program, { label: string; front: number | null; back: number; note: string }> = {
    conventional: { label: 'Conventional 28/36', front: 0.28, back: 0.36, note: 'Classic 28% housing / 36% total-debt planning guide. Fannie Mae automated underwriting can approve higher DTIs.' },
    fha: { label: 'FHA 31/43', front: 0.31, back: 0.43, note: 'HUD manual-underwriting benchmark. Includes 1.75% upfront MIP financed and 0.55% annual MIP; automated approvals can go higher.' },
    va: { label: 'VA 41%', front: null, back: 0.41, note: 'VA uses a 41% total-debt guide plus a residual-income test; there is no housing-ratio cap. Includes a financed first-use funding fee and no monthly mortgage insurance.' },
};

/** VA purchase funding fee, first use, by down payment share (VA.gov table). */
function vaFee(downShare: number) { return downShare >= 0.1 ? 0.0125 : downShare >= 0.05 ? 0.015 : 0.0215; }

export default function ProgramAffordability({ income, debts, downPayment, rate, term, taxRate, insurance, hoa }: { income: number; debts: number; downPayment: number; rate: number; term: number; taxRate: number; insurance: number; hoa: number }) {
    const [program, setProgram] = useState<Program>('fha');
    const rows = useMemo(() => (Object.keys(PROGRAMS) as Program[]).map((key) => {
        const p = PROGRAMS[key];
        const cost = (price: number) => {
            const base = Math.max(0, price - downPayment);
            const share = price > 0 ? downPayment / price : 0;
            let loan = base; let mi = 0;
            if (key === 'fha') { loan = base * 1.0175; mi = base * 0.0055 / 12; }
            else if (key === 'va') { loan = base * (1 + vaFee(share)); }
            else if (base / Math.max(price, 1) > 0.8) { mi = base * 0.005 / 12; }
            return calcMonthlyPI(loan, rate, term) + price * taxRate / 1200 + insurance / 12 + hoa + mi;
        };
        const budget = Math.min(p.front === null ? Infinity : income * p.front, income * p.back - debts);
        let price = 0;
        const upper = key === 'fha' ? Math.min(50_000_000, fhaInvestmentPriceCeiling(downPayment)) : 50_000_000;
        if (budget > 0 && Number.isFinite(budget) && upper > 0 && upper >= downPayment) {
            let lo = downPayment, hi = upper;
            for (let i = 0; i < 70; i++) { const mid = (lo + hi) / 2; if (cost(mid) > budget) hi = mid; else lo = mid; }
            price = cost(lo) <= budget ? lo : 0;
        }
        return { key, ...p, price, payment: price > 0 ? cost(price) : 0 };
    }), [income, debts, downPayment, rate, term, taxRate, insurance, hoa]);
    const active = rows.find((r) => r.key === program)!;

    return (
        <section className="glass-card p-5 sm:p-6" aria-labelledby="program-affordability">
            <h2 id="program-affordability" className="font-black">Affordability by loan program</h2>
            <p className="text-sm text-gray-500 mt-1">Same income, debts, down payment and rate, tested against each program&apos;s published DTI benchmark.</p>
            <div className="glass-tab-list p-1 flex gap-1 mt-4" role="tablist" aria-label="Loan program">
                {rows.map((r) => (
                    <button key={r.key} type="button" role="tab" aria-selected={program === r.key} onClick={() => setProgram(r.key)} className={`flex-1 py-2 rounded-lg text-xs font-black ${program === r.key ? 'bg-indigo-500 text-white' : 'text-gray-500'}`}>{r.label}</button>
                ))}
            </div>
            <div className="mt-4 rounded-xl border border-gray-200 p-4">
                <p className="text-xs uppercase tracking-wider text-gray-500">{active.label} estimated home price</p>
                <p className="text-3xl font-black mt-1 tabular-nums">{active.price > 0 ? formatCurrency(active.key === 'fha' ? Math.floor(active.price) : active.price, 0) : active.key === 'fha' && !fhaInvestmentPriceCeiling(downPayment) ? 'Add eligible down payment funds' : 'No price fits these assumptions'}</p>
                {active.price > 0 && <p className="text-sm mt-1">Estimated monthly housing payment: <strong>{formatCurrency(active.payment, 0)}</strong></p>}
                {active.key === 'fha' && <p className="text-sm mt-1">The FHA estimate also checks a minimum investment of 3.5% of adjusted value. This tool assumes adjusted value equals purchase price and counts only the funds entered above. Eligible gifts or assistance may count if your lender accepts them. Closing costs are separate.{active.price > 0 ? ` Modeled minimum investment: ${formatCurrency(Math.ceil((Math.floor(active.price) * 35) / 1000), 0)}.` : ''}</p>}
                <p className="text-xs text-gray-500 mt-2">{active.note}</p>
            </div>
            <div className="overflow-x-auto mt-4">
                <table className="w-full text-sm">
                    <thead><tr className="text-left text-gray-500"><th className="py-2 pr-2">Program</th><th className="py-2 pr-2">Housing cap</th><th className="py-2 pr-2">Total-debt cap</th><th className="py-2">Home price</th></tr></thead>
                    <tbody>{rows.map((r) => <tr key={r.key} className="border-t border-gray-100"><td className="py-2 pr-2 font-semibold">{r.label}</td><td className="py-2 pr-2">{r.front === null ? 'None' : `${Math.round(r.front * 100)}%`}</td><td className="py-2 pr-2">{Math.round(r.back * 100)}%</td><td className="py-2 tabular-nums">{r.price > 0 ? formatCurrency(r.key === 'fha' ? Math.floor(r.price) : r.price, 0) : '—'}</td></tr>)}</tbody>
                </table>
            </div>
            <p className="text-xs text-gray-500 mt-3">Benchmarks from the <a className="underline" href="https://www.hud.gov/hud-partners/single-family-handbook-4000-1">HUD Handbook 4000.1</a>, <a className="underline" href="https://www.ecfr.gov/current/title-38/section-36.4340">38 CFR 36.4340 (VA)</a> and <a className="underline" href="https://selling-guide.fanniemae.com/sel/b3-6-02/debt-income-ratios">Fannie Mae Selling Guide B3-6-02</a>. Lenders can approve higher ratios with compensating factors; this is a planning estimate, not approval.</p>
        </section>
    );
}
