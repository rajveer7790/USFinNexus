'use client';

import { useState } from 'react';

const LIMIT = 250_000;
const TRUST_CAP_BENEFICIARIES = 5;
const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

function Money({ label, value, onChange, hint }: { label: string; value: number; onChange: (n: number) => void; hint?: string }) {
    return (
        <label className="block text-sm font-semibold text-slate-800">
            {label}
            <div className="mt-1 flex items-center rounded-lg border border-slate-300 bg-white focus-within:ring-2 focus-within:ring-teal-500">
                <span className="pl-3 text-slate-500">$</span>
                <input type="number" inputMode="decimal" min={0} step={1000} value={Number.isFinite(value) ? value : 0}
                    onChange={e => onChange(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full rounded-lg bg-transparent px-2 py-2 text-base text-slate-900 outline-none" />
            </div>
            {hint && <span className="mt-1 block text-xs font-normal text-slate-500">{hint}</span>}
        </label>
    );
}

function Count({ label, value, onChange, min, max }: { label: string; value: number; onChange: (n: number) => void; min: number; max: number }) {
    return (
        <label className="block text-sm font-semibold text-slate-800">
            {label}
            <select value={value} onChange={e => onChange(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500">
                {Array.from({ length: max - min + 1 }, (_, i) => min + i).map(n => <option key={n} value={n}>{n}</option>)}
            </select>
        </label>
    );
}

export default function FdicCoverageCalculator() {
    const [singleA, setSingleA] = useState(180_000);
    const [singleB, setSingleB] = useState(40_000);
    const [joint, setJoint] = useState(620_000);
    const [jointOwners, setJointOwners] = useState(2);
    const [iraA, setIraA] = useState(90_000);
    const [iraB, setIraB] = useState(0);
    const [trust, setTrust] = useState(300_000);
    const [trustOwners, setTrustOwners] = useState(1);
    const [beneficiaries, setBeneficiaries] = useState(2);
    const [business, setBusiness] = useState(0);

    const trustCover = trustOwners * Math.min(beneficiaries, TRUST_CAP_BENEFICIARIES) * LIMIT;
    const rows = [
        { name: 'Single account, owner 1', bal: singleA, cover: LIMIT, color: '#0f766e' },
        { name: 'Single account, owner 2', bal: singleB, cover: LIMIT, color: '#0d9488' },
        { name: `Joint account (${jointOwners} co-owners)`, bal: joint, cover: jointOwners * LIMIT, color: '#2563eb' },
        { name: 'IRA deposits, owner 1', bal: iraA, cover: LIMIT, color: '#7c3aed' },
        { name: 'IRA deposits, owner 2', bal: iraB, cover: LIMIT, color: '#9333ea' },
        { name: `Trust account (${trustOwners} owner${trustOwners > 1 ? 's' : ''} × ${beneficiaries} beneficiar${beneficiaries > 1 ? 'ies' : 'y'})`, bal: trust, cover: trustCover, color: '#d97706' },
        { name: 'Corporation or LLC account', bal: business, cover: LIMIT, color: '#475569' },
    ].map(r => ({ ...r, insured: Math.min(r.bal, r.cover), over: Math.max(0, r.bal - r.cover) }));
    const total = rows.reduce((s, r) => s + r.bal, 0);
    const insured = rows.reduce((s, r) => s + r.insured, 0);
    const over = total - insured;
    const maxBar = Math.max(1, ...rows.map(r => Math.max(r.bal, r.cover)));

    return (
        <div className="not-prose my-6 rounded-2xl border border-teal-200 bg-gradient-to-b from-teal-50 to-white p-4 shadow-sm sm:p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-teal-700">Coverage estimator · one bank</p>
            <p className="mt-1 text-lg font-black text-slate-900">Enter what you hold at a single FDIC-insured bank</p>
            <p className="mt-1 text-sm text-slate-600">Add every account in each category together, including CDs and interest earned. Leave unused rows at $0.</p>

            <div className="mt-4 grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <Money label="Single accounts, owner 1" value={singleA} onChange={setSingleA} />
                <Money label="Single accounts, owner 2" value={singleB} onChange={setSingleB} />
                <Money label="Joint accounts (total)" value={joint} onChange={setJoint} hint="Assumes equal shares for each co-owner" />
                <Count label="Joint account co-owners" value={jointOwners} onChange={setJointOwners} min={2} max={4} />
                <Money label="IRA deposits, owner 1" value={iraA} onChange={setIraA} />
                <Money label="IRA deposits, owner 2" value={iraB} onChange={setIraB} />
                <Money label="Trust accounts (total)" value={trust} onChange={setTrust} hint="POD, revocable and irrevocable trusts combined" />
                <Count label="Trust owners" value={trustOwners} onChange={setTrustOwners} min={1} max={2} />
                <Count label="Distinct beneficiaries" value={beneficiaries} onChange={setBeneficiaries} min={1} max={10} />
                <Money label="Corporation or LLC accounts" value={business} onChange={setBusiness} hint="Not a sole proprietorship; that counts as single" />
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-slate-900 p-4 text-white"><p className="text-xs uppercase tracking-wider text-slate-300">Total at this bank</p><p className="text-2xl font-black">{usd(total)}</p></div>
                <div className="rounded-xl bg-teal-700 p-4 text-white"><p className="text-xs uppercase tracking-wider text-teal-100">Estimated insured</p><p className="text-2xl font-black">{usd(insured)}</p></div>
                <div className={`rounded-xl p-4 ${over > 0 ? 'bg-rose-600 text-white' : 'bg-emerald-100 text-emerald-900'}`}><p className={`text-xs uppercase tracking-wider ${over > 0 ? 'text-rose-100' : 'text-emerald-700'}`}>Above the limit</p><p className="text-2xl font-black">{usd(over)}</p></div>
            </div>

            <ul className="mt-5 space-y-3">
                {rows.filter(r => r.bal > 0).map(r => (
                    <li key={r.name}>
                        <div className="flex flex-wrap justify-between gap-x-3 text-sm"><span className="font-semibold text-slate-800">{r.name}</span><span className="text-slate-600">limit {usd(r.cover)}</span></div>
                        <div className="mt-1 flex h-4 overflow-hidden rounded-full bg-slate-100" role="img" aria-label={`${r.name}: ${usd(r.insured)} insured, ${usd(r.over)} above the limit`}>
                            <div style={{ width: `${(r.insured / maxBar) * 100}%`, background: r.color }} />
                            <div style={{ width: `${(r.over / maxBar) * 100}%` }} className="bg-rose-500" />
                        </div>
                        <p className="mt-0.5 text-xs text-slate-600">{usd(r.insured)} insured{r.over > 0 && <> · <strong className="text-rose-700">{usd(r.over)} not insured</strong></>}</p>
                    </li>
                ))}
            </ul>
            <p className="mt-4 text-xs text-slate-500">Estimate only. It assumes equal ownership shares, that each trust beneficiary is a living person or eligible charity with an equal interest, and that the bank’s records show each owner. The FDIC’s own <a className="text-teal-700 underline" href="https://edie.fdic.gov">EDIE estimator</a> handles more cases.</p>
        </div>
    );
}
