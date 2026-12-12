'use client';

import React, { useMemo, useState } from 'react';
import CalculatorLayout from '@/components/ui/CalculatorLayout';
import LabeledInput from '@/components/ui/LabeledInput';
import SegmentedControl from '@/components/ui/SegmentedControl';

type FilingStatus = 'single' | 'married' | 'hoh';

// Official tax year 2026 federal income-tax thresholds from IRS Rev. Proc. 2025-32.
// Limits below are the upper bound of each bracket; the final bracket is unbounded.
const BRACKETS_2026: Record<FilingStatus, { rate: number; limit: number }[]> = {
    single: [
        { rate: 0.10, limit: 12_400 },
        { rate: 0.12, limit: 50_400 },
        { rate: 0.22, limit: 105_700 },
        { rate: 0.24, limit: 201_775 },
        { rate: 0.32, limit: 256_225 },
        { rate: 0.35, limit: 640_600 },
        { rate: 0.37, limit: Infinity },
    ],
    married: [
        { rate: 0.10, limit: 24_800 },
        { rate: 0.12, limit: 100_800 },
        { rate: 0.22, limit: 211_400 },
        { rate: 0.24, limit: 403_550 },
        { rate: 0.32, limit: 512_450 },
        { rate: 0.35, limit: 768_700 },
        { rate: 0.37, limit: Infinity },
    ],
    hoh: [
        { rate: 0.10, limit: 17_700 },
        { rate: 0.12, limit: 67_450 },
        { rate: 0.22, limit: 105_700 },
        { rate: 0.24, limit: 201_750 },
        { rate: 0.32, limit: 256_200 },
        { rate: 0.35, limit: 640_600 },
        { rate: 0.37, limit: Infinity },
    ],
};

// Official 2026 standard deductions from IRS Rev. Proc. 2025-32.
const DEDUCTIONS_2026: Record<FilingStatus, number> = {
    single: 16_100,
    married: 32_200,
    hoh: 24_150,
};

// Official 2026 Social Security taxable wage base from SSA.
const SOCIAL_SECURITY_WAGE_BASE_2026 = 184_500;

// IRS Rev. Proc. 2026-35 §3.01 and §3.14; SSA 2027 COLA fact sheet.
const RATES = [0.10, 0.12, 0.22, 0.24, 0.32, 0.35, 0.37];
const LIMITS_2027: Record<FilingStatus, number[]> = {
    single: [12_800, 52_025, 109_125, 208_325, 264_550, 661_375, Infinity],
    married: [25_600, 104_050, 218_250, 416_650, 529_100, 793_650, Infinity],
    hoh: [18_250, 69_650, 109_100, 208_300, 264_550, 661_350, Infinity],
};
const DEDUCTIONS_2027: Record<FilingStatus, number> = { single: 16_600, married: 33_200, hoh: 24_925 };
const SOCIAL_SECURITY_WAGE_BASE_2027 = 192_300;

