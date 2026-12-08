'use client';

import { useState } from 'react';

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });
const newYorkConforming = [1224750, 1567900, 1895250, 2355350];
const newYorkFha = [1283100, 1642875, 1985850, 2468025];

export default function LoanLimitCheck({ fha = false, initialNewYork = false }: { fha?: boolean; initialNewYork?: boolean }) {
    const [county, setCounty] = useState(initialNewYork);
    const [units, setUnits] = useState(0);
    const [amount, setAmount] = useState('');
    const [manualLimit, setManualLimit] = useState('');
    const limit = county ? (fha ? newYorkFha : newYorkConforming)[units] : Number(manualLimit);
    const loan = Number(amount);
    const valid = amount !== '' && Number.isFinite(loan) && loan > 0 && Number.isFinite(limit) && limit > 0;
    const difference = Math.round((limit - loan) * 100) / 100;
    const program = fha ? 'FHA' : 'conforming';
    return (
        <section id="loan-limit-check" className="mx-auto my-8 max-w-4xl rounded-xl border border-slate-300 p-5">
            <h2 className="text-xl font-bold">Check a 2027 {program} loan limit</h2>
            <p className="mt-2">Enter the county and unit limit from the official {fha ? 'HUD' : 'FHFA'} lookup, or select the verified New York County (Manhattan) example. This checks loan size only, not eligibility or approval. {fha ? 'Use the FHA base loan before financed upfront mortgage insurance. The 2027 limits apply to case numbers assigned in 2027.' : 'Use the original loan amount. Confirm the applicable year and delivery timing with your lender.'}</p>
            <p className="my-2"><a className="underline" href={fha ? 'https://entp.hud.gov/idapp/html/hicostlook.cfm' : 'https://www.fhfa.gov/data/conforming-loan-limit'}>Official {fha ? 'HUD' : 'FHFA'} county lookup</a>{' · '}<a className="underline" href={fha ? 'https://www.hud.gov/sites/default/files/SFH/documents/FHA-2027-Areas-at-Ceiling.pdf' : 'https://www.fhfa.gov/document/d/cll/fullcountyloanlimitlist2027_hera-based_final_flat.pdf#page=59'}>New York County source table</a></p>
            <div className="grid gap-3 sm:grid-cols-3">
                <label className="grid gap-1">Property location
                    <select className="rounded border p-2" value={county ? 'ny' : 'manual'} onChange={e => setCounty(e.target.value === 'ny')}>
                        <option value="manual">Enter verified limit</option>
                        <option value="ny">New York County (Manhattan)</option>
                    </select>
                </label>
                {county ? <label className="grid gap-1">Property units
                    <select className="rounded border p-2" value={units} onChange={e => setUnits(Number(e.target.value))}>
                        {[1, 2, 3, 4].map((unit, i) => <option key={unit} value={i}>{unit}</option>)}
                    </select>
                </label> : <label className="grid gap-1">Verified county limit ($)
                    <input className="min-w-0 rounded border p-2" type="number" value={manualLimit} onChange={e => setManualLimit(e.target.value)} min="1" step="0.01" />
                </label>}
                <label className="grid gap-1">{fha ? 'FHA base loan' : 'Original loan amount'} ($)
                    <input className="min-w-0 rounded border p-2" type="number" value={amount} onChange={e => setAmount(e.target.value)} min="1" step="0.01" />
                </label>
            </div>
            <div className="mt-3 font-semibold" aria-live="polite">
                {county && <p>2027 New York County limit: {dollars.format(limit)}</p>}
                {valid && <p>{difference === 0 ? 'At the loan-size limit.' : difference > 0 ? `${dollars.format(difference)} below the loan-size limit.` : `${dollars.format(-difference)} above the loan-size limit.`}</p>}
            </div>
        </section>
    );
}
