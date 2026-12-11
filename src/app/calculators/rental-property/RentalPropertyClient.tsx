'use client';

import React, { useState, useMemo } from 'react';

export default function RentalPropertyClient() {
    const [purchasePrice, setPurchasePrice] = useState<number>(300000);
    const [downPaymentPercent, setDownPaymentPercent] = useState<number>(25);
    const [interestRate, setInterestRate] = useState<number>(6.5);
    const [loanTerm, setLoanTerm] = useState<number>(30);

    const [monthlyRent, setMonthlyRent] = useState<number>(2600);
    const [vacancyRate, setVacancyRate] = useState<number>(5);
    const [propertyManagement, setPropertyManagement] = useState<number>(8);
    const [maintenance, setMaintenance] = useState<number>(5);
    const [capEx, setCapEx] = useState<number>(5);

    const [annualTaxes, setAnnualTaxes] = useState<number>(3600);
    const [annualInsurance, setAnnualInsurance] = useState<number>(1200);
    const [monthlyHoa, setMonthlyHoa] = useState<number>(0);

    const [closingCosts, setClosingCosts] = useState<number>(6000);
    const [repairCosts, setRepairCosts] = useState<number>(10000); // Initial rehab

    const { mortgagePayment, netOperatingIncome, monthlyCashFlow, capRate, cashOnCashReturn, dscr } = useMemo(() => {
        const downPayment = purchasePrice * (downPaymentPercent / 100);
        const loanAmount = purchasePrice - downPayment;

        // Mortgage Math
        const monthlyRate = (interestRate / 100) / 12;
        const numPayments = loanTerm * 12;
        let monthlyPI = 0;
        if (monthlyRate > 0) {
            monthlyPI = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
        } else {
            monthlyPI = loanAmount / numPayments;
        }

        // Monthly Income
        const grossMonthlyIncome = monthlyRent;
        const vacancyLoss = grossMonthlyIncome * (vacancyRate / 100);
        const effectiveGrossIncome = grossMonthlyIncome - vacancyLoss;

        // Monthly Operating Expenses
        const monthlyTaxes = annualTaxes / 12;
        const monthlyIns = annualInsurance / 12;
        const monthlyMgmt = effectiveGrossIncome * (propertyManagement / 100);
        const monthlyMaint = effectiveGrossIncome * (maintenance / 100);
        const monthlyCapEx = effectiveGrossIncome * (capEx / 100);

        const totalOperatingExpenses = monthlyTaxes + monthlyIns + monthlyHoa + monthlyMgmt + monthlyMaint + monthlyCapEx;

        // Net Operating Income (NOI) - Monthly and Annual
        const monthlyNOI = effectiveGrossIncome - totalOperatingExpenses;
        const annualNOI = monthlyNOI * 12;

        // Cash Flow
        const cashFlow = monthlyNOI - monthlyPI;

        // Total Initial Investment
        const totalInvestment = downPayment + closingCosts + repairCosts;

        // Returns
        const currentCapRate = purchasePrice > 0 ? (annualNOI / purchasePrice) * 100 : 0;
        const cocReturn = totalInvestment > 0 ? ((cashFlow * 12) / totalInvestment) * 100 : 0;

        return { mortgagePayment: monthlyPI, netOperatingIncome: monthlyNOI, monthlyCashFlow: cashFlow, capRate: currentCapRate, cashOnCashReturn: cocReturn, dscr: monthlyPI > 0 ? monthlyNOI / monthlyPI : null };
    }, [purchasePrice, downPaymentPercent, interestRate, loanTerm, monthlyRent, vacancyRate, propertyManagement, maintenance, capEx, annualTaxes, annualInsurance, monthlyHoa, closingCosts, repairCosts]);

    const expenseData = [
        { name: 'Mortgage (P&I)', value: mortgagePayment },
        { name: 'Taxes', value: annualTaxes / 12 },
        { name: 'Insurance', value: annualInsurance / 12 },
        { name: 'Management', value: (monthlyRent * (1 - vacancyRate/100)) * (propertyManagement/100) },
        { name: 'Maint/CapEx', value: (monthlyRent * (1 - vacancyRate/100)) * ((maintenance + capEx)/100) },
        { name: 'HOA/Other', value: monthlyHoa },
        { name: 'Vacancy Loss', value: monthlyRent * (vacancyRate/100) }
    ];

    const COLORS = ['#3b82f6', '#ef4444', '#f59e0b', '#10b981', '#8b5cf6', '#64748b', '#ec4899'];
    const chartTotal = expenseData.reduce((sum, entry) => sum + Math.max(0, entry.value), 0);
    let chartOffset = 0;
    const chartStops = chartTotal > 0 ? expenseData.flatMap((entry, index) => {
        if (!(entry.value > 0)) return [];
        const start = chartOffset;
        chartOffset += entry.value / chartTotal * 100;
        return `${COLORS[index]} ${start}% ${chartOffset}%`;
    }).join(', ') : '';

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
            <div className="p-6 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
                <h2 className="text-2xl font-bold mb-2">Rental Property ROI Analyzer</h2>
                <p className="text-blue-100">Calculate cash flow, cap rate, and cash-on-cash return for your real estate investment.</p>
            </div>

            <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Property & Loan</h3>
                        <div><label htmlFor="rental-loan-term" className="block text-sm font-medium">Loan term (years)</label><select id="rental-loan-term" value={loanTerm} onChange={e => setLoanTerm(Number(e.target.value))} className="w-full border rounded-md p-2">{[15,20,25,30].map(years => <option key={years} value={years}>{years} years</option>)}</select></div><div><label htmlFor="rental-closing" className="block text-sm font-medium">Purchase closing costs ($)</label><input id="rental-closing" type="number" min={0} value={closingCosts} onChange={e => setClosingCosts(Math.max(0,+e.target.value))} className="w-full border rounded-md p-2" /><p className="text-xs">Upfront cash includes down payment, closing costs and initial repairs. Coverage after replacement reserve: {dscr === null ? "No debt" : dscr.toFixed(2) + "x"}. This is not a lender rent/PITIA qualification ratio. Replacement reserves are included in this conservative operating estimate.</p></div>
                        <div>
                            <label htmlFor="rentalproperty-purchase-price" className="block text-sm font-medium text-gray-700 mb-1">Purchase Price ($)</label>
                            <input id="rentalproperty-purchase-price" type="number" value={purchasePrice} onChange={(e) => setPurchasePrice(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="rentalproperty-down-payment" className="block text-sm font-medium text-gray-700 mb-1">Down Payment (%)</label>
                                <input id="rentalproperty-down-payment" type="number" value={downPaymentPercent} onChange={(e) => setDownPaymentPercent(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                            <div>
                                <label htmlFor="rentalproperty-interest-rate" className="block text-sm font-medium text-gray-700 mb-1">Interest Rate (%)</label>
                                <input id="rentalproperty-interest-rate" type="number" step="0.1" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="rentalproperty-initial-repairs-rehab" className="block text-sm font-medium text-gray-700 mb-1">Initial Repairs/Rehab ($)</label>
                            <input id="rentalproperty-initial-repairs-rehab" type="number" value={repairCosts} onChange={(e) => setRepairCosts(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Income & Expenses</h3>
                        <div>
                            <label htmlFor="rentalproperty-monthly-gross-rent" className="block text-sm font-medium text-gray-700 mb-1">Monthly Gross Rent ($)</label>
                            <input id="rentalproperty-monthly-gross-rent" type="number" value={monthlyRent} onChange={(e) => setMonthlyRent(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="rentalproperty-annual-taxes" className="block text-sm font-medium text-gray-700 mb-1">Annual Taxes ($)</label>
                                <input id="rentalproperty-annual-taxes" type="number" value={annualTaxes} onChange={(e) => setAnnualTaxes(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                            <div>
                                <label htmlFor="rentalproperty-annual-ins" className="block text-sm font-medium text-gray-700 mb-1">Annual Ins ($)</label>
                                <input id="rentalproperty-annual-ins" type="number" value={annualInsurance} onChange={(e) => setAnnualInsurance(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="rentalproperty-monthly-hoa" className="block text-sm font-medium text-gray-700 mb-1">Monthly HOA or association dues ($)</label>
                            <input id="rentalproperty-monthly-hoa" type="number" min={0} step="0.01" value={monthlyHoa} onChange={(e) => setMonthlyHoa(Math.max(0, Number(e.target.value) || 0))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="rentalproperty-property-mgmt" className="block text-sm font-medium text-gray-700 mb-1">Property Mgmt (%)</label>
                                <input id="rentalproperty-property-mgmt" type="number" value={propertyManagement} onChange={(e) => setPropertyManagement(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                            <div>
                                <label htmlFor="rentalproperty-vacancy-rate" className="block text-sm font-medium text-gray-700 mb-1">Vacancy Rate (%)</label>
                                <input id="rentalproperty-vacancy-rate" type="number" value={vacancyRate} onChange={(e) => setVacancyRate(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="rentalproperty-maintenance" className="block text-sm font-medium text-gray-700 mb-1">Maintenance (%)</label>
                                <input id="rentalproperty-maintenance" type="number" value={maintenance} onChange={(e) => setMaintenance(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                            <div>
                                <label htmlFor="rentalproperty-capex" className="block text-sm font-medium text-gray-700 mb-1">CapEx (%)</label>
                                <input id="rentalproperty-capex" type="number" value={capEx} onChange={(e) => setCapEx(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className={`p-4 rounded-lg shadow-sm ${monthlyCashFlow >= 0 ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                            <p className="text-sm font-medium text-gray-600 mb-1">Monthly Cash Flow</p>
                            <p className={`text-2xl font-bold ${monthlyCashFlow >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                                ${monthlyCashFlow.toFixed(2)}
                            </p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
                            <p className="text-sm font-medium text-gray-600 mb-1">Cash on Cash Return</p>
                            <p className="text-2xl font-bold text-blue-700">{cashOnCashReturn.toFixed(2)}%</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
                            <p className="text-sm font-medium text-gray-600 mb-1">Cap Rate After Reserve</p>
                            <p className="text-2xl font-bold text-gray-900">{capRate.toFixed(2)}%</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
                            <p className="text-sm font-medium text-gray-600 mb-1">Monthly Operating Income After Reserve</p>
                            <p className="text-2xl font-bold text-gray-900">${netOperatingIncome.toFixed(2)}</p>
                        </div>
                        {(() => { const pitia = mortgagePayment + annualTaxes / 12 + annualInsurance / 12 + monthlyHoa; const lender = pitia > 0 && mortgagePayment > 0 ? monthlyRent / pitia : null; return (
                        <div className={`p-4 rounded-lg border shadow-sm ${lender === null ? 'bg-gray-50 border-gray-200' : lender >= 1.25 ? 'bg-green-50 border-green-200' : 'bg-amber-50 border-amber-200'}`}>
                            <p className="text-sm font-medium text-gray-600 mb-1">DSCR loan ratio (rent ÷ PITIA)</p>
                            <p className="text-2xl font-bold text-gray-900">{lender === null ? 'No debt' : `${lender.toFixed(2)}x`}</p>
                            {lender !== null && <p className="text-xs mt-1">{lender >= 1.25 ? 'Meets a common 1.25x DSCR-lender minimum' : lender >= 1 ? 'Rent covers PITIA, but below a common 1.25x minimum' : 'Rent does not cover PITIA; many DSCR lenders decline or price higher'}</p>}
                        </div>); })()}
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
                            <p className="text-sm font-medium text-gray-600 mb-1">Quick screens</p>
                            <p className="text-sm"><strong>1% rule:</strong> rent is {purchasePrice > 0 ? (monthlyRent / purchasePrice * 100).toFixed(2) : '0'}% of price {purchasePrice > 0 && monthlyRent / purchasePrice >= 0.01 ? '(passes)' : '(below 1%)'}</p>
                            <p className="text-sm"><strong>50% rule:</strong> cash flow if expenses take half the rent: {monthlyRent * 0.5 - mortgagePayment < 0 ? '−' : ''}${Math.abs(monthlyRent * 0.5 - mortgagePayment).toFixed(0)}/mo</p>
                            <p className="text-xs text-gray-500 mt-1">Rough screens only; the detailed figures above use your actual expenses.</p>
                        </div>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Monthly Income & Expenses Breakdown</h3>
                        <div aria-hidden="true" className="grid h-48 place-items-center">
                            <div className="grid h-40 w-40 place-items-center rounded-full" style={{ background: chartStops ? `conic-gradient(${chartStops})` : '#e2e8f0' }}>
                                <div className="h-28 w-28 rounded-full bg-gray-50" />
                            </div>
                        </div>
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mt-4 text-sm">
                            {expenseData.map((entry, index) => (
                                <div key={entry.name} className="flex flex-wrap items-baseline justify-between gap-x-2">
                                    <dt className="text-gray-700"><span aria-hidden="true" className="inline-block w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[index] }} />{entry.name}</dt>
                                    <dd className="font-semibold tabular-nums">${entry.value.toFixed(2)}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </div>
        </div>
    );
}
