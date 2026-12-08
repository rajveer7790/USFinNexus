'use client';
import { useState } from 'react';
const dollars = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
export default function DeferralEstimate() {
    const [tier, setTier] = useState('25500');
    const [paid, setPaid] = useState('0');
    const [checks, setChecks] = useState('26');
    const n = Number(paid);
    const c = Number(checks);
    const cap = Number(tier);
    const valid = paid.trim() !== '' && Number.isFinite(n) && n >= 0 && n <= 100000 && Number.isInteger(c) && c > 0 && c <= 366;
    const remaining = Math.max(0, cap - n);
    return <section className="not-prose my-6 grid gap-3 rounded-xl border p-4" aria-label="2027 401(k) contribution limit calculator">
        <label>Eligible employee limit tier <select className="rounded border p-2" value={tier} onChange={e => setTier(e.target.value)}>
            <option value="25500">Standard only ($25,500)</option>
            <option value="34000">Standard + $8,500 catch-up ($34,000)</option>
            <option value="37250">Standard + age 60–63 catch-up ($37,250)</option>
        </select></label>
        <label>2027 employee deferrals already made ($) <input className="rounded border p-2" type="number" min="0" max="100000" step="0.01" value={paid} onChange={e => setPaid(e.target.value)} /></label>
        <label>Paychecks that can still reflect your election <input className="rounded border p-2" type="number" min="1" max="366" value={checks} onChange={e => setChecks(e.target.value)} /></label>
        <div aria-live="polite">{valid ? n > cap ? <p>Your entered deferrals exceed the selected limit by {dollars(n - cap)}. Confirm your records and contact your plan administrator.</p> : <p>Remaining employee room: <strong>{dollars(remaining)}</strong>. To reach the selected cap, aim for about <strong>{dollars(remaining / c)}</strong> per remaining paycheck. Check payroll rounding and match timing.</p> : <p>Enter a non-negative amount and a positive whole number of remaining paychecks.</p>}</div>
        <p className="text-sm">For a standard 401(k); combine applicable traditional and Roth employee deferrals, not employer match. Confirm plan eligibility, age, wage-based Roth catch-up rules and payroll caps before changing your election.</p>
    </section>;
}
