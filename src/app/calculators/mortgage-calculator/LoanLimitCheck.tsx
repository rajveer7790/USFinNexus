'use client';

import { useState } from 'react';

type County = { readonly id: string; readonly name: string; readonly limits: readonly number[] };
const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });
const manhattanConforming = [{ id: '36061', name: 'New York County (Manhattan)', limits: [1224750, 1567900, 1895250, 2355350] }];
const manhattanFha = [{ id: '36061', name: 'New York County (Manhattan)', limits: [1283100, 1642875, 1985850, 2468025] }];
const fhfaLookup = 'https://www.fhfa.gov/data/conforming-loan-limit';

export default function LoanLimitCheck({ fha = false, nyCounties }: { fha?: boolean; nyCounties?: readonly County[] }) {
    const statewideCounties = !fha && nyCounties?.length ? nyCounties : undefined;
    const counties = statewideCounties ?? (fha ? manhattanFha : manhattanConforming);
    const statewide = !!statewideCounties;
    const [location, setLocation] = useState(statewide ? '' : 'manual');
    const [units, setUnits] = useState(1);
    const [amount, setAmount] = useState('');
    const [manualLimit, setManualLimit] = useState('');
    const county = counties.find(entry => entry.id === location);
    const manual = location === 'manual';
    const limit = county?.limits[units - 1] ?? (manual ? Number(manualLimit) : 0);
    const loan = Number(amount);
    const valid = amount !== '' && Number.isFinite(loan) && loan > 0 && Number.isFinite(limit) && limit > 0;
    const difference = Math.round((limit - loan) * 100) / 100;
    const program = fha ? 'FHA' : 'conforming';
    return (
        <section id="loan-limit-check" className="mx-auto my-8 max-w-4xl scroll-mt-24 rounded-xl border border-slate-300 p-4 sm:p-5">
            <h2 className="text-xl font-bold">Check a 2027 {program} loan limit</h2>
            <p className="mt-2">{statewide ? 'Choose the property county, number of units, and original loan amount. The 62 county limits below are from FHFA.' : `Enter the county and unit limit from the official ${fha ? 'HUD' : 'FHFA'} lookup, or select the New York County (Manhattan) example.`} This checks loan size only, not eligibility or approval. {fha ? 'Use the FHA base loan before financed upfront mortgage insurance. The 2027 limits apply to case numbers assigned in 2027.' : 'Confirm the applicable year and delivery timing with your lender.'}</p>
            {!statewide && !fha && <p className="mt-1">Use the original loan amount.</p>}
            <p className="my-2"><a className="underline" href={fha ? 'https://entp.hud.gov/idapp/html/hicostlook.cfm' : fhfaLookup}>Official {fha ? 'HUD' : 'FHFA'} county lookup</a>{' · '}<a className="underline" href={fha ? 'https://www.hud.gov/sites/default/files/SFH/documents/FHA-2027-Areas-at-Ceiling.pdf' : statewide ? 'https://www.fhfa.gov/document/d/cll/fullcountyloanlimitlist2027_hera-based_final_flat.csv' : 'https://www.fhfa.gov/document/d/cll/fullcountyloanlimitlist2027_hera-based_final_flat.pdf#page=59'}>{statewide ? '2027 FHFA source data (CSV)' : 'New York County source table'}</a></p>
            <div className="grid gap-3 sm:grid-cols-3">
                <label className="grid min-w-0 content-start gap-1">{statewide ? 'New York county' : 'Property location'}
                    <select className="w-full min-w-0 rounded border p-2" value={location} onChange={e => { setLocation(e.target.value); setManualLimit(''); }}>
                        {statewide ? <option value="">Select a county</option> : <option value="manual">Enter verified limit</option>}
                        {counties.map(entry => <option key={entry.id} value={entry.id}>{entry.name}</option>)}
                    </select>
                </label>
                {manual ? <label className="grid min-w-0 content-start gap-1">Verified county limit ($)
                    <input className="w-full min-w-0 rounded border p-2" type="number" value={manualLimit} onChange={e => setManualLimit(e.target.value)} min="1" step="0.01" />
                </label> : <label className="grid min-w-0 content-start gap-1">Property units
                    <select className="w-full min-w-0 rounded border p-2" value={units} onChange={e => setUnits(Number(e.target.value))}>
                        {[1, 2, 3, 4].map(unit => <option key={unit} value={unit}>{unit}</option>)}
                    </select>
                </label>}
                <label className="grid min-w-0 content-start gap-1">{fha ? 'FHA base loan' : 'Original loan amount'} ($)
                    <input className="w-full min-w-0 rounded border p-2" type="number" value={amount} onChange={e => setAmount(e.target.value)} min="1" step="0.01" />
                </label>
            </div>
            <div className="mt-3 rounded-lg bg-slate-50 p-3 font-semibold text-slate-900" aria-live="polite">
                {county && <p>{`2027 ${county.name} · ${units}-unit ${program} limit: ${dollars.format(limit)}`}</p>}
                {!county && statewide && <p>Select the property county to see its limit.</p>}
                {valid && <p>{difference === 0 ? 'At the loan-size limit.' : difference > 0 ? `${dollars.format(difference)} below the loan-size limit.` : `${dollars.format(-difference)} above the loan-size limit.`}</p>}
                {!valid && (county || manual) && <p className="text-sm font-normal">{county ? 'Enter a loan amount to compare it with this limit.' : 'Enter the verified county limit and your loan amount to compare.'}</p>}
            </div>
        </section>
    );
}
