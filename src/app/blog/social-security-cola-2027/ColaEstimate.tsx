'use client';
import { useState } from 'react';
const dollars = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
export default function ColaEstimate() {
    const [gross, setGross] = useState('2000');
    const [partB, setPartB] = useState(false);
    const n = Number(gross);
    const valid = gross.trim() !== '' && Number.isFinite(n) && n >= 0 && n <= 100000;
    return <section className="not-prose my-6 rounded-xl border p-4" aria-label="2027 Social Security COLA calculator">
        <label htmlFor="cola2027-gross">2026 monthly gross Social Security benefit ($)</label>
        <input className="ml-2 rounded border p-2" id="cola2027-gross" type="number" min="0" max="100000" step="0.01" value={gross} onChange={e => setGross(e.target.value)} />
        <label className="my-2 block"><input className="mr-2" type="checkbox" checked={partB} onChange={e => setPartB(e.target.checked)} /> Compare after standard Medicare Part B only</label>
        <div aria-live="polite">{valid ? <>
            <p>2027 estimated gross benefit: <strong>{dollars(n * 1.036)}</strong> ({dollars(n * .036)} more per month).</p>
            {partB && <p>Gross less standard Part B: {dollars(n - 202.90)} in 2026 → {dollars(n * 1.036 - 209.40)} in 2027. Estimated difference: {dollars(n * .036 - 6.50)}.</p>}
        </> : <p>Enter a gross monthly benefit between $0 and $100,000.</p>}</div>
        <p className="mt-2 text-sm">Illustration only, before other deductions, taxes and SSA rounding. Do not enter your bank deposit or use the result as an official payment quote.</p>
    </section>;
}
