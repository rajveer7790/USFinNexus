'use client';

import { useState } from 'react';
import { monthlyPayment, NumberField, ResultCard, SelectField, ToolFrame, usd } from '@/components/GuideTool';

/** Fannie Mae investment property price adjustment by loan-to-value, LLPA Matrix dated December 10, 2026. */
function investorFee(ltv: number): number {
  if (ltv <= 60) return 1.125;
  if (ltv <= 70) return 1.625;
  if (ltv <= 75) return 2.125;
  if (ltv <= 80) return 3.375;
  return 4.125;
}

export default function RentalLoanCheck() {
  const [price, setPrice] = useState(400000);
  const [down, setDown] = useState(25);
  const [units, setUnits] = useState('1');
  const [rate, setRate] = useState(7);
  const [rent, setRent] = useState(2900);
  const [taxIns, setTaxIns] = useState(550);
  const [costs, setCosts] = useState(25);

  const loan = price * (1 - down / 100);
  const minimum = units === '1' ? 15 : 25;
  const fee = investorFee(100 - down);
  const payment = monthlyPayment(loan, rate, 360) + taxIns;
  const dscr = payment > 0 ? rent / payment : 0;
  const cash = rent * (1 - costs / 100) - payment;

  return (
    <ToolFrame title="Rental loan check" note="Tests a 30-year loan three ways: the investor fee, the DSCR ratio and the cash left each month.">
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <NumberField label="Purchase price ($)" value={price} onChange={setPrice} step={5000} max={10000000} />
        <NumberField label="Down payment (%)" value={down} onChange={setDown} step={1} max={100} />
        <SelectField label="Number of units" value={units} onChange={setUnits} options={[['1', '1 unit'], ['2', '2 to 4 units']]} />
        <NumberField label="Interest rate on your quote (%)" value={rate} onChange={setRate} step={0.125} max={25} />
        <NumberField label="Monthly rent ($)" value={rent} onChange={setRent} step={50} max={100000} />
        <NumberField label="Monthly tax, insurance and HOA ($)" value={taxIns} onChange={setTaxIns} step={25} max={50000} />
        <NumberField label="Vacancy, repairs and management (% of rent)" value={costs} onChange={setCosts} step={1} max={100} />
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <ResultCard label="Full monthly payment" value={usd(payment)} detail={`on a ${usd(loan)} loan`} />
        <ResultCard label="Fannie Mae investor fee" value={usd((loan * fee) / 100)} detail={`${fee}% of the loan, often built into the rate`} />
        <ResultCard label="DSCR" value={dscr.toFixed(2)} detail="rent divided by payment" good={dscr >= 1} />
        <ResultCard label="Cash left each month" value={`${cash < 0 ? '−' : ''}${usd(Math.abs(cash))}`} detail="after vacancy, repairs and management" good={cash >= 0} />
      </dl>
      {down < minimum && <p className="mt-3 text-sm font-semibold text-red-700">Fannie Mae needs at least {minimum}% down for this purchase.</p>}
    </ToolFrame>
  );
}
