'use client';

import { useState } from 'react';
import { NumberField, ResultCard, ToolFrame, usd } from '@/components/GuideTool';

export default function FhaPathCheck() {
  const [score, setScore] = useState(590);
  const [price, setPrice] = useState(300000);
  const [income, setIncome] = useState(6500);
  const [housing, setHousing] = useState(2300);
  const [debts, setDebts] = useState(450);

  const ok = score >= 500;
  const percent = score >= 580 ? 3.5 : 10;
  const front = income > 0 ? (housing / income) * 100 : 0;
  const back = income > 0 ? ((housing + debts) / income) * 100 : 0;
  const fits = (f: number, b: number) => front <= f && back <= b;
  const result = !ok ? 'Not eligible below 500'
    : income <= 0 ? 'Enter your income'
      : fits(31, 43) ? 'Within the basic limit'
        : score < 580 ? 'Over the limit for this score'
          : fits(37, 47) ? 'Needs 1 extra strength'
            : fits(40, 50) ? 'Needs 2 extra strengths'
              : 'Over the manual limit';

  return (
    <ToolFrame title="FHA path check" note="Shows the FHA minimum down payment and how your payment looks if a person, not software, reviews your file.">
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <NumberField label="Middle credit score" value={score} onChange={setScore} step={5} max={850} />
        <NumberField label="Home price ($)" value={price} onChange={setPrice} step={5000} max={3000000} />
        <NumberField label="Monthly income before tax ($)" value={income} onChange={setIncome} step={100} max={200000} />
        <NumberField label="New monthly house payment, all-in ($)" value={housing} onChange={setHousing} step={50} max={50000} />
        <NumberField label="Other monthly debt payments ($)" value={debts} onChange={setDebts} step={25} max={50000} />
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-3" aria-live="polite">
        <ResultCard label="Minimum FHA down payment" value={ok ? usd((price * percent) / 100) : 'None'} detail={ok ? `${percent}% at this score, plus closing costs` : 'FHA starts at 500'} />
        <ResultCard label="Your ratios" value={income > 0 ? `${front.toFixed(0)}% / ${back.toFixed(0)}%` : '0% / 0%'} detail="house payment / all debts" />
        <ResultCard label="Manual review" value={result} good={ok && income > 0 && fits(31, 43)} />
      </dl>
      <p className="mt-3 text-sm">This is a screening tool, not an approval. Lenders can set higher minimums.</p>
    </ToolFrame>
  );
}
