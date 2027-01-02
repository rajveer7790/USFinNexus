'use client';

import { useState } from 'react';
import { monthlyPayment, NumberField, ResultCard, ToolFrame, usd } from '@/components/GuideTool';

export default function NegativeEquityCheck() {
  const [payoff, setPayoff] = useState(24000);
  const [value, setValue] = useState(20000);
  const [months, setMonths] = useState(12);
  const [newLoan, setNewLoan] = useState(30000);
  const [rate, setRate] = useState(7.54);
  const [term, setTerm] = useState(60);

  const gap = payoff - value;
  const roll = Math.max(0, gap);
  const extraPay = monthlyPayment(newLoan + roll, rate, term) - monthlyPayment(newLoan, rate, term);
  const interest = Math.max(0, extraPay * term - roll);

  return (
    <ToolFrame title="Negative equity check" note="See your gap, what it costs to roll it into another loan, and what it takes to close it yourself.">
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <NumberField label="Payoff amount from your lender ($)" value={payoff} onChange={setPayoff} step={250} max={500000} />
        <NumberField label="Best real offer for the car ($)" value={value} onChange={setValue} step={250} max={500000} />
        <NumberField label="Months you can wait to sell" value={months} onChange={setMonths} step={1} max={84} />
        <NumberField label="Loan on the next car, without the gap ($)" value={newLoan} onChange={setNewLoan} step={500} max={500000} />
        <NumberField label="New loan APR (%)" value={rate} onChange={setRate} step={0.25} max={40} />
        <NumberField label="New loan length (months)" value={term} onChange={setTerm} step={12} max={96} />
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-3" aria-live="polite">
        <ResultCard label={gap > 0 ? 'You owe more by' : 'You have equity of'} value={usd(Math.abs(gap))} good={gap <= 0} />
        <ResultCard label="Rolling it in adds" value={`${usd(extraPay)} a month`} detail={`${usd(interest)} in extra interest`} />
        <ResultCard label="Saving for the gap takes" value={months > 0 ? `${usd(roll / months)} a month` : usd(roll)} detail={months > 0 ? `for ${months} months, at today's gap` : 'due now'} />
      </dl>
    </ToolFrame>
  );
}
