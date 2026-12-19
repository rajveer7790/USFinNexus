'use client';
import { useState } from 'react';
import { estimateDeferrals } from './estimate-deferrals';

const dollars = (cents: number) => (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

export default function DeferralEstimate() {
    const [tier, setTier] = useState('25500');
    const [paid, setPaid] = useState('0');
    const [checks, setChecks] = useState('26');
    const result = estimateDeferrals(Number(tier), paid, checks);
    return <section className="not-prose my-6 grid gap-3 rounded-xl border p-4" aria-label="2027 401(k) contribution limit calculator">
        <label>Eligible employee limit tier <select className="rounded border p-2" value={tier} onChange={e => setTier(e.target.value)}>
            <option value="25500">Standard only ($25,500)</option>
            <option value="34000">Standard + $8,500 catch-up ($34,000)</option>
            <option value="37250">Standard + age 60–63 catch-up ($37,250)</option>
        </select></label>
        <label>2027 employee deferrals already made ($) <input className="rounded border p-2" type="number" min="0" max="100000" step="0.01" value={paid} onChange={e => setPaid(e.target.value)} /></label>
        <label>Paychecks that can still reflect your election <input className="rounded border p-2" type="number" min="0" max="366" step="1" value={checks} onChange={e => setChecks(e.target.value)} /></label>
        <div className="space-y-2" aria-live="polite">
            {!result ? <p>Enter a 2027 deferral amount from $0 to $100,000, with no more than two decimal places.</p>
                : result.excess > 0 ? <p>Your entered deferrals are <strong>{dollars(result.excess)} over the selected limit</strong>. Check your records and contact a plan administrator about a possible excess. <a className="underline" href="#excess-deferral">See the correction example and IRS guidance.</a></p>
                : result.room === 0 ? <p>You’ve reached the selected limit. Remaining employee room: <strong>{dollars(0)}</strong>.</p>
                : <>
                    <p>Remaining employee room under the selected limit: <strong>{dollars(result.room)}</strong>.</p>
                    {result.checks === 0 ? <p>No eligible paychecks remain, so there’s no amount to spread across payroll.</p>
                        : result.checks === null ? <p>Enter a whole number from 0 to 366 to see a payroll estimate.</p>
                        : result.average !== null && <p>Average to reach the selected limit: <strong>{dollars(result.average)} per eligible paycheck</strong>. {result.roundingDifference !== 0 && <>Repeating this rounded amount would be {dollars(Math.abs(result.roundingDifference))} {result.roundingDifference > 0 ? 'over' : 'short of'} the room shown. </>}Confirm how payroll rounds or caps deductions and check match timing.</p>}
                </>}
        </div>
        <p className="text-sm">For a standard 401(k); combine applicable 2027 traditional and Roth employee deferrals, not employer match. Confirm plan eligibility, age, wage-based Roth catch-up rules and payroll caps before changing your election.</p>
    </section>;
}
