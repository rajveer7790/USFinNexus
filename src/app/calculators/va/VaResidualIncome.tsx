'use client';

import { useId, useMemo, useState } from 'react';
import { formatCurrency } from '@/lib/formulas';

import { calculateVaResidual, REGIONS, residualRow, type Region } from './va-residual';

export default function VaResidualIncome() {
    const id = useId();
    const [income, setIncome] = useState<number | ''>(8000);
    const [taxes, setTaxes] = useState(1400);
    const [housing, setHousing] = useState(2600);
    const [upkeep, setUpkeep] = useState(300);
    const [debts, setDebts] = useState(450);
    const [childCare, setChildCare] = useState(0);
    const [countChildCare, setCountChildCare] = useState(false);
    const [family, setFamily] = useState(3);
    const [region, setRegion] = useState<Region>('South');
    const [loan, setLoan] = useState(350000);

    const r = useMemo(() => calculateVaResidual(
        income, taxes, housing, upkeep, debts, childCare, countChildCare, family, region, loan,
    ), [income, taxes, housing, upkeep, debts, childCare, countChildCare, family, region, loan]);

    const fields: [string, number, (n: number) => void, string][] = [
        ['Monthly income taxes and Social Security/Medicare', taxes, setTaxes, 'Federal, state and FICA withholding'],
        ['New monthly housing payment (PITI + HOA)', housing, setHousing, 'Principal, interest, taxes, insurance'],
        ['Maintenance and utilities estimate', upkeep, setUpkeep, 'Lender estimate for this property'],
        ['Other monthly debt payments', debts, setDebts, 'Car, cards, student loans. Do not repeat the child care entered below.'],
        ['Child care', childCare, setChildCare, 'Always subtracted from estimated residual income.'],
        ['Loan amount', loan, setLoan, 'Table changes at $80,000'],
    ];
    const passes = r !== null && r.residual >= r.guideline;
    return (
        <section className="mx-auto my-8 max-w-5xl rounded-2xl border border-slate-200 bg-white p-5 sm:p-6" aria-labelledby={id + '-h'}>
            <h2 id={id + '-h'} className="text-2xl font-black">VA residual income checker</h2>
            <p className="mt-1 text-sm text-slate-600">Residual income is what remains each month after taxes, housing, upkeep and debts. VA compares it with a regional table by family size. This estimate accepts cents; the VA loan analysis form uses whole dollars.</p>
            <div className="mt-5 grid gap-6 lg:grid-cols-2">
                <div className="grid gap-3 sm:grid-cols-2">
                    <label htmlFor={`${id}-income`} className="block text-sm font-semibold">Gross monthly income
                        <input id={`${id}-income`} type="number" min={0} step="0.01" className="glass-input mt-1" value={income} onChange={e => setIncome(Number.isFinite(e.target.valueAsNumber) ? e.target.valueAsNumber : '')} />
                        <span className="mt-1 block text-xs font-normal text-slate-500">Before taxes</span>
                    </label>
                    {fields.map(([label, value, set, hint], i) => (
                        <label key={label} htmlFor={`${id}-${i}`} className="block text-sm font-semibold">{label}
                            <input id={`${id}-${i}`} type="number" min={0} step="0.01" className="glass-input mt-1" value={value} onChange={e => set(Number.isFinite(e.target.valueAsNumber) ? Math.max(0, e.target.valueAsNumber) : 0)} />
                            {hint && <span className="mt-1 block text-xs font-normal text-slate-500">{hint}</span>}
                        </label>
                    ))}
                    <label className="flex items-start gap-2 text-sm font-semibold sm:col-span-2">
                        <input type="checkbox" className="mt-1" checked={countChildCare} onChange={e => setCountChildCare(e.target.checked)} />
                        Count child care in DTI if your lender includes it as a significant job-related expense.
                    </label>
                    <label htmlFor={`${id}-fam`} className="block text-sm font-semibold">Family size (household)
                        <input id={`${id}-fam`} type="number" min={1} className="glass-input mt-1" value={family} onChange={e => setFamily(Number.isFinite(e.target.valueAsNumber) ? Math.max(1, Math.round(e.target.valueAsNumber)) : 1)} />
                    </label>
                    <label htmlFor={`${id}-reg`} className="block text-sm font-semibold">VA region
                        <select id={`${id}-reg`} className="glass-input mt-1" value={region} onChange={e => setRegion(e.target.value as Region)}>{REGIONS.map(x => <option key={x}>{x}</option>)}</select>
                    </label>
                </div>
                <div className="space-y-3" aria-live="polite">
                    {r ? <>
                    <div className={`rounded-xl border-2 p-4 ${passes ? 'border-emerald-400 bg-emerald-50' : 'border-amber-400 bg-amber-50'}`}>
                        <p className="text-xs font-black uppercase tracking-widest">Residual income</p>
                        <p className="text-3xl font-black tabular-nums">{formatCurrency(r.residual, 2)}</p>
                        <p className="text-sm">VA guideline for {family} in the {region}: <strong>{formatCurrency(r.guideline, 0)}</strong> — {passes ? `meets it by ${formatCurrency(r.residual - r.guideline, 2)}` : `short by ${formatCurrency(r.guideline - r.residual, 2)}`}</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 p-4 text-sm">
                        <p>Debt-to-income ratio: <strong>{r.dti}%</strong> (rounded to the nearest whole percent for the VA comparison)</p>
                        <p className="mt-1">{r.dti <= 41 ? (passes ? 'At or under the 41% VA guideline.' : 'At or under 41%, but a residual-income shortfall can still require supervisor justification.') : r.hasExtraResidual ? 'Above 41%, not an automatic denial. Residual income at least 120% of the guideline removes the specific second-level review and written justification requirement for higher DTI.' : 'Above 41%, not an automatic denial. Without 120% of the residual guideline, the higher DTI generally calls for second-level review and written justification; ask your lender about the tax-free-income exception.'}</p>
                    </div>
                    </> : <p className="rounded-xl border border-slate-200 p-4 text-sm">Enter gross monthly income greater than $0 to see the estimates.</p>}
                    <p className="text-xs text-slate-500">Source: <a className="underline" href="https://www.ecfr.gov/current/title-38/section-36.4340">38 CFR 36.4340(c)–(e)</a> and <a className="underline" href="https://www.vba.va.gov/pubs/forms/VBA-26-6393-ARE.pdf">VA Form 26-6393</a>. For families over five, the guideline adds $80 per member for loans of $80,000 or more ($75 below that), up to seven for the table adjustment. Enter the full household size. Lenders may reduce the figure for active-duty borrowers with military base benefits. This is a planning check, not a VA eligibility or underwriting decision.</p>
                </div>
            </div>
            <div className="mt-5 overflow-x-auto">
                <table className="w-full text-sm"><caption className="text-left text-xs text-slate-500">VA residual income guidelines, {loan >= 80000 ? 'loans of $80,000 and above' : 'loans below $80,000'}</caption>
                    <thead><tr className="text-left"><th className="py-1 pr-2">Family size</th>{REGIONS.map(x => <th key={x} className="py-1 pr-2">{x}</th>)}</tr></thead>
                    <tbody>{[0, 1, 2, 3, 4].map(i => <tr key={i} className="border-t border-slate-100"><td className="py-1 pr-2">{i + 1}</td>{REGIONS.map(x => <td key={x} className="py-1 pr-2">{formatCurrency(residualRow(x, loan)[i], 0)}</td>)}</tr>)}</tbody>
                </table>
            </div>
        </section>
    );
}
