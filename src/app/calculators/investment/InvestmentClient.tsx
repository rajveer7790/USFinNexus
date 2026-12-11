'use client';

import React, { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import CalculatorLayout from '@/components/ui/CalculatorLayout';

const InvestmentChart = dynamic(() => import('./InvestmentChart'), {
    ssr: false,
    loading: () => <div className="flex items-center justify-center h-full text-gray-500 text-sm text-center px-4">Balance chart draws from the inputs above; the results summary shows the same figures.</div>,
});
import LabeledInput from '@/components/ui/LabeledInput';
import CustomSlider from '@/components/ui/CustomSlider';

export default function InvestmentClient() {
    const [initialDeposit, setInitialDeposit] = useState(10000);
    const [monthlyDeposit, setMonthlyDeposit] = useState(500);
    const [interestRate, setInterestRate] = useState(8);
    const [years, setYears] = useState(20);
    const [frequency,setFrequency]=useState(12);
    const [expenseRatio,setExpenseRatio]=useState(0);
    const [inflation, setInflation] = useState(2.5);
    const [tbillYield, setTbillYield] = useState(4.0);
    const [stateTax, setStateTax] = useState(5);

    // Calculate growth
    const chartData = useMemo(() => {
        let balance = initialDeposit;
        let totalPrincipal = initialDeposit;
        const monthlyRate = Math.pow(Math.pow(1 + interestRate / 100 / frequency, frequency) * (1 - expenseRatio / 100), 1 / 12) - 1;

        const data = [];
        data.push({ year: 0, balance, principal: totalPrincipal, interest: 0 });

        for (let y = 1; y <= years; y++) {
            for (let m = 0; m < 12; m++) {
                balance = balance * (1 + monthlyRate) + monthlyDeposit;
                totalPrincipal += monthlyDeposit;
            }
            data.push({
                year: y,
                balance: Math.round(balance),
                principal: Math.round(totalPrincipal),
                interest: Math.round(balance - totalPrincipal)
            });
        }
        return data;
    }, [initialDeposit, monthlyDeposit, interestRate, years, frequency, expenseRatio]);

    const finalData = chartData[chartData.length - 1];

    const InputSection = (
        <div className="glass-card p-4 sm:p-6 space-y-6"><label htmlFor="compound-frequency">Compounding frequency<select id="compound-frequency" value={frequency} onChange={e=>setFrequency(+e.target.value)} className="input-field">{[[1,"Annual"],[4,"Quarterly"],[12,"Monthly"],[365,"Daily"]].map(([v,label])=><option key={v} value={v}>{label}</option>)}</select></label><label htmlFor="expense-ratio">Annual investment expense ratio (%)<input id="expense-ratio" type="number" min={0} max={10} step={.01} value={expenseRatio} onChange={e=>setExpenseRatio(Math.max(0,Math.min(10,+e.target.value)))} className="input-field" /></label><p className="text-xs">Nominal annual return compounded at the selected frequency; fees applied as annual percentage drag and contributions at month end. The duration is capped at 50 years. Not a forecast. Taxes and inflation excluded.</p>
            <div className="space-y-4">
                <LabeledInput
                    label="Initial Deposit"
                    prefix="$"
                    type="number"
                    value={initialDeposit}
                    onChange={(e) => setInitialDeposit(Math.max(0, Number(e.target.value) || 0))}
                />
            </div>

            <div className="space-y-4">
                <LabeledInput
                    label="Monthly Deposit"
                    prefix="$"
                    type="number"
                    value={monthlyDeposit}
                    onChange={(e) => setMonthlyDeposit(Math.max(0, Number(e.target.value) || 0))}
                />
            </div>

            <div className="pt-4 border-t border-gray-200 space-y-4">
                <div className="flex justify-between items-center mb-2">
                    <LabeledInput
                        label="Interest Rate"
                        suffix="%"
                        type="number"
                        value={interestRate}
                        onChange={(e) => setInterestRate(Math.max(-99, Math.min(100, Number(e.target.value))))}
                        step="0.1"
                        className="w-1/2"
                    />
                </div>
                <CustomSlider label="Interest rate slider" min={0} max={20} step={0.1} value={interestRate} onChange={setInterestRate} />
            </div>

            <div className="pt-4 border-t border-gray-200 space-y-4">
                <div className="flex justify-between items-center mb-2">
                    <LabeledInput
                        label="Years to Grow"
                        suffix="Yrs"
                        type="number"
                        value={years}
                        onChange={(e) => setYears(Math.max(1, Math.min(50, Math.trunc(Number(e.target.value)))))}
                        className="w-1/2"
                    />
                </div>
                <CustomSlider label="Years to grow slider" min={1} max={50} value={years} onChange={setYears} />
            </div>
            <LabeledInput label="Inflation rate for today's-dollars value" suffix="%" type="number" step="0.1" value={inflation} onChange={(e) => setInflation(Math.max(0, Math.min(20, Number(e.target.value) || 0)))} />
        </div>
    );

    const ResultsSection = (
        <div className="space-y-6">
            <div className="grid grid-cols-1 gap-3 sm:gap-4">
                <div className="glass-panel p-4 sm:p-6 border-l-4 border-l-[#0da6f2]">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Total Future Value</p>
                    <p className="text-3xl sm:text-5xl font-black text-navy-900 tabular-nums">
                        ${finalData?.balance.toLocaleString('en-US')}
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <div className="glass-panel p-4 border-l-4 border-l-[#0a1628]">
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Principal</p>
                        <p className="text-lg sm:text-xl font-bold text-navy-900">${finalData?.principal.toLocaleString('en-US')}</p>
                    </div>
                    <div className="glass-panel p-4 border-l-4 border-l-[#00C853]">
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Interest Earned</p>
                        <p className="text-lg sm:text-2xl font-black text-[#00C853]">${finalData?.interest.toLocaleString('en-US')}</p>
                    </div>
                </div>
            </div>

            {finalData && <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="glass-panel p-4 border-l-4 border-l-amber-500">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">In today&apos;s dollars ({inflation}% inflation)</p>
                    <p className="text-lg sm:text-2xl font-black text-navy-900">${Math.round(finalData.balance / Math.pow(1 + inflation / 100, years)).toLocaleString('en-US')}</p>
                </div>
                <div className="glass-panel p-4 border-l-4 border-l-violet-500">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Rule of 72</p>
                    <p className="text-sm text-navy-900">{interestRate > 0 ? <>Money doubles in about <strong>{(72 / interestRate).toFixed(1)} years</strong> at {interestRate}%.</> : 'Enter a positive rate.'}</p>
                </div>
            </div>}
            <section className="glass-card p-4 sm:p-5 space-y-3" aria-labelledby="tbill-hysa">
                <h2 id="tbill-hysa" className="text-base font-bold">T-bill vs. high-yield savings: state tax-equivalent yield</h2>
                <div className="grid grid-cols-2 gap-3">
                    <LabeledInput label="T-bill yield" suffix="%" type="number" step="0.01" value={tbillYield} onChange={(e) => setTbillYield(Math.max(0, Number(e.target.value) || 0))} />
                    <LabeledInput label="Your state income tax rate" suffix="%" type="number" step="0.1" value={stateTax} onChange={(e) => setStateTax(Math.max(0, Math.min(15, Number(e.target.value) || 0)))} />
                </div>
                <p className="text-sm">Treasury interest is exempt from state and local income tax; bank savings interest is not. A {tbillYield}% T-bill matches a savings account paying <strong>{stateTax < 100 ? (tbillYield / (1 - stateTax / 100)).toFixed(2) : '—'}%</strong> before federal tax.</p>
                <p className="text-xs text-gray-500">Formula: equivalent savings yield = T-bill yield ÷ (1 − state tax rate). Both are taxed federally. Source: <a className="underline" href="https://www.treasurydirect.gov/marketable-securities/treasury-bills/">TreasuryDirect</a>.</p>
            </section>
            <div className="glass-card p-4 sm:p-6 h-[260px] sm:h-[340px]">
                <h3 className="text-xs font-bold uppercase tracking-widest mb-3 sm:mb-4 text-gray-500">Balance History</h3>
                <InvestmentChart chartData={chartData} />
            </div>
        </div>
    );

    return (
        <CalculatorLayout
            title="Investment & Compound Interest Calculator"
            description="See how the power of compound interest multiplies your money over time. Compare your total deposits against the total interest earned."
            inputs={InputSection}
            results={ResultsSection}
        />
    );
}
