'use client';

import { useId, useState } from 'react';

const STEPS: Record<string, { label: string; first: string; then: string; keep: string }> = {
  money: { label: 'The bank still has my money', first: 'Ask how the balance will be returned, on what date and to which address.', then: 'If the bank says the money is on hold, ask for the amount, the reason it can share and the next review date. Then file a complaint with its regulator if you get no clear answer.', keep: 'Final statement, closure letter, case number.' },
  pay: { label: 'My paycheck went to the closed account', first: 'Tell payroll today and give them new account details.', then: 'Ask payroll whether the deposit came back and when it will be reissued. Ask for a paper check or pay card if you need the money sooner.', keep: 'Pay stub, payday, last four digits of the old account.' },
  owe: { label: 'I owed the bank money', first: 'Ask for an itemized balance before you pay.', then: 'Pay or dispute it in writing, then ask for a zero-balance letter. An unpaid balance can go to collections and to a checking-account report.', keep: 'Itemized balance, payment receipt, zero-balance letter.' },
  idle: { label: 'It closed because I did not use it', first: 'Ask the bank whether it can reopen the account or mail your balance.', then: 'If the bank already sent the money to the state, claim it free through your state unclaimed property office.', keep: 'Old statement, ID, proof of your past address.' },
  fraud: { label: 'The bank mentioned fraud or a review', first: 'Ask whether the account is restricted or closed, and how to send documents.', then: 'Send proof of where the deposit came from. Do not move new income to that bank while the review is open.', keep: 'Check images, invoices, sender details, call log.' },
};

export default function ClosureNextStep() {
  const [key, setKey] = useState('money');
  const id = useId();
  const s = STEPS[key];
  return (
    <section aria-labelledby={id + 'h'} className="not-prose my-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-900 sm:p-5">
      <h3 id={id + 'h'} className="text-lg font-bold">What should I do first?</h3>
      <label htmlFor={id} className="mt-3 block text-sm font-semibold">Pick the line that fits you best</label>
      <select id={id} value={key} onChange={e => setKey(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base">
        {Object.entries(STEPS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
      </select>
      <dl className="mt-4 space-y-3 text-sm" aria-live="polite">
        <div className="rounded-lg bg-blue-50 p-3 ring-1 ring-blue-200"><dt className="font-bold">Do this first</dt><dd className="mt-1">{s.first}</dd></div>
        <div className="rounded-lg bg-white p-3 ring-1 ring-slate-200"><dt className="font-bold">Then</dt><dd className="mt-1">{s.then}</dd></div>
        <div className="rounded-lg bg-white p-3 ring-1 ring-slate-200"><dt className="font-bold">Keep</dt><dd className="mt-1">{s.keep}</dd></div>
      </dl>
    </section>
  );
}
