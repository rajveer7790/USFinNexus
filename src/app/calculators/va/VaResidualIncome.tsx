'use client';

import { useId, useMemo, useState } from 'react';
import { formatCurrency } from '@/lib/formulas';

type Region = 'Northeast' | 'Midwest' | 'South' | 'West';
const REGIONS: Region[] = ['Northeast', 'Midwest', 'South', 'West'];
/** 38 CFR 36.4340(e) residual income tables, family sizes 1-5. */
const TABLE_80K: Record<Region, number[]> = { Northeast: [450, 755, 909, 1025, 1062], Midwest: [441, 738, 889, 1003, 1039], South: [441, 738, 889, 1003, 1039], West: [491, 823, 990, 1117, 1158] };
const TABLE_UNDER_80K: Record<Region, number[]> = { Northeast: [390, 654, 788, 888, 921], Midwest: [382, 641, 772, 868, 902], South: [382, 641, 772, 868, 902], West: [425, 713, 859, 967, 1004] };

function vaResidualGuideline(region: Region, familySize: number, loanAmount: number) {
    const big = loanAmount >= 80000;
    const row = (big ? TABLE_80K : TABLE_UNDER_80K)[region];
    const size = Math.max(1, Math.min(7, Math.round(familySize)));
    return size <= 5 ? row[size - 1] : row[4] + (size - 5) * (big ? 80 : 75);
}

export default function VaResidualIncome() {
    const id = useId();
    const [income, setIncome] = useState(8000);
    const [taxes, setTaxes] = useState(1400);
    const [housing, setHousing] = useState(2600);
    const [upkeep, setUpkeep] = useState(300);
    const [debts, setDebts] = useState(450);
    const [childCare, setChildCare] = useState(0);
    const [family, setFamily] = useState(3);
    const [region, setRegion] = useState<Region>('South');
    const [loan, setLoan] = useState(350000);

    const r = useMemo(() => {
        const residual = income - taxes - housing - upkeep - debts - childCare;
        const guideline = vaResidualGuideline(region, family, loan);
        const dti = income > 0 ? (housing + debts) / income * 100 : 0;
        return { residual, guideline, dti, cushion: guideline > 0 ? residual / guideline : 0 };
    }, [income, taxes, housing, upkeep, debts, childCare, family, region, loan]);

    const fields: [string, number, (n: number) => void, string][] = [
        ['Gross monthly income', income, setIncome, 'Before taxes'],
        ['Monthly income taxes and Social Security/Medicare', taxes, setTaxes, 'Federal, state and FICA withholding'],
        ['New monthly housing payment (PITI + HOA)', housing, setHousing, 'Principal, interest, taxes, insurance'],
        ['Maintenance and utilities estimate', upkeep, setUpkeep, 'Lender estimate for this property'],
        ['Other monthly debt payments', debts, setDebts, 'Car, cards, student loans'],
        ['Child care', childCare, setChildCare, ''],
        ['Loan amount', loan, setLoan, 'Table changes at $80,000'],
    ];
    const passes = r.residual >= r.guideline;
    return (
        <section className="mx-auto my-8 max-w-5xl rounded-2xl border border-slate-200 bg-white p-5 sm:p-6" aria-labelledby={id + '-h'}>
            <h2 id={id + '-h'} className="text-2xl font-black">VA residual income checker</h2>
            <p className="mt-1 text-sm text-slate-600">Residual income is what remains each month after taxes, housing, upkeep and debts. VA compares it with a regional table by family size.</p>
            <div className="mt-5 grid gap-6 lg:grid-cols-2">
                <div className="grid gap-3 sm:grid-cols-2">
                    {fields.map(([label, value, set, hint], i) => (
                        <label key={label} htmlFor={`${id}-${i}`} className="block text-sm font-semibold">{label}
                            <input id={`${id}-${i}`} type="number" min={0} className="glass-input mt-1" value={value} onChange={e => set(Math.max(0, +e.target.value))} />
                            {hint && <span className="mt-1 block text-xs font-normal text-slate-500">{hint}</span>}
                        </label>
                    ))}
                    <label htmlFor={`${id}-fam`} className="block text-sm font-semibold">Family size (household)
                        <input id={`${id}-fam`} type="number" min={1} max={7} className="glass-input mt-1" value={family} onChange={e => setFamily(Math.max(1, Math.min(7, Math.round(+e.target.value))))} />
                    </label>
                    <label htmlFor={`${id}-reg`} className="block text-sm font-semibold">VA region
                        <select id={`${id}-reg`} className="glass-input mt-1" value={region} onChange={e => setRegion(e.target.value as Region)}>{REGIONS.map(x => <option key={x}>{x}</option>)}</select>
                    </label>
                </div>
                <div className="space-y-3">
                    <div className={`rounded-xl border-2 p-4 ${passes ? 'border-emerald-400 bg-emerald-50' : 'border-amber-400 bg-amber-50'}`}>
                        <p className="text-xs font-black uppercase tracking-widest">Residual income</p>
                        <p className="text-3xl font-black tabular-nums">{formatCurrency(r.residual, 0)}</p>
                        <p className="text-sm">VA guideline for {family} in the {region}: <strong>{formatCurrency(r.guideline, 0)}</strong> — {passes ? `meets it by ${formatCurrency(r.residual - r.guideline, 0)}` : `short by ${formatCurrency(r.guideline - r.residual, 0)}`}</p>
                    </div>
                    <div className="rounded-xl border border-slate-200 p-4 text-sm">
                        <p>Debt-to-income ratio: <strong>{r.dti.toFixed(1)}%</strong></p>
                        <p className="mt-1">{r.dti <= 41 ? 'At or under the 41% VA guide.' : r.cushion >= 1.2 ? 'Above 41%, but residual income is at least 120% of the guideline, so VA does not require the extra supervisor justification.' : 'Above 41%: VA expects residual income at least 20% over the guideline, or an underwriter justification.'}</p>
                    </div>
                    <p className="text-xs text-slate-500">Source: <a className="underline" href="https://www.ecfr.gov/current/title-38/section-36.4340">38 CFR 36.4340(e)</a> residual income tables. Families over five add $80 per member for loans of $80,000 or more ($75 below that). Lenders may reduce the figure for active-duty borrowers with military base benefits. This is a planning check, not a VA eligibility or underwriting decision.</p>
                </div>
            </div>
            <div className="mt-5 overflow-x-auto">
                <table className="w-full text-sm"><caption className="text-left text-xs text-slate-500">VA residual income guidelines, loans of $80,000 and above</caption>
                    <thead><tr className="text-left"><th className="py-1 pr-2">Family size</th>{REGIONS.map(x => <th key={x} className="py-1 pr-2">{x}</th>)}</tr></thead>
                    <tbody>{[0, 1, 2, 3, 4].map(i => <tr key={i} className="border-t border-slate-100"><td className="py-1 pr-2">{i + 1}</td>{REGIONS.map(x => <td key={x} className="py-1 pr-2">{formatCurrency(TABLE_80K[x][i], 0)}</td>)}</tr>)}</tbody>
                </table>
            </div>
        </section>
    );
}
