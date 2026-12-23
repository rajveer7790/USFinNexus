'use client';

import { useState } from 'react';
import { monthlyPayment, NumberField, ResultCard, SelectField, ToolFrame, usd } from '@/components/GuideTool';

export default function StreamlineCheck() {
  const [program, setProgram] = useState('va');
  const [balance, setBalance] = useState(300000);
  const [years, setYears] = useState(27);
  const [oldRate, setOldRate] = useState(7);
  const [newRate, setNewRate] = useState(6.25);
  const [costs, setCosts] = useState(4500);

  const saving = monthlyPayment(balance, oldRate, years * 12) - monthlyPayment(balance, newRate, years * 12);
  const months = saving > 0 ? Math.ceil(costs / saving) : null;
  const drop = oldRate - newRate;
  const checks: string[] = [];
  if (program === 'va') {
    checks.push(drop >= 0.5 - 1e-9 ? 'Rate drop: meets the 0.5-point test for fixed to fixed.' : 'Rate drop: below the 0.5-point test for fixed to fixed.');
    checks.push(months !== null && months <= 36 ? 'Costs: paid back within the 36-month limit.' : 'Costs: not paid back within the 36-month limit.');
  }
  if (program === 'usda') checks.push(saving >= 50 ? 'Savings: at least $50 a month, the usual Streamlined-Assist test.' : 'Savings: under $50 a month, the usual Streamlined-Assist test.');
  if (program === 'fha') checks.push('Benefit test: ask the lender for the FHA net tangible benefit result. It counts your rate plus annual mortgage insurance.');

  return (
    <ToolFrame title="Is a streamline refinance worth it?" note="Keeps the same number of years, so a longer loan does not hide the real cost.">
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <SelectField label="Your current loan" value={program} onChange={setProgram} options={[['va', 'VA loan (IRRRL)'], ['fha', 'FHA loan'], ['usda', 'USDA loan']]} />
        <NumberField label="Loan balance ($)" value={balance} onChange={setBalance} step={5000} />
        <NumberField label="Years left" value={years} onChange={setYears} step={1} max={30} />
        <NumberField label="Rate now (%)" value={oldRate} onChange={setOldRate} step={0.125} max={20} />
        <NumberField label="New rate (%)" value={newRate} onChange={setNewRate} step={0.125} max={20} />
        <NumberField label="Total costs, paid or added to the loan ($)" value={costs} onChange={setCosts} step={250} />
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <ResultCard label="Monthly saving" value={saving > 0 ? usd(saving) : 'None'} />
        <ResultCard label="Time to earn back the costs" value={months === null ? 'Never' : `${months} month${months === 1 ? '' : 's'}`} good={months !== null && months <= 36} />
      </dl>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{checks.map(c => <li key={c}>{c}</li>)}</ul>
    </ToolFrame>
  );
}
