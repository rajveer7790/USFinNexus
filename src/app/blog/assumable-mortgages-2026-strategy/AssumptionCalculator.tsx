'use client';

import { useState } from 'react';
import { monthlyPayment, NumberField, ResultCard, ToolFrame, usd } from '@/components/GuideTool';

export default function AssumptionCalculator() {
  const [price, setPrice] = useState(500000);
  const [owed, setOwed] = useState(300000);
  const [rate, setRate] = useState(3);
  const [years, setYears] = useState(25);
  const [cash, setCash] = useState(100000);
  const [secondRate, setSecondRate] = useState(8.5);
  const [newRate, setNewRate] = useState(6.5);

  const gap = Math.max(0, price - owed);
  const second = Math.max(0, gap - cash);
  const assumed = monthlyPayment(owed, rate, years * 12);
  const secondPay = monthlyPayment(second, secondRate, 180);
  const fresh = monthlyPayment(Math.max(0, price - cash), newRate, 360);
  const saving = fresh - assumed - secondPay;

  return (
    <ToolFrame title="Is this assumable loan worth it?" note="Compares both choices with the same price and the same cash. Taxes, insurance and fees are left out.">
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <NumberField label="Home price ($)" value={price} onChange={setPrice} step={5000} />
        <NumberField label="Seller's loan balance ($)" value={owed} onChange={setOwed} step={5000} />
        <NumberField label="Seller's rate (%)" value={rate} onChange={setRate} step={0.125} max={20} />
        <NumberField label="Years left on that loan" value={years} onChange={setYears} step={1} max={30} />
        <NumberField label="Cash you can bring ($)" value={cash} onChange={setCash} step={5000} />
        <NumberField label="Second loan rate, 15 years (%)" value={secondRate} onChange={setSecondRate} step={0.125} max={25} />
        <NumberField label="Rate on a new 30-year loan (%)" value={newRate} onChange={setNewRate} step={0.125} max={20} />
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <ResultCard label="Equity gap to cover" value={usd(gap)} detail={second > 0 ? `You would still need to borrow ${usd(second)}.` : 'Your cash covers it.'} />
        <ResultCard label={saving >= 0 ? 'Monthly saving if you assume' : 'Extra monthly cost if you assume'} value={usd(Math.abs(saving))} detail={`${usd(assumed + secondPay)} assumed vs. ${usd(fresh)} new loan`} good={saving > 0} />
      </dl>
    </ToolFrame>
  );
}