export default function IncomeTaxClient() {
    const [year, setYear] = useState<2026 | 2027>(2026);
    const [income, setIncome] = useState(100000);
    const [status, setStatus] = useState<FilingStatus>('single');
    const [useItemized, setUseItemized] = useState('standard');
    const [itemizedAmount, setItemizedAmount] = useState(15000);
    const [traditional401k, setTraditional401k] = useState(0);
    const [payrollHsa, setPayrollHsa] = useState(0);

    const standardDeduction = (year === 2027 ? DEDUCTIONS_2027 : DEDUCTIONS_2026)[status];
    const taxCalculation = useMemo(() => {
        const grossIncome = Math.max(0, income);
        const deduction = useItemized === 'itemized'
            ? Math.max(0, itemizedAmount)
            : standardDeduction;
        // Payroll HSA contributions (cafeteria plan) skip income tax and FICA; traditional 401(k) deferrals skip income tax only.
        const hsa = Math.min(grossIncome, Math.max(0, payrollHsa || 0));
        const deferred = Math.min(grossIncome - hsa, Math.max(0, traditional401k || 0));
        const ficaWages = grossIncome - hsa;
        const taxableIncome = Math.max(0, grossIncome - hsa - deferred - deduction);

        let totalTax = 0;
        let prevLimit = 0;
        let marginalRate = 0;

        const brackets = year === 2027 ? LIMITS_2027[status].map((limit, i) => ({ limit, rate: RATES[i] })) : BRACKETS_2026[status];
        for (const bracket of brackets) {
            if (taxableIncome <= prevLimit) break;
            const amountInBracket = Math.min(taxableIncome, bracket.limit) - prevLimit;
            if (amountInBracket > 0) {
                totalTax += amountInBracket * bracket.rate;
                marginalRate = bracket.rate;
            }
            prevLimit = bracket.limit;
        }

        const effectiveRate = grossIncome > 0 ? (totalTax / grossIncome) * 100 : 0;

        // Employee-side FICA estimate. This calculator does not model self-employment tax,
        // credits, AMT, NIIT, other pre-tax payroll deductions, or state/local taxes.
        const ssTax = Math.min(ficaWages, year === 2027 ? SOCIAL_SECURITY_WAGE_BASE_2027 : SOCIAL_SECURITY_WAGE_BASE_2026) * 0.062;
        const medicareTax = ficaWages * 0.0145;
        const additionalMedicareThreshold = status === 'married' ? 250_000 : 200_000;
        const additionalMedicare = Math.max(0, ficaWages - additionalMedicareThreshold) * 0.009;
        const totalFica = ssTax + medicareTax + additionalMedicare;
        const takeHomePay = Math.max(0, grossIncome - hsa - deferred - totalTax - totalFica);

        return { taxableIncome, preTax: hsa + deferred, totalTax, marginalRate: marginalRate * 100, effectiveRate, totalFica, takeHomePay };
    }, [income, status, useItemized, itemizedAmount, standardDeduction, year, traditional401k, payrollHsa]);

    const InputSection = (
        <div className="glass-card p-4 sm:p-6 space-y-5">
            <label className="block text-sm font-semibold">Tax year
                <select className="input-field mt-1" value={year} onChange={event => setYear(event.target.value === '2027' ? 2027 : 2026)}>
                    <option value={2026}>2026 (generally filed in 2027)</option>
                    <option value={2027}>2027 (generally filed in 2028)</option>
                </select>
            </label>
            <div className="space-y-4">
                <LabeledInput label="Gross earned income" prefix="$" type="number" value={income} onChange={(e) => setIncome(Number(e.target.value))} className="text-xl" />
            </div>

            <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 block">Filing status</span>
                <SegmentedControl
                    options={[
                        { label: 'Single', value: 'single' },
                        { label: 'Married Joint', value: 'married' },
                        { label: 'Head of Household', value: 'hoh' },
                    ]}
                    selectedValue={status}
                    onChange={(val) => setStatus(val as FilingStatus)}
                />
            </div>

            <div className="pt-6 border-t border-gray-200 space-y-6">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 block">Deduction type</span>
                <SegmentedControl
                    options={[
                        { label: `Standard ($${standardDeduction.toLocaleString('en-US')})`, value: 'standard' },
                        { label: 'Itemized', value: 'itemized' },
                    ]}
                    selectedValue={useItemized}
                    onChange={(val) => setUseItemized(val as string)}
                />
                {useItemized === 'itemized' && (
                    <div className="animate-fade-in">
                        <LabeledInput label="Itemized amount" prefix="$" type="number" value={itemizedAmount} onChange={(e) => setItemizedAmount(Number(e.target.value))} />
                    </div>
                )}
            </div>

            <details className="pt-6 border-t border-gray-200">
                <summary className="cursor-pointer text-sm font-semibold">Pre-tax contributions (401(k), HSA)</summary>
                <div className="mt-4 space-y-4">
                    <LabeledInput label="Traditional 401(k) / 403(b) for the year" prefix="$" type="number" min={0} value={traditional401k} onChange={(e) => setTraditional401k(Number(e.target.value))} />
                    <LabeledInput label="HSA through payroll for the year" prefix="$" type="number" min={0} value={payrollHsa} onChange={(e) => setPayrollHsa(Number(e.target.value))} />
                    <p className="text-xs text-gray-500">Traditional 401(k) deferrals lower income tax but not FICA. HSA contributions made through payroll lower both. Roth contributions do not lower either, so leave them out. Check the year&apos;s IRS contribution limits.</p>
                </div>
            </details>
        </div>
    );

    const ResultsSection = (
        <div className="space-y-6">
            <div className="glass-panel p-4 sm:p-6 border-l-4 border-l-[#00C853] relative overflow-hidden">
                <p className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">Estimated after federal income tax & employee FICA{taxCalculation.preTax > 0 ? ' and pre-tax savings' : ''}</p>
                <p className="text-3xl sm:text-4xl md:text-5xl font-black text-navy-900 tabular-nums tracking-tighter">
                    ${taxCalculation.takeHomePay.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </p>
                {taxCalculation.preTax > 0 && <p className="mt-2 text-sm text-gray-600">Taxable income ${taxCalculation.taxableIncome.toLocaleString('en-US', { maximumFractionDigits: 0 })} after ${taxCalculation.preTax.toLocaleString('en-US', { maximumFractionDigits: 0 })} of pre-tax contributions and the deduction.</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-5">
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Federal income tax</p>
                    <p className="text-2xl font-black text-[#dc2626] tabular-nums">${taxCalculation.totalTax.toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
                </div>
                <div className="glass-card p-5">
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Employee FICA</p>
                    <p className="text-2xl font-black text-[#dc2626] tabular-nums">${taxCalculation.totalFica.toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-5">
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Effective federal rate</p>
                    <p className="text-xl font-bold text-navy-900 tabular-nums">{taxCalculation.effectiveRate.toFixed(1)}%</p>
                </div>
                <div className="glass-card p-5">
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Marginal federal rate</p>
                    <p className="text-xl font-bold text-navy-900 tabular-nums">{taxCalculation.marginalRate.toFixed(1)}%</p>
                </div>
            </div>

            <div className="p-4 rounded-xl border border-blue-200 bg-blue-50 text-blue-900 text-xs font-medium space-y-1">
                <p><strong>Tax year {year}:</strong> Standard deduction for the selected filing status is ${standardDeduction.toLocaleString('en-US')}. Employee Social Security uses a {year} wage base of ${(year === 2027 ? SOCIAL_SECURITY_WAGE_BASE_2027 : SOCIAL_SECURITY_WAGE_BASE_2026).toLocaleString('en-US')}.</p>
                <p>This is an educational estimate, not a tax return. It excludes credits, AMT, investment taxes, payroll adjustments other than 401(k) and HSA, state/local tax and self-employment tax.</p>
            </div>
        </div>
    );

    return (
        <CalculatorLayout
            title="Federal Income Tax Calculator: 2026 and 2027"
            description="Choose the tax year to estimate federal income tax using IRS brackets and standard deductions, plus employee-side FICA."
            inputs={InputSection}
            results={ResultsSection}
        />
    );
}
