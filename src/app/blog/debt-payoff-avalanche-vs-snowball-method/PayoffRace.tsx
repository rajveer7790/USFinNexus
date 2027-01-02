'use client';

import { useState } from 'react';
import { NumberField, ResultCard, ToolFrame, usd } from '@/components/GuideTool';

type Debt = { balance: number; rate: number; minimum: number };
type Mode = 'avalanche' | 'snowball';

const START: Debt[] = [{ balance: 1000, rate: 0, minimum: 50 }, { balance: 8000, rate: 24, minimum: 150 }, { balance: 12000, rate: 6, minimum: 300 }];
const NAMES = ['Debt 1', 'Debt 2', 'Debt 3'];

function run(debts: Debt[], budget: number, mode: Mode) {
  const list = debts.filter(d => d.balance > 0).map(d => ({ ...d }));
  let months = 0;
  let interest = 0;
  let firstWin = 0;
  while (list.some(d => d.balance > 0.004) && months < 600) {
    months++;
    let left = budget;
    for (const d of list) {
      const due = (d.balance * d.rate) / 1200;
      d.balance += due;
      interest += due;
    }
    for (const d of list) {
      const paid = Math.min(d.minimum, d.balance, left);
      d.balance -= paid;
      left -= paid;
    }
    const open = list.filter(d => d.balance > 0.004)
      .sort((a, b) => mode === 'avalanche' ? b.rate - a.rate || a.balance - b.balance : a.balance - b.balance || b.rate - a.rate);
    for (const d of open) {
      const paid = Math.min(left, d.balance);
      d.balance -= paid;
      left -= paid;
    }
    if (!firstWin && list.some(d => d.balance <= 0.004)) firstWin = months;
  }
  return { months, interest, firstWin, done: list.every(d => d.balance <= 0.004) };
}

export default function PayoffRace() {
  const [debts, setDebts] = useState(START);
  const [budget, setBudget] = useState(1000);
  const change = (i: number, key: keyof Debt, value: number) => setDebts(debts.map((d, j) => j === i ? { ...d, [key]: value } : d));

  const minimums = debts.reduce((sum, d) => sum + (d.balance > 0 ? d.minimum : 0), 0);
  const a = run(debts, budget, 'avalanche');
  const s = run(debts, budget, 'snowball');
  const valid = budget >= minimums && a.done && s.done;
  const saved = s.interest - a.interest;

  return (
    <ToolFrame title="Avalanche vs. snowball race" note="Same debts, same monthly budget. Assumes fixed minimums, monthly interest and no new charges.">
      <div className="mt-4 space-y-4">
        {debts.map((d, i) => (
          <fieldset key={NAMES[i]} className="grid grid-cols-3 gap-2 sm:gap-4">
            <legend className="mb-1 text-sm font-bold">{NAMES[i]}</legend>
            <NumberField label="Balance ($)" value={d.balance} onChange={v => change(i, 'balance', v)} step={100} max={1000000} />
            <NumberField label="APR (%)" value={d.rate} onChange={v => change(i, 'rate', v)} step={0.5} max={100} />
            <NumberField label="Min. ($)" value={d.minimum} onChange={v => change(i, 'minimum', v)} step={10} max={100000} />
          </fieldset>
        ))}
        <NumberField label="Total you can pay each month ($)" value={budget} onChange={setBudget} step={50} max={1000000} />
      </div>
      {valid ? <>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2" aria-live="polite">
          <ResultCard label="Avalanche" value={`${usd(a.interest)} interest`} detail={`Debt-free in ${a.months} months. First debt gone in month ${a.firstWin}.`} good={saved >= 1} />
          <ResultCard label="Snowball" value={`${usd(s.interest)} interest`} detail={`Debt-free in ${s.months} months. First debt gone in month ${s.firstWin}.`} />
        </dl>
        <p className="mt-3 text-sm font-semibold">{Math.abs(saved) < 1 ? 'Both cost about the same here. Pick the one you will stick with.' : `The avalanche saves ${usd(saved)}.`}</p>
      </> : <p className="mt-4 text-sm font-semibold text-red-700" aria-live="polite">{budget < minimums ? `Your budget has to cover the minimums, which add up to ${usd(minimums)}.` : 'These debts are not paid off within 50 years at this budget. Try a higher amount.'}</p>}
    </ToolFrame>
  );
}
