'use client';

import { useState, useMemo } from 'react';
import { formatCurrency } from '@/lib/formulas';
import { estimatePersonalLoanApr, parsePersonalLoanNumber, personalLoanScheduledCosts } from '@/lib/personal-loan';
import DisclaimerBanner from '@/components/DisclaimerBanner';
import { exportGenericCSV } from '@/lib/csvExporter';
import { Table2 } from 'lucide-react';

export default function PersonalLoanClient() {
    const [principal, setPrincipal] = useState(15000);
    const [rateText, setRateText] = useState('10.5');
    const [termMonths, setTermMonths] = useState(36);
    const [feeText, setFeeText] = useState('3');
    const [extraMonthly, setExtraMonthly] = useState(0);
    const parsedRate = parsePersonalLoanNumber(rateText, 0, 36);
    const parsedFee = parsePersonalLoanNumber(feeText, 0, 50);
    const rate = parsedRate ?? 0;
    const originationFee = parsedFee ?? 0;
    const valid = Number.isFinite(principal) && principal > 0 && parsedRate !== null && parsedFee !== null;
    const { fee, netProceeds, monthlyPayment, totalRepaid, totalInterest, costAboveCash } =
        personalLoanScheduledCosts(valid ? principal : 0, rate, termMonths, originationFee);
    const estimatedApr = valid ? estimatePersonalLoanApr(monthlyPayment, rate, termMonths, netProceeds, originationFee) : null;

    const amortization = useMemo(() => {
        if (!valid) return [];
        const r = rate / 100 / 12;
        let balance = principal;
        const rows = [];
        for (let m = 1; m <= termMonths; m++) {
            const interest = balance * r;
            const principalPaid = Math.min(monthlyPayment - interest, balance);
            balance -= principalPaid;
            rows.push({ month: m, payment: monthlyPayment, principal: principalPaid, interest, balance: Math.max(0, balance) });
        }
        return rows;
    }, [valid, principal, rate, termMonths, monthlyPayment]);

    const extraPlan = useMemo(() => {
        const r = rate / 100 / 12;
        let balance = principal, months = 0, interest = 0;
        if (extraMonthly <= 0 || monthlyPayment <= 0) return null;
        while (balance > 0.005 && months < 600) {
            const i = balance * r;
            interest += i;
            balance = balance + i - Math.min(monthlyPayment + extraMonthly, balance + i);
            months++;
        }
        return { months, interestSaved: Math.max(0, totalInterest - interest), monthsSaved: Math.max(0, termMonths - months) };
    }, [principal, rate, monthlyPayment, extraMonthly, totalInterest, termMonths]);

    const TERM_OPTIONS = [12, 24, 36, 48, 60, 84, 120];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-fade-in">
            <div className="mb-8">
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-navy-900 mb-4">Personal Loan Calculator: Monthly Payment, Fees, APR &amp; Extra Payments</h1>
                <p className="text-gray-600 max-w-2xl font-medium text-lg">
                    Estimate your fixed-rate personal loan payment, see how much cash you receive after a fee, and check what extra payments could save.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-2 card p-6 space-y-4">
                    <h2 className="text-sm font-bold uppercase tracking-wide mb-2" style={{ color: 'var(--color-text-muted)' }}>Loan Details</h2>

                    <div>
                        <label htmlFor="personalloan-loan-amount" className="input-label">Loan Amount</label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-500">$</span>
                            <input id="personalloan-loan-amount" type="number" className="input-field pl-7" value={principal} onChange={e => setPrincipal(+e.target.value)} step={500} min={100} />
                        </div>
                        <input aria-label="Loan Amount slider" type="range" min={1000} max={100000} step={500} value={principal} onChange={e => setPrincipal(+e.target.value)} className="slider w-full mt-2" style={{ '--value': `${((principal - 1000) / 99000) * 100}%` } as React.CSSProperties} />
                    </div>

                    <div>
                        <label htmlFor="personalloan-annual-note-interest-rate-excludes-fees" className="input-label">Annual Note Interest Rate (excludes fees)</label>
                        <div className="relative">
                            <input id="personalloan-annual-note-interest-rate-excludes-fees" type="number" className="input-field pr-8" value={rateText} onChange={e => setRateText(e.target.value)} step={0.1} min={0} max={36} />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-500">%</span>
                        </div>
                        <input aria-label="Annual Note Interest Rate (excludes fees) slider" type="range" min={0} max={36} step={0.5} value={rate} onChange={e => setRateText(e.target.value)} className="slider w-full mt-2" style={{ '--value': `${(rate / 36) * 100}%` } as React.CSSProperties} />
                    </div>

                    <div>
                        <label className="input-label">Loan Term</label>
                        <div className="flex flex-wrap gap-2">
                            {TERM_OPTIONS.map(t => (
                                <button
                                    key={t}
                                    onClick={() => setTermMonths(t)}
                                    className={`px-3 py-2 min-h-[36px] rounded-lg text-xs font-semibold border transition-all ${termMonths === t ? 'text-white border-transparent' : 'border-current'}`}
                                    style={{ background: termMonths === t ? 'var(--color-navy)' : 'transparent', color: termMonths === t ? 'white' : 'var(--color-text-muted)' }}
                                >
                                    {t} mo
                                </button>
                            ))}
                        </div>
                    </div>

                    <div><label className="input-label" htmlFor="origination-fee">Origination fee withheld (%)</label><input id="origination-fee" type="number" min={0} max={50} step={0.1} value={feeText} onChange={e => setFeeText(e.target.value)} className="input-field" />{estimatedApr !== null && <p className="text-xs mt-2">Net proceeds: {formatCurrency(netProceeds)}. Estimated actuarial APR: {estimatedApr.toFixed(2)}%. Assumes fee deducted upfront; compare the lender&apos;s legally disclosed APR, which may include other charges.</p>}</div>{/* Payoff visual */}
                    <div>
                        <label htmlFor="personalloan-extra" className="input-label">Extra payment each month (optional)</label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-500">$</span>
                            <input id="personalloan-extra" type="number" className="input-field pl-7" value={extraMonthly} onChange={e => setExtraMonthly(Math.max(0, +e.target.value || 0))} step={25} min={0} />
                        </div>
                        {extraPlan && <p className="mt-2 text-sm" aria-live="polite">Paying {formatCurrency(extraMonthly)} more a month pays the loan off in <strong>{extraPlan.months} months</strong> ({extraPlan.monthsSaved} sooner) and saves about <strong>{formatCurrency(extraPlan.interestSaved)}</strong> in interest. Check that your lender has no prepayment penalty and applies extra money to principal.</p>}
                    </div>

                    {valid && <div className="mt-4 p-4 rounded-xl" style={{ background: 'var(--color-bg-secondary)' }}>
                        <div className="flex justify-between text-xs mb-2" style={{ color: 'var(--color-text-muted)' }}>
                            <span>Principal</span>
                            <span>Interest Cost</span>
                        </div>
                        <div className="h-4 rounded-full overflow-hidden flex">
                            <div className="h-full" style={{ width: `${(principal / totalRepaid) * 100}%`, background: '#0A2540' }} />
                            <div className="h-full" style={{ width: `${(totalInterest / totalRepaid) * 100}%`, background: '#00C853' }} />
                        </div>
                        <div className="flex justify-between text-xs mt-1">
                            <span style={{ color: '#0A2540' }} className="font-bold">{((principal / totalRepaid) * 100).toFixed(0)}%</span>
                            <span style={{ color: '#00C853' }} className="font-bold">{((totalInterest / totalRepaid) * 100).toFixed(0)}%</span>
                        </div>
                    </div>}
                </div>

                <div className="lg:col-span-3 space-y-5 lg:self-start">
                    {valid ? <div className="card p-6 animate-slide-up">
                        <div className="text-center mb-6">
                            <p className="text-xs font-bold uppercase tracking-widest mb-1 text-gray-500">Scheduled monthly payment</p>
                            <div className="payment-amount">{formatCurrency(monthlyPayment, 2)}</div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
                            {[
                                ['Total interest', formatCurrency(totalInterest, 2), 'text-red-500'],
                                ['Total repaid', formatCurrency(totalRepaid, 2), ''],
                                ['Loan Term', `${termMonths} months`, ''],
                            ].map(([l, v, cls]) => (
                                <div key={String(l)} className="p-3 rounded-xl text-center" style={{ background: 'var(--color-bg-secondary)' }}>
                                    <p className="text-xs mb-0.5" style={{ color: 'var(--color-text-muted)' }}>{l}</p>
                                    <p className={`text-sm font-bold ${cls}`}>{v}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mb-5 rounded-xl p-4 text-sm" style={{ background: 'var(--color-bg-secondary)' }}>
                            <p>Cash received: <strong>{formatCurrency(netProceeds, 2)}</strong></p>
                            <p>Cost above cash received: <strong>{formatCurrency(costAboveCash, 2)}</strong></p>
                            <p className="mt-1 text-xs" style={{ color: 'var(--color-text-muted)' }}>
                                Scheduled interest plus the {formatCurrency(fee, 2)} fee withheld upfront. The results and schedule here exclude optional extra payments.
                            </p>
                        </div>
                        <button onClick={() => exportGenericCSV(['Month', 'Payment', 'Principal', 'Interest', 'Balance'], amortization.map(r => [r.month, r.payment.toFixed(2), r.principal.toFixed(2), r.interest.toFixed(2), r.balance.toFixed(2)]), 'USFinNexus-PersonalLoan.csv')} className="btn-outline w-full mb-4">
                            <Table2 size={16} /> Download Payoff Schedule (CSV)
                        </button>
                        <details><summary className="cursor-pointer py-3 font-semibold">View monthly payoff schedule</summary><div className="overflow-x-auto rounded-xl border" style={{ borderColor: 'var(--color-border)', maxHeight: '280px' }}>
                            <table className="data-table">
                                <thead><tr><th>#</th><th>Payment</th><th>Principal</th><th>Interest</th><th>Balance</th></tr></thead>
                                <tbody>
                                    {amortization.map(r => (
                                        <tr key={r.month}>
                                            <td className="text-center text-xs">{r.month}</td>
                                            <td>{formatCurrency(r.payment)}</td>
                                            <td style={{ color: '#00C853' }}>{formatCurrency(r.principal)}</td>
                                            <td className="text-red-500">{formatCurrency(r.interest)}</td>
                                            <td>{formatCurrency(r.balance)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </details></div> : <p role="alert" className="card p-6 text-sm font-semibold">{rateText.trim() === '' ? 'Enter the annual note interest rate, or 0 for a 0% loan.' : feeText.trim() === '' ? 'Enter the origination fee percentage, or 0 if there is no fee.' : 'Enter a positive loan amount, a note rate from 0% to 36%, and a fee from 0% to 50%.'}</p>}
                    <DisclaimerBanner calculatorName="the Personal Loan Calculator" />
                </div>
            </div>
        </div>
    );
}
