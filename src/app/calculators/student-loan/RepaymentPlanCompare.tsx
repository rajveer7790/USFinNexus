'use client';

import { useId, useMemo, useState } from 'react';

const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
/** RAP base payment, 20 U.S.C. 1087e(q)(2)(B)(iv): whole-AGI percentage by $10,000 band. */
function rapMonthly(agi: number, dependents: number) {
    const base = agi <= 10000 ? 120 : agi * Math.min(10, Math.ceil(agi / 10000) - 1) / 100;
    return Math.max(10, base / 12 - 50 * dependents);
}
/** 2026 HHS poverty guideline, 48 states and D.C.: $15,960 for one person, plus $5,680 each. */
const poverty2026 = (size: number) => 15960 + 5680 * Math.max(0, size - 1);

export default function RepaymentPlanCompare({ balance, rate }: { balance: number; rate: number }) {
    const id = useId();
    const [agi, setAgi] = useState(55000);
    const [family, setFamily] = useState(1);
    const [newBorrower, setNewBorrower] = useState(true);
    const r = useMemo(() => {
        const i = rate / 1200;
        const standard = i === 0 ? balance / 120 : balance * i / (1 - (1 + i) ** -120);
        const rap = Math.min(rapMonthly(agi, Math.max(0, family - 1)), Math.max(balance, 0));
        const discretionary = Math.max(0, agi - 1.5 * poverty2026(family));
        const ibr = Math.min(discretionary * (newBorrower ? 0.10 : 0.15) / 12, standard);
        return { standard, rap, ibr, interest: balance * i, discretionary };
    }, [agi, family, newBorrower, balance, rate]);
    const rows: [string, number, string][] = [
        ['Standard 10-year', r.standard, 'Fixed payment; loan paid off in 120 months.'],
        ['Repayment Assistance Plan (RAP)', r.rap, `1%–10% of total AGI ÷ 12, minus $50 per dependent, $10 minimum; up to 360 payments.`],
        [`Income-Based Repayment (${newBorrower ? '10%' : '15%'})`, r.ibr, `${newBorrower ? '10%' : '15%'} of income above 150% of the poverty line (${fmt(r.discretionary)} here) ÷ 12, capped at the 10-year standard payment.`],
    ];
    return (
        <section className="mx-auto my-8 max-w-5xl rounded-2xl border border-slate-200 p-5 sm:p-6" aria-labelledby={id}>
            <h2 id={id} className="text-2xl font-black">RAP vs. IBR vs. Standard: estimated monthly payment</h2>
            <p className="mt-1 text-sm text-slate-600">Uses the balance and rate above. Enter adjusted gross income and household size.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <label className="block text-sm font-semibold" htmlFor={id + 'agi'}>Adjusted gross income ($/yr)
                    <input id={id + 'agi'} type="number" min={0} step={1000} className="glass-input mt-1" value={agi} onChange={e => setAgi(Math.max(0, +e.target.value))} /></label>
                <label className="block text-sm font-semibold" htmlFor={id + 'fam'}>Household size (you + dependents)
                    <input id={id + 'fam'} type="number" min={1} max={12} className="glass-input mt-1" value={family} onChange={e => setFamily(Math.max(1, Math.min(12, Math.round(+e.target.value))))} /></label>
                <label className="flex items-center gap-2 text-sm font-semibold sm:mt-6">
                    <input type="checkbox" className="h-4 w-4" checked={newBorrower} onChange={e => setNewBorrower(e.target.checked)} />
                    First borrowed on or after July 1, 2014 (IBR at 10%)</label>
            </div>
            <div className="mt-4 overflow-x-auto"><table className="w-full text-sm">
                <thead><tr className="text-left text-slate-500"><th className="py-2 pr-3">Plan</th><th className="py-2 pr-3">Monthly payment</th><th className="py-2">How it is figured</th></tr></thead>
                <tbody>{rows.map(([n, v, how]) => <tr key={n} className="border-t border-slate-100"><td className="py-2 pr-3 font-semibold">{n}</td><td className="py-2 pr-3 font-black tabular-nums">{fmt(v)}</td><td className="py-2 text-slate-600">{how}</td></tr>)}</tbody>
            </table></div>
            {r.rap < r.interest && <p className="mt-3 text-sm text-amber-900">The RAP payment is below this month&apos;s interest ({fmt(r.interest)}). Under RAP, unpaid interest on an on-time payment is waived and a small principal match may apply, so the balance should not grow.</p>}
            <p className="mt-3 text-xs text-slate-500">Sources: <a className="underline" href="https://www.law.cornell.edu/uscode/text/20/1087e">20 U.S.C. 1087e(q)</a> (RAP), <a className="underline" href="https://www.law.cornell.edu/uscode/text/20/1098e">20 U.S.C. 1098e</a> (IBR) and the <a className="underline" href="https://aspe.hhs.gov/topics/poverty-economic-mobility/poverty-guidelines">2026 HHS poverty guidelines</a> (48 states and D.C.). Married borrowers, Parent PLUS loans and plan-switch rules change the result; confirm with the <a className="underline" href="https://studentaid.gov/loan-simulator/">StudentAid.gov Loan Simulator</a>.</p>
        </section>
    );
}
