'use client';

import { useState, useMemo } from 'react';
import { calcAutoLoan, formatCurrency } from '@/lib/formulas';
import DisclaimerBanner from '@/components/DisclaimerBanner';
import { exportGenericCSV } from '@/lib/csvExporter';
import { Table2 } from 'lucide-react';
import { autoLoanTradeInBreakdown } from './trade-in-equity';

export default function AutoLoanClient() {
    const [vehiclePrice, setVehiclePrice] = useState(35000);
    const [downPayment, setDownPayment] = useState(5000);
    const [tradeIn, setTradeIn] = useState(0);
    const [tradeInPayoff, setTradeInPayoff] = useState(0);
    const [salesTax, setSalesTax] = useState(8);
    const [creditApplies, setCreditApplies] = useState(false);
    const [rate, setRate] = useState(7.5);
    const [termMonths, setTermMonths] = useState(60);
    const [insurance, setInsurance] = useState(0);
    const [fuel, setFuel] = useState(0);
    const [maintenance, setMaintenance] = useState(0);
    const [resale, setResale] = useState(0);
    const ownershipInputs = [insurance, fuel, maintenance, resale];
    const hasOwnershipInputs = ownershipInputs.some(value => value > 0);
    const validOwnershipInputs = ownershipInputs.every(value => Number.isFinite(value) && value >= 0);

    const breakdown = useMemo(() => autoLoanTradeInBreakdown(vehiclePrice, downPayment, tradeIn, tradeInPayoff, salesTax, creditApplies), [vehiclePrice, downPayment, tradeIn, tradeInPayoff, salesTax, creditApplies]);
    const result = useMemo(() => {
        if (!breakdown || !Number.isFinite(rate) || rate < 0) return null;
        return calcAutoLoan({
            vehiclePrice,
            downPayment: downPayment - tradeInPayoff,
            tradeInValue: tradeIn,
            taxableAmountOverride: breakdown.taxableAmount,
            salesTaxRate: salesTax,
            annualInterestRate: rate,
            loanTermMonths: termMonths,
        });
    }, [breakdown, vehiclePrice, downPayment, tradeIn, tradeInPayoff, salesTax, rate, termMonths]);

    const handleCSV = () => {
        if (!result) return;
        exportGenericCSV(
            ['Month', 'Payment', 'Principal', 'Interest', 'Balance'],
            result.amortization.map(r => [r.month, r.payment.toFixed(2), r.principal.toFixed(2), r.interest.toFixed(2), r.balance.toFixed(2)]),
            'USFinNexus-AutoLoan.csv'
        );
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-fade-in">
            <div className="mb-8">
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-navy-900 mb-4">Auto Loan &amp; Car Payment Calculator with Taxes and Trade-In</h1>
                <p className="text-gray-600 max-w-2xl font-medium text-lg">
                    Estimate your monthly car payments including estimated sales tax, net trade-in equity, and interest. Download an amortization schedule for your estimate.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-2 card p-6 space-y-4">
                    <h2 className="text-sm font-bold uppercase tracking-wide mb-2" style={{ color: 'var(--color-text-muted)' }}>Vehicle Details</h2>

                    {[
                        { label: 'Vehicle Price', value: vehiclePrice, set: setVehiclePrice, prefix: '$', step: 500 },
                        { label: 'Down Payment', value: downPayment, set: setDownPayment, prefix: '$', step: 500 },
                        { label: 'Trade-In Value', value: tradeIn, set: setTradeIn, prefix: '$', step: 500 },
                        { label: 'Amount Still Owed on Trade-In', value: tradeInPayoff, set: setTradeInPayoff, prefix: '$', step: 100, help: 'Enter the current payoff quote if this car will be traded in. Leave at $0 for a paid-off trade-in or no trade-in.' },
                        { label: 'Sales Tax Rate', value: salesTax, set: setSalesTax, suffix: '%', step: 0.1 },
                        { label: 'Annual Contract Interest Rate', value: rate, set: setRate, suffix: '%', step: 0.1 },
                    ].map(f => (
                        <div key={f.label}>
                            <label className="input-label">{f.label}</label>
                            <div className="relative">
                                {f.prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-500">{f.prefix}</span>}
                                <input aria-label={f.label} aria-describedby={f.help ? 'auto-trade-payoff-help' : undefined} type="number" className={`input-field ${f.prefix ? 'pl-7' : ''} ${f.suffix ? 'pr-8' : ''}`} value={f.value} onChange={e => f.set(+e.target.value)} step={f.step} min={0} />
                                {f.suffix && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-500">{f.suffix}</span>}
                            </div>
                            {f.help && <p id="auto-trade-payoff-help" className="mt-1 text-xs text-gray-600">{f.help}</p>}
                        </div>
                    ))}

                    <div>
                        <label className="input-label" htmlFor="auto-trade-tax-credit">Does the trade-in reduce taxable price?</label>
                        <select id="auto-trade-tax-credit" className="input-field" aria-describedby="auto-trade-tax-help" value={creditApplies ? 'yes' : 'no'} onChange={e => setCreditApplies(e.target.value === 'yes')}>
                            <option value="no">No or not sure · tax the full vehicle price</option>
                            <option value="yes">Yes · subtract the eligible trade-in value</option>
                        </select>
                        <p id="auto-trade-tax-help" className="mt-1 text-sm text-gray-600">Choose Yes only if your transaction qualifies. The old loan payoff does not reduce the taxable price. Dealer and registration fees are not modeled.</p>
                    </div>
                    <div>
                        <label className="input-label">Loan Term</label>
                        <div className="flex flex-wrap gap-2">
                            {[24, 36, 48, 60, 72, 84].map(t => (
                                <button
                                    key={t}
                                    type="button"
                                    aria-pressed={termMonths === t}
                                    onClick={() => setTermMonths(t)}
                                    className={`px-3 py-2 min-h-[36px] rounded-lg text-xs font-semibold border transition-all ${termMonths === t ? 'text-white border-transparent' : 'border-current'}`}
                                    style={{ background: termMonths === t ? 'var(--color-navy)' : 'transparent', color: termMonths === t ? 'white' : 'var(--color-text-muted)' }}
                                >
                                    {t} mo
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-3 space-y-5 lg:self-start">
                    {result && breakdown ? (
                        <div className="card p-6 animate-slide-up">
                            <div className="text-center mb-6">
                                <p className="text-xs font-bold uppercase tracking-widest mb-1 text-gray-500">Monthly Payment</p>
                                <div className="payment-amount">{formatCurrency(result.monthlyPayment)}</div>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                                {[
                                    ['Loan Amount', formatCurrency(result.loanAmount)],
                                    ['Total Interest', formatCurrency(result.totalInterest)],
                                    ['Loan Payments Plus Cash Down', formatCurrency(result.totalCost - breakdown.netTradeEquity)],
                                ].map(([l, v]) => (
                                    <div key={String(l)} className="p-3 rounded-xl text-center" style={{ background: 'var(--color-bg-secondary)' }}>
                                        <p className="text-xs mb-0.5" style={{ color: 'var(--color-text-muted)' }}>{l}</p>
                                        <p className="text-sm font-bold">{v}</p>
                                    </div>
                                ))}
                            </div>
                            <dl className="mb-4 space-y-2 rounded-xl border p-4 text-sm">
                                <div className="flex justify-between gap-2"><dt>Vehicle price</dt><dd>{formatCurrency(vehiclePrice, 2)}</dd></div>
                                <div className="flex justify-between gap-2"><dt>Estimated taxable price</dt><dd>{formatCurrency(breakdown.taxableAmount, 2)}</dd></div>
                                <div className="flex justify-between gap-2"><dt>Estimated sales tax</dt><dd>{formatCurrency(breakdown.estimatedTax, 2)}</dd></div>
                                <div className="flex justify-between gap-2"><dt>Cash down payment</dt><dd>{formatCurrency(downPayment, 2)}</dd></div>
                                <div className="flex justify-between gap-2"><dt>Net trade-in equity (value minus payoff)</dt><dd>{breakdown.netTradeEquity === 0 ? "No trade-in entered" : formatCurrency(breakdown.netTradeEquity, 2)}</dd></div>
                                <div className="flex justify-between gap-2 border-t pt-2 font-bold"><dt>Amount financed</dt><dd>{formatCurrency(result.loanAmount, 2)}</dd></div>
                                <div className="flex justify-between gap-2"><dt>Total cost including net trade-in equity</dt><dd>{formatCurrency(result.totalCost, 2)}</dd></div>
                            </dl>
                            {breakdown.netTradeEquity < 0 && <p className="mb-4 text-sm text-amber-800">The estimate rolls {formatCurrency(-breakdown.netTradeEquity, 2)} of negative equity into this loan. Confirm the lender permits it and compare the added interest.</p>}
                            <details className="mb-4 rounded-xl border p-4">
                                <summary className="cursor-pointer font-semibold">Estimate cost of ownership through loan payoff</summary>
                                <p className="my-2 text-sm text-gray-600">Enter monthly costs and the estimated resale value at the end of the loan. Leave resale at zero to see total outlay before resale.</p>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    {([
                                        ['Monthly insurance ($)', insurance, setInsurance],
                                        ['Monthly fuel or charging ($)', fuel, setFuel],
                                        ['Monthly maintenance ($)', maintenance, setMaintenance],
                                        ['Estimated resale value ($)', resale, setResale],
                                    ] as const).map(([label, value, set]) => (
                                        <label key={label} className="text-sm font-semibold">{label}
                                            <input type="number" min={0} className="input-field mt-1" value={value} onChange={event => set(Number(event.target.value))} />
                                        </label>
                                    ))}
                                </div>
                                {hasOwnershipInputs && validOwnershipInputs && (
                                    <p className="mt-3 font-semibold" aria-live="polite">
                                        Estimated net cost over {termMonths} months: {formatCurrency(result.totalCost + termMonths * (insurance + fuel + maintenance) - resale)}
                                    </p>
                                )}
                                {!validOwnershipInputs && <p role="status" className="mt-3 text-sm text-amber-800">Enter nonnegative ownership amounts.</p>}
                                <p className="mt-2 text-sm text-gray-600">Starts from the total cost including net trade-in equity, adds the monthly costs above and subtracts resale value. Registration and dealer fees are excluded.</p>
                            </details>
                            <button onClick={handleCSV} className="btn-outline w-full mb-4">
                                <Table2 size={16} /> Download Amortization CSV
                            </button>
                            <div className="overflow-x-auto rounded-xl border" style={{ borderColor: 'var(--color-border)', maxHeight: '280px' }}>
                                <table className="data-table">
                                    <thead><tr><th>#</th><th>Payment</th><th>Principal</th><th>Interest</th><th>Balance</th></tr></thead>
                                    <tbody>
                                        {result.amortization.map(r => (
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
                        </div>
                    ) : (
                        <div className="card p-4 sm:p-6 text-center">
                            <p className="text-lg font-bold">Enter valid vehicle details with nonnegative costs and a down payment and trade-in that do not exceed the modeled purchase cost.</p>
                        </div>
                    )}
                    <DisclaimerBanner calculatorName="the Auto Loan Calculator" />
                </div>
            </div>
        </div>
    );
}
