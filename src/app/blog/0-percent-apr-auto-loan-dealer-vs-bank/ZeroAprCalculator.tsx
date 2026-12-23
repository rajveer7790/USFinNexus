'use client';

import { useState } from 'react';
import { monthlyPayment, NumberField, ResultCard, ToolFrame, usd } from '@/components/GuideTool';

export default function ZeroAprCalculator() {
  const [price, setPrice] = useState(45000);
  const [down, setDown] = useState(5000);
  const [rebate, setRebate] = useState(4500);
  const [bonus, setBonus] = useState(0);
  const [rate, setRate] = useState(7);
  const [term, setTerm] = useState(60);
  const [keep, setKeep] = useState(60);

  const zeroLoan = Math.max(0, price - bonus - down);
  const bankLoan = Math.max(0, price - rebate - down);
  const bankPay = monthlyPayment(bankLoan, rate, term);
  let balance = bankLoan;
  let interest = 0;
  for (let m = 0; m < Math.min(keep, term); m++) {
    const due = (balance * rate) / 1200;
    interest += due;
    balance -= bankPay - due;
  }
  const zeroCost = price - bonus;
  const bankCost = price - rebate + interest;
  const diff = Math.abs(zeroCost - bankCost);
  const zeroWins = zeroCost < bankCost;

  return (
    <ToolFrame title="0% APR vs. rebate calculator" note="Use the same out-the-door price for both offers. Taxes and fees are left out.">
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <NumberField label="Car price ($)" value={price} onChange={setPrice} step={500} />
        <NumberField label="Down payment and trade-in ($)" value={down} onChange={setDown} step={500} />
        <NumberField label="Rebate you give up for 0% ($)" value={rebate} onChange={setRebate} step={250} />
        <NumberField label="Bonus cash you keep with 0% ($)" value={bonus} onChange={setBonus} step={250} />
        <NumberField label="Your bank or credit union APR (%)" value={rate} onChange={setRate} step={0.25} max={40} />
        <NumberField label="Loan length (months)" value={term} onChange={setTerm} step={12} max={96} />
        <NumberField label="Months until you pay it off or trade in" value={keep} onChange={setKeep} step={6} max={96} />
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <ResultCard label="Take 0% APR" value={usd(zeroCost)} detail={`${usd(monthlyPayment(zeroLoan, 0, term))} a month`} good={zeroWins} />
        <ResultCard label="Take the rebate and a bank loan" value={usd(bankCost)} detail={`${usd(bankPay)} a month, ${usd(interest)} interest`} good={!zeroWins && diff >= 1} />
      </dl>
      <p className="mt-3 text-sm font-semibold">{diff < 1 ? 'Both offers cost the same.' : `${zeroWins ? '0% APR' : 'The rebate'} costs ${usd(diff)} less with these numbers.`}</p>
    </ToolFrame>
  );
}
