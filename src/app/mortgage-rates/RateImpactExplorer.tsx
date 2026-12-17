'use client';

import { useState } from 'react';

type Props = { benchmarkRate: number; benchmarkDate: string; benchmark15?: number };
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export function monthlyPrincipalInterest(amount: number, annualRate: number, years: 15 | 30) {
    const months = years * 12;
    const rate = annualRate / 1200;
    return rate === 0 ? amount / months : amount * rate / -Math.expm1(-months * Math.log1p(rate));
}

export default function RateImpactExplorer({ benchmarkRate, benchmarkDate, benchmark15 }: Props) {
    const [amount, setAmount] = useState('400000');
    const [term, setTerm] = useState<15 | 30>(30);
    const [quote, setQuote] = useState('');
    const balance = Number(amount);
    const rate = Number(quote);
    const amountValid = amount.trim() !== '' && Number.isFinite(balance) && balance >= 1 && balance <= 100_000_000;
    const hasQuote = quote.trim() !== '';
    const quoteValid = hasQuote && Number.isFinite(rate) && rate >= 0 && rate <= 100;
    const benchmark = term === 15 ? benchmark15 : benchmarkRate;
    const hasBenchmark = typeof benchmark === 'number' && Number.isFinite(benchmark) && benchmark >= 0 && benchmark <= 100;
    const quotePayment = amountValid && quoteValid ? monthlyPrincipalInterest(balance, rate, term) : undefined;
    const benchmarkPayment = amountValid && hasBenchmark ? monthlyPrincipalInterest(balance, benchmark, term) : undefined;
    const difference = quotePayment !== undefined && benchmarkPayment !== undefined ? Math.round((quotePayment - benchmarkPayment) * 100) / 100 : undefined;

    return (
        <section aria-labelledby="rate-impact-title" className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-slate-950 px-5 py-6 text-white sm:px-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-teal-300">Payment comparison</p>
                <h2 id="rate-impact-title" className="mt-2 text-2xl font-bold" style={{ color: "#f8fbff" }}>What would your quoted rate cost?</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">Compare monthly principal and interest with the Freddie Mac weekly average for the same term.</p>
            </div>
            <div className="space-y-5 p-5 sm:p-8">
                <div className="grid gap-4 sm:grid-cols-3">
                    <label className="flex min-w-0 flex-col justify-between gap-1.5 text-sm font-semibold text-slate-900">Loan amount ($)
                        <input type="number" inputMode="decimal" step="any" min="1" max="100000000" value={amount} onChange={e => setAmount(e.target.value)} aria-invalid={!amountValid} aria-describedby="rate-impact-help" className="min-h-11 min-w-0 text-base rounded-xl border border-slate-400 bg-white px-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700" />
                    </label>
                    <label className="flex min-w-0 flex-col justify-between gap-1.5 text-sm font-semibold text-slate-900">Fixed term
                        <select value={term} onChange={e => setTerm(e.target.value === '15' ? 15 : 30)} className="min-h-11 min-w-0 text-base rounded-xl border border-slate-400 bg-white px-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700">
                            <option value="30">30 years</option><option value="15">15 years</option>
                        </select>
                    </label>
                    <label className="flex min-w-0 flex-col justify-between gap-1.5 text-sm font-semibold text-slate-900">Quoted interest rate (%)
                        <input type="number" inputMode="decimal" step="any" min="0" max="100" value={quote} onChange={e => setQuote(e.target.value)} aria-invalid={hasQuote && !quoteValid} aria-describedby="rate-impact-help" className="min-h-11 min-w-0 text-base rounded-xl border border-slate-400 bg-white px-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700" />
                    </label>
                </div>
                <p id="rate-impact-help" className="text-sm text-slate-600">Enter the lender&apos;s interest rate (the note rate), not APR. Switching terms keeps any rate you entered.</p>
                <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl bg-slate-100 p-4 text-slate-900"><p className="text-sm font-semibold">Freddie Mac benchmark</p><p className="mt-1 break-words text-xl font-bold tabular-nums">{benchmarkPayment === undefined ? '—' : money.format(benchmarkPayment) + ' / month'}</p><p className="mt-1 text-xs text-slate-700">{hasBenchmark ? `${benchmark.toFixed(2)}% · ${benchmarkDate}` : `No ${term}-year benchmark provided`}</p></div>
                    <div className="rounded-xl bg-teal-50 p-4 text-slate-900"><p className="text-sm font-semibold">Your quote</p><p className="mt-1 break-words text-xl font-bold tabular-nums">{quotePayment === undefined ? '—' : money.format(quotePayment) + ' / month'}</p></div>
                </div>
                <p role="status" className="text-sm font-semibold text-slate-800">{!amountValid ? 'Enter a valid loan amount.' : !hasQuote ? 'Enter your lender’s note rate to compare payments.' : !quoteValid ? 'Enter an interest rate between 0% and 100%.' : difference === undefined ? 'There is no matching benchmark for this term.' : difference === 0 ? 'The estimated monthly payments match.' : `Your quote is ${money.format(Math.abs(difference))} ${difference > 0 ? 'more' : 'less'} per month than the benchmark.`}</p>
                <p className="border-t border-slate-200 pt-3 text-xs leading-relaxed text-slate-600">Estimates exclude property taxes, insurance, mortgage insurance, HOA dues, points and closing costs. The benchmark is a national weekly average, not a lender offer.</p>
            </div>
        </section>
    );
}

