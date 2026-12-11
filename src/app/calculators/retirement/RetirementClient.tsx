'use client';

import React, { useState, useMemo, useDeferredValue } from 'react';
import dynamic from 'next/dynamic';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import { formatCurrency } from '@/lib/formulas';

const RetirementChart = dynamic(() => import('./RetirementChart'), {
    ssr: false,
    loading: () => <div className="flex items-center justify-center h-full text-gray-500 text-sm text-center px-4">Balance chart draws from the inputs above; the results summary shows the same figures.</div>,
});
import LabeledInput from '@/components/ui/LabeledInput';
import CustomSlider from '@/components/ui/CustomSlider';

export default function RetirementClient() {
    const [currentAge, setCurrentAge] = useState(30);
    const [retireAge, setRetireAge] = useState(65);
    const [lifeExpectancy, _setLifeExpectancy] = useState(90);
    const [currentSavings, setCurrentSavings] = useState(50000);
    const [monthlyContribution, setMonthlyContribution] = useState(500);
    const [annualReturn, setAnnualReturn] = useState(7);
    const [inflationRate, setInflationRate] = useState(2.5);

    // Defer heavy multi-year compound interest simulation
    const dCurrentAge = useDeferredValue(currentAge);
    const dRetireAge = useDeferredValue(retireAge);
    const dLifeExp = useDeferredValue(lifeExpectancy);
    const dSavings = useDeferredValue(currentSavings);
    const dContrib = useDeferredValue(monthlyContribution);
    const dReturn = useDeferredValue(annualReturn);
    const dInflation = useDeferredValue(inflationRate);

    // Calculate growth
    const chartData = useMemo(() => {
        if (![dCurrentAge, dRetireAge, dSavings, dContrib, dReturn, dInflation].every(Number.isFinite)
            || !Number.isInteger(dCurrentAge) || !Number.isInteger(dRetireAge) || dCurrentAge < 18
            || dRetireAge <= dCurrentAge || dRetireAge >= dLifeExp || dSavings < 0
            || dContrib < 0 || dReturn <= -100 || dInflation <= -100) return [];
        let balance = dSavings;
        const realReturn = (1 + dReturn / 100) / (1 + dInflation / 100) - 1;
        const monthlyRate = Math.pow(1 + realReturn, 1 / 12) - 1;
        
        const data = [];
        for (let age = dCurrentAge; age <= dLifeExp; age++) {
            data.push({
                age,
                balance: Math.max(0, Math.round(balance))
            });

            if (age < dRetireAge) {
                // Accumulation phase
                for (let m = 0; m < 12; m++) {
                    balance = balance * (1 + monthlyRate) + dContrib;
                }
            } else {
                // Drawdown phase (assuming 4% rule of retirement balance)
                const yearlyWithdrawal = (data.find(d => d.age === dRetireAge)?.balance || 0) * 0.04;
                for (let m = 0; m < 12; m++) {
                    balance = balance * (1 + monthlyRate) - (yearlyWithdrawal / 12);
                }
            }
        }
        return data;
    }, [dCurrentAge, dRetireAge, dLifeExp, dSavings, dContrib, dReturn, dInflation]);

    const nestEggAtRetirement = chartData.find(d => d.age === dRetireAge)?.balance || 0;
    const finalBalance = chartData[chartData.length - 1]?.balance || 0;

    const InputSection = (
        <div className="glass-card p-4 sm:p-6 space-y-6">
            <LabeledInput
                label="Current Age"
                type="number"
                value={currentAge}
                onChange={(e) => setCurrentAge(Number(e.target.value))}
                min={18} max={75}
            />
            <CustomSlider label="Current age slider" min={18} max={75} value={currentAge} onChange={setCurrentAge} />

            <LabeledInput
                label="Retirement Age"
                type="number"
                value={retireAge}
                onChange={(e) => setRetireAge(Number(e.target.value))}
                min={currentAge + 1} max={85}
            />
            <CustomSlider label="Retirement age slider" min={currentAge + 1} max={85} value={retireAge} onChange={setRetireAge} />

            <div className="pt-4 border-t border-gray-200 space-y-6">
                <LabeledInput
                    label="Current Savings"
                    prefix="$"
                    type="number"
                    value={currentSavings}
                    onChange={(e) => setCurrentSavings(Number(e.target.value))}
                />
                <LabeledInput
                    label="Monthly Contribution"
                    prefix="$"
                    type="number"
                    value={monthlyContribution}
                    onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                />
            </div>
            <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">2027 401(k) limit presets (monthly)</p>
                <div role="group" aria-label="2027 401(k) contribution presets" className="flex flex-wrap gap-2">
                    {[['Under 50: $25,500/yr', 2125], ['Age 50+: $34,000/yr', 2833], ['Age 60-63: $37,250/yr', 3104]].map(([label, v]) => (
                        <button key={label as string} type="button" aria-pressed={monthlyContribution === v} onClick={() => setMonthlyContribution(v as number)} className={`rounded-full border px-3 py-1.5 text-xs font-bold ${monthlyContribution === v ? 'border-sky-700 bg-sky-700 text-white' : 'border-slate-300 text-slate-700'}`}>{label}</button>
                    ))}
                </div>
                <p className="mt-1 text-xs text-gray-500">Employee deferrals only; employer match is extra and counts toward a separate limit.</p>
            </div>

            <div className="pt-4 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <LabeledInput
                    label="Annual Return"
                    suffix="%"
                    type="number"
                    value={annualReturn}
                    onChange={(e) => setAnnualReturn(Number(e.target.value))}
                    step="0.1"
                />
                <LabeledInput
                    label="Inflation Rate"
                    suffix="%"
                    type="number"
                    value={inflationRate}
                    onChange={(e) => setInflationRate(Number(e.target.value))}
                    step="0.1"
                />
            </div>
        </div>
    );

    const ResultsSection = !chartData.length ? <p role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-4">Enter whole ages with retirement after your current age and before age 90, nonnegative savings and contributions, and return and inflation assumptions above −100%.</p> : (
        <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="glass-panel p-4 sm:p-6 border-l-4 border-l-[#0da6f2]">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Nest Egg at Age {retireAge}</p>
                    <p className="text-2xl sm:text-4xl font-black text-navy-900 tabular-nums">
                        {formatCurrency(nestEggAtRetirement)}
                    </p>
                    <p className="text-xs text-gray-400 mt-1 uppercase">Adjusted for {inflationRate}% inflation</p>
                </div>
                <div className="glass-panel p-4 sm:p-6 border-l-4 border-l-[#00C853]">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Balance at Age {lifeExpectancy}</p>
                    <p className="text-2xl sm:text-3xl font-black text-navy-900 tabular-nums">
                        {formatCurrency(finalBalance)}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">4% Safe Withdrawal Rate</p>
                </div>
            </div>

            <div className="glass-card p-4 sm:p-6 h-[280px] sm:h-[380px]">
                <h3 className="text-sm font-bold mb-3 sm:mb-4 text-navy-900 uppercase tracking-wide">Projected Portfolio Growth</h3>
                <RetirementChart chartData={chartData} />
            </div>
        </div>
    );

    return (
        <CalculatorLayout
            title="Retirement & 401(k) Calculator with 2027 IRS Limits"
            description="Visualize your path to financial freedom. Adjust your contributions, expected returns, and inflation to compare projected retirement balances under different assumptions."
            inputs={InputSection}
            results={ResultsSection}
        />
    );
}
