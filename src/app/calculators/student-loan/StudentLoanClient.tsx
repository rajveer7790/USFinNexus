'use client';

import React, { useState, useMemo, useDeferredValue } from 'react';
import dynamic from 'next/dynamic';
import CalculatorLayout from '@/components/ui/CalculatorLayout';

const StudentLoanChart = dynamic(() => import('./StudentLoanChart'), {
    ssr: false,
    loading: () => <div className="flex items-center justify-center h-full text-gray-500 text-sm text-center px-4">Balance chart draws from the inputs above; the results summary shows the same figures.</div>,
});
import LabeledInput from '@/components/ui/LabeledInput';
import CustomSlider from '@/components/ui/CustomSlider';
import { estimateStudentLoan } from './studentLoanEstimate';
import RepaymentPlanCompare from './RepaymentPlanCompare';

export default function StudentLoanClient() {
    const [balance, setBalance] = useState(35000);
    const [interestRate, setInterestRate] = useState(5.5);
    const [years, setYears] = useState(10);
    const [extraPayment, setExtraPayment] = useState(100);

    // Defer heavy dual-amortization simulation
    const dBalance = useDeferredValue(balance);
    const dRate = useDeferredValue(interestRate);
    const dYears = useDeferredValue(years);
    const dExtra = useDeferredValue(extraPayment);

    const calculation = useMemo(() => estimateStudentLoan(dBalance, dRate, dYears, dExtra), [dBalance, dRate, dYears, dExtra]);

    const InputSection = (
        <div className="glass-card p-4 sm:p-6 space-y-6">
            <LabeledInput
                label="Current Loan Balance"
                prefix="$"
                type="number"
                value={balance}
                onChange={(e) => setBalance(Number(e.target.value))}
            />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <LabeledInput
                    label="Interest Rate"
                    suffix="%"
                    type="number"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    step="0.1"
                />
                <LabeledInput
                    label="Original Term"
                    suffix="Yrs"
                    type="number"
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                />
            </div>

            <div role="group" aria-label="2026-27 federal Direct Loan rate presets" className="flex flex-wrap gap-2">
                {[['Undergrad 6.52%', 6.52], ['Graduate 8.07%', 8.07], ['PLUS 9.07%', 9.07]].map(([label, v]) => (
                    <button key={label} type="button" aria-pressed={interestRate === v} onClick={() => setInterestRate(v as number)} className={`rounded-full border px-3 py-1.5 text-xs font-bold ${interestRate === v ? 'border-sky-700 bg-sky-700 text-white' : 'border-slate-300 text-slate-700'}`}>{label}</button>
                ))}
            </div>
            <p className="text-xs text-slate-500">2026-27 fixed rates for new federal Direct Loans first disbursed July 1, 2026 to June 30, 2027.</p>
            <div className="pt-6 border-t border-gray-200 space-y-4">
                <div className="flex justify-between items-center mb-2">
                    <LabeledInput
                        label="Extra Monthly Payment"
                        prefix="$"
                        type="number"
                        value={extraPayment}
                        onChange={(e) => setExtraPayment(Number(e.target.value))}
                        className="w-full sm:w-1/2"
                    />
                </div>
                <CustomSlider label="Extra monthly payment slider" min={0} max={1000} step={10} value={extraPayment} onChange={setExtraPayment} />
            </div>
            
            <div className="p-4 rounded-xl bg-navy-900/5 border border-navy-900/10">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Standard Min Payment</p>
                <p className="text-xl font-bold text-navy-900">${Math.round(calculation.baseMonthlyPayment).toLocaleString('en-US')}/mo</p>
            </div>
        </div>
    );

    const ResultsSection = (
        <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="glass-panel p-6 border-l-4 border-l-[#0da6f2]">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Time Saved</p>
                    <p className="text-4xl font-black text-navy-900 tabular-nums">
                        {Math.floor(calculation.monthsSaved / 12)} yrs {Math.round(calculation.monthsSaved % 12)} mos
                    </p>
                    <p className="text-xs text-gray-400 mt-2 uppercase">Payoff drops from {calculation.standardYears.toFixed(1)}y to {calculation.accelYears.toFixed(1)}y</p>
                </div>
                <div className="glass-panel p-6 border-l-4 border-l-[#00C853]">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Interest Saved</p>
                    <p className="text-4xl font-black text-navy-900 tabular-nums">
                        ${Math.round(calculation.interestSaved).toLocaleString('en-US')}
                    </p>
                    <p className="text-xs text-gray-400 mt-2 uppercase">Total interest drops to ${Math.round(calculation.accelInterest).toLocaleString('en-US')}</p>
                </div>
            </div>

            <div className="glass-card p-6 h-[400px]">
                <h3 className="text-sm font-bold uppercase tracking-widest mb-4 text-gray-500">Payoff Timeline Comparison</h3>
                <StudentLoanChart chartData={calculation.chartData} />
            </div>
        </div>
    );

    return (<>
        <CalculatorLayout
            title="Student Loan Calculator: 2026-27 Rates, RAP & IBR"
            description="Find out exactly how much time and money you can save by adding a little extra to your monthly student loan payments."
            inputs={InputSection}
            results={ResultsSection}
        />
        <RepaymentPlanCompare balance={Math.max(0, balance)} rate={Math.max(0, interestRate)} />
    </>);
}
