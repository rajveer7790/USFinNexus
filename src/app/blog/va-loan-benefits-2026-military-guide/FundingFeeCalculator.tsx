'use client';

import { useState } from 'react';
import { NumberField, ResultCard, SelectField, ToolFrame, usd } from '@/components/GuideTool';

export default function FundingFeeCalculator() {
  const [price, setPrice] = useState(400000);
  const [down, setDown] = useState(0);
  const [use, setUse] = useState('first');
  const [exempt, setExempt] = useState('no');

  const share = price > 0 ? down / price : 0;
  const rate = exempt === 'yes' ? 0 : share >= 0.1 ? 1.25 : share >= 0.05 ? 1.5 : use === 'first' ? 2.15 : 3.3;
  const loan = Math.max(0, price - down);
  const fee = (loan * rate) / 100;

  return (
    <ToolFrame title="VA funding fee calculator" note="For a VA purchase loan, using the rates VA publishes.">
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <NumberField label="Home price ($)" value={price} onChange={setPrice} step={5000} />
        <NumberField label="Down payment ($)" value={down} onChange={setDown} step={1000} />
        <SelectField label="Have you used a VA loan before?" value={use} onChange={setUse} options={[['first', 'No, this is my first'], ['later', 'Yes']]} />
        <SelectField label="Do you get VA disability pay or meet another exemption?" value={exempt} onChange={setExempt} options={[['no', 'No'], ['yes', 'Yes']]} />
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <ResultCard label={`Funding fee (${rate}%)`} value={usd(fee)} good={fee === 0} />
        <ResultCard label="Loan if you add the fee" value={usd(loan + fee)} detail={`${usd(loan)} without the fee`} />
      </dl>
    </ToolFrame>
  );
}
