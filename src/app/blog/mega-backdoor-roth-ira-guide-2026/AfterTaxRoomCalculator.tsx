'use client';

import { useState } from 'react';
import { NumberField, ResultCard, SelectField, ToolFrame, usd } from '@/components/GuideTool';

// IRS Notice 2026-66 (2027) and Notice 2025-67 (2026).
const LIMITS = { '2027': { total: 75000, deferral: 25500 }, '2026': { total: 72000, deferral: 24500 } } as const;

export default function AfterTaxRoomCalculator() {
  const [year, setYear] = useState('2027');
  const [pay, setPay] = useState(180000);
  const [deferral, setDeferral] = useState(25500);
  const [employer, setEmployer] = useState(9000);
  const [planCap, setPlanCap] = useState(10);

  const limit = LIMITS[year as keyof typeof LIMITS];
  const counted = Math.min(deferral, limit.deferral);
  const overall = Math.min(limit.total, pay);
  const legal = Math.max(0, overall - counted - employer);
  const plan = (pay * planCap) / 100;
  const room = Math.min(legal, plan);

  return (
    <ToolFrame title="After-tax room calculator" note="Estimates the most you could add after your own deferrals and employer money. Leave out catch-up contributions.">
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <SelectField label="Year" value={year} onChange={setYear} options={[['2027', '2027'], ['2026', '2026']]} />
        <NumberField label="Your pay from this employer ($)" value={pay} onChange={setPay} max={2000000} />
        <NumberField label="Your pre-tax and Roth 401(k) deferrals ($)" value={deferral} onChange={setDeferral} step={500} max={100000} />
        <NumberField label="Employer match and other employer money ($)" value={employer} onChange={setEmployer} step={500} max={100000} />
        <NumberField label="Plan cap on after-tax money (% of pay)" value={planCap} onChange={setPlanCap} step={1} max={100} />
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-3" aria-live="polite">
        <ResultCard label="Room under the IRS limit" value={usd(legal)} detail={`${usd(overall)} overall limit`} />
        <ResultCard label="Room under your plan cap" value={usd(plan)} detail={`${planCap}% of pay`} />
        <ResultCard label="Most you could add" value={usd(room)} detail="before any testing limits" good={room > 0} />
      </dl>
      {deferral > limit.deferral && <p className="mt-3 text-sm">The {year} deferral limit is {usd(limit.deferral)}, so the calculator counts only that much.</p>}
    </ToolFrame>
  );
}
