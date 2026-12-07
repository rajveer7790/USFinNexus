'use client';

import { useState } from 'react';
import { projectDrip } from './drip-projection';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from 'recharts';

export default function DripClient() {
    const [initialInvestment, setInitialInvestment] = useState<number>(10000);
    const [annualContribution, setAnnualContribution] = useState<number>(6000);
    const [dividendYield, setDividendYield] = useState<number>(3.5);
    const [annualDividendGrowth, setAnnualDividendGrowth] = useState<number>(6.0); // How much the dividend payout grows each year
    const [annualStockAppreciation, setAnnualStockAppreciation] = useState<number>(5.0); // Stock price growth
    const [years, setYears] = useState<number>(20);
    const [dripEnabled, setDripEnabled] = useState<boolean>(true); // Dividend Reinvestment Plan
    const [taxRate, setTaxRate] = useState<number>(15); // Tax on dividends
    const [inTaxAdvantagedAccount, setInTaxAdvantagedAccount] = useState<boolean>(true); // If true, taxRate is ignored

    const projection = projectDrip({
        initialInvestment, annualContribution, dividendYield, annualDividendGrowth,
        annualStockAppreciation, years, dripEnabled, taxRate, inTaxAdvantagedAccount,
    });

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
            <div className="p-6 bg-gradient-to-r from-purple-600 to-indigo-700 text-white">
                <h2 className="text-2xl font-bold mb-2">Dividend Reinvestment (DRIP) Forecaster</h2>
                <p className="text-purple-100">Visualize the snowball effect of compounding dividends over time.</p>
            </div>
            
            <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Investment Details</h3>
                        <div>
                            <label htmlFor="drip-initial-investment" className="block text-sm font-medium text-gray-700 mb-1">Initial Investment ($)</label>
                            <input id="drip-initial-investment" type="number" min={0} max={1e12} value={initialInvestment} onChange={(e) => setInitialInvestment(Math.max(0, Math.min(1e12, Number(e.target.value))))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500" />
                        </div>
                        <div>
                            <label htmlFor="drip-annual-contribution" className="block text-sm font-medium text-gray-700 mb-1">Annual Contribution at Start of Year ($)</label>
                            <input id="drip-annual-contribution" type="number" min={0} max={1e12} value={annualContribution} onChange={(e) => setAnnualContribution(Math.max(0, Math.min(1e12, Number(e.target.value))))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500" />
                        </div>
                        <div>
                            <label htmlFor="drip-years-to-grow" className="block text-sm font-medium text-gray-700 mb-1">Years to Grow</label>
                            <input id="drip-years-to-grow" type="number" value={years} min={1} max={70} onChange={(e) => setYears(Math.max(1, Math.min(70, Math.trunc(Number(e.target.value)))))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500" />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Dividend & Stock Assumptions</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="drip-initial-div-yield" className="block text-sm font-medium text-gray-700 mb-1">Initial Div. Yield (%)</label>
                                <input id="drip-initial-div-yield" type="number" step="0.1" value={dividendYield} onChange={(e) => setDividendYield(Math.max(0, Math.min(100, Number(e.target.value))))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500" />
                            </div>
                            <div>
                                <label htmlFor="drip-annual-div-growth" className="block text-sm font-medium text-gray-700 mb-1">Annual Div. Growth (%)</label>
                                <input id="drip-annual-div-growth" type="number" step="0.1" value={annualDividendGrowth} onChange={(e) => setAnnualDividendGrowth(Math.max(-100, Math.min(100, Number(e.target.value))))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500" />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="drip-annual-stock-appreciation" className="block text-sm font-medium text-gray-700 mb-1">Annual Stock Appreciation (%)</label>
                            <input id="drip-annual-stock-appreciation" type="number" step="0.1" value={annualStockAppreciation} onChange={(e) => setAnnualStockAppreciation(Math.max(-99, Math.min(100, Number(e.target.value))))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500" />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Settings</h3>
                        <div className="flex items-center">
                            <input 
                                type="checkbox" 
                                id="dripEnabled" 
                                checked={dripEnabled} 
                                onChange={(e) => setDripEnabled(e.target.checked)} 
                                className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                            />
                            <label htmlFor="dripEnabled" className="ml-2 block text-sm text-gray-900">
                                Reinvest Dividends (DRIP)
                            </label>
                        </div>
                        <div className="flex items-center">
                            <input 
                                type="checkbox" 
                                id="taxAdvantaged" 
                                checked={inTaxAdvantagedAccount} 
                                onChange={(e) => setInTaxAdvantagedAccount(e.target.checked)} 
                                className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                            />
                            <label htmlFor="taxAdvantaged" className="ml-2 block text-sm text-gray-900">
                                Tax-Advantaged Account (IRA/401k)
                            </label>
                        </div>
                        {!inTaxAdvantagedAccount && (
                            <div>
                                <label htmlFor="drip-dividend-tax-rate" className="block text-sm font-medium text-gray-700 mb-1">Dividend Tax Rate (%)</label>
                                <input id="drip-dividend-tax-rate" type="number" min={0} max={100} step="0.1" value={taxRate} onChange={(e) => setTaxRate(Math.max(0, Math.min(100, Number(e.target.value))))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500" />
                                <p className="text-xs text-gray-500 mt-1">Enter your assumed dividend tax rate; 15% is an example, not a quote.</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-6">
                    {projection.available ? <>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="p-4 bg-purple-50 rounded-lg border border-purple-200 shadow-sm col-span-2 md:col-span-1">
                            <p className="text-sm font-medium text-gray-600 mb-1">Final Portfolio Value</p>
                            <p className="text-2xl font-bold text-purple-700">
                                ${projection.finalBalance.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                            </p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 shadow-sm col-span-2 md:col-span-1">
                            <p className="text-sm font-medium text-gray-600 mb-1">Final-Year Gross Dividends</p>
                            <p className="text-2xl font-bold text-indigo-600">
                                ${projection.finalGrossDividend.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                            </p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 shadow-sm col-span-2 md:col-span-1">
                            <p className="text-sm font-medium text-gray-600 mb-1">Total Contributions</p>
                            <p className="text-2xl font-bold text-gray-900">
                                ${projection.totalContributions.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                            </p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 shadow-sm col-span-2 md:col-span-1">
                            <p className="text-sm font-medium text-gray-600 mb-1">Cumulative Gross Dividends</p>
                            <p className="text-2xl font-bold text-gray-900">
                                ${projection.grossDividends.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                            </p>
                        </div>
                    </div>

                    {!dripEnabled && (
                        <p className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm text-gray-800">
                            <strong>Cumulative net cash dividends:</strong> ${projection.netCashReceived.toLocaleString('en-US', { maximumFractionDigits: 0 })}. Held aside, not included in portfolio value. No interest is modeled on this cash.
                        </p>
                    )}
                    <p className="text-sm text-gray-600">Annual contributions and dividend reinvestment occur before that year’s price change. This model applies only the assumed dividend tax, not taxes on sales or retirement withdrawals.</p>

                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 h-96">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Portfolio Value Over Time</h3>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={projection.chartData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="year" name="Year" tickFormatter={(v) => `Yr ${v}`} />
                                <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
                                <RechartsTooltip 
                                    formatter={(value: number) => `$${value.toLocaleString('en-US', { maximumFractionDigits: 0 })}`}
                                    labelFormatter={(label) => `Year: ${label}`}
                                />
                                <Legend />
                                <Line type="monotone" dataKey="Balance" stroke="#7e22ce" strokeWidth={3} dot={false} />
                                <Line type="monotone" dataKey="TotalContributions" stroke="#64748b" strokeWidth={2} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    </> : (
                        <p role="status" className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-amber-900">
                            This projection is too large to calculate reliably. Try a shorter time horizon or less extreme dividend and price assumptions.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
