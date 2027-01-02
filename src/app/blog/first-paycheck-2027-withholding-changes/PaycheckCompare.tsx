'use client';

import { useState } from 'react';
import { NumberField, ResultCard, SelectField, ToolFrame } from '@/components/GuideTool';
import { calcPaycheck, type FilingStatus, type PaycheckYear } from '@/lib/paycheck';

const cents = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
const signed = (n: number) => `${n >= 0.005 ? '+' : n <= -0.005 ? '−' : ''}${cents(Math.abs(n))}`;

export default function PaycheckCompare() {
  const [oldPay, setOldPay] = useState(75000);
  const [newPay, setNewPay] = useState(75000);
  const [periods, setPeriods] = useState('26');
  const [filing, setFiling] = useState('single');
  const [oldPremium, setOldPremium] = useState(100);
  const [newPremium, setNewPremium] = useState(130);
  const [old401k, setOld401k] = useState(5);
  const [new401k, setNew401k] = useState(6);

  const n = Number(periods);
  const check = (year: PaycheckYear, salary: number, premium: number, percent: number, checksBefore: number) => {
    const gross = salary / n;
    const section125 = Math.min(premium, gross);
    return calcPaycheck({
      year, gross, periods: n, filing: filing as FilingStatus, multipleJobs: false, otherIncome: 0, w4Deductions: 0, credits: 0, extraFederal: 0,
      retirement: Math.min((gross * percent) / 100, gross - section125), section125, postTax: 0,
      ytdFicaWages: (gross - section125) * checksBefore, localTax: 0,
    });
  };
  const before = check(2026, oldPay, oldPremium, old401k, n - 1);
  const after = check(2027, newPay, newPremium, new401k, 0);
  const diff = after.beforeState - before.beforeState;
  const rows: [string, number][] = [
    ['Gross pay', after.gross - before.gross],
    ['Federal income tax withheld', before.federal - after.federal],
    ['Social Security tax', before.socialSecurity - after.socialSecurity],
    ['Medicare tax', before.medicare + before.additionalMedicare - after.medicare - after.additionalMedicare],
    ['Health premium and 401(k)', before.deductions - after.deductions],
  ];

  return (
    <ToolFrame title="Compare your last 2026 check with your first 2027 check" note="Uses the IRS percentage method for both years. State and local tax, bonuses and W-4 credits are left out.">
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <NumberField label="Yearly salary in 2026 ($)" value={oldPay} onChange={setOldPay} max={2000000} />
        <NumberField label="Yearly salary in 2027 ($)" value={newPay} onChange={setNewPay} max={2000000} />
        <SelectField label="How often you are paid" value={periods} onChange={setPeriods} options={[['52', 'Every week'], ['26', 'Every two weeks'], ['24', 'Twice a month'], ['12', 'Once a month']]} />
        <SelectField label="W-4 filing status" value={filing} onChange={setFiling} options={[['single', 'Single or married filing separately'], ['joint', 'Married filing jointly'], ['head', 'Head of household']]} />
        <NumberField label="Pre-tax health premium per check, 2026 ($)" value={oldPremium} onChange={setOldPremium} step={5} max={5000} />
        <NumberField label="Pre-tax health premium per check, 2027 ($)" value={newPremium} onChange={setNewPremium} step={5} max={5000} />
        <NumberField label="Traditional 401(k), 2026 (% of pay)" value={old401k} onChange={setOld401k} step={1} max={75} />
        <NumberField label="Traditional 401(k), 2027 (% of pay)" value={new401k} onChange={setNew401k} step={1} max={75} />
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-3" aria-live="polite">
        <ResultCard label="Last check of 2026" value={cents(before.beforeState)} detail="before state tax" />
        <ResultCard label="First check of 2027" value={cents(after.beforeState)} detail="before state tax" />
        <ResultCard label="Change" value={signed(diff)} good={diff >= 0.005} />
      </dl>
      <p className="mt-4 text-sm font-semibold">What moved your check</p>
      <dl className="mt-2 divide-y divide-slate-200 rounded-lg bg-white px-3 text-sm ring-1 ring-slate-200">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-3 py-2"><dt>{label}</dt><dd className={`shrink-0 whitespace-nowrap font-semibold tabular-nums ${value <= -0.005 ? 'text-red-700' : value >= 0.005 ? 'text-emerald-700' : ''}`}>{signed(value)}</dd></div>
        ))}
      </dl>
      <p className="mt-2 text-xs text-slate-600">Green adds to your deposit. Red takes away from it.</p>
    </ToolFrame>
  );
}
