'use client';

import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

import { calculateExpirationPayoff } from "./expiration-payoff";
type OptionsTooltipProps = { active?: boolean; payload?: Array<{ value?: number | string }>; label?: number | string };

export default function OptionsProfitClient() {
    const [strategy, setStrategy] = useState<string>('long_call');
    const [stockPrice, setStockPrice] = useState<number>(150);
    const [strikePrice, setStrikePrice] = useState<number>(155);
    const [premium, setPremium] = useState<number>(3.50);
    const [contracts, setContracts] = useState<number>(1);

    const result = useMemo(() => calculateExpirationPayoff(strategy, stockPrice, strikePrice, premium, contracts),
        [strategy, stockPrice, strikePrice, premium, contracts]);

    const CustomTooltip = ({ active, payload, label }: OptionsTooltipProps) => {
        if (active && payload && payload.length) {
            const value = Number(payload[0].value ?? 0);
            const isProfit = value >= 0;
            return (
                <div className="bg-white p-3 border border-gray-200 shadow-md rounded">
                    <p className="font-semibold text-gray-800">Stock Price: ${label}</p>
                    <p className={isProfit ? "text-green-600 font-bold" : "text-red-600 font-bold"}>
                        {isProfit ? 'Profit' : 'Loss'}: ${value.toFixed(2)}
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
            <div className="p-6 bg-gradient-to-r from-blue-700 to-indigo-900 text-white">
                <h2 className="text-2xl font-bold mb-2">Options Profit/Loss Visualizer</h2>
                <p className="text-blue-100">Visualize potential returns and break-even points for basic options strategies.</p>
            </div>

            <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Strategy Setup</h3>
                        <div>
                            <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Strategy presets">
                                {([['Long call', 'long_call', 150, 155, 3.5], ['Long put', 'long_put', 150, 145, 3], ['Covered call', 'covered_call', 150, 160, 2.5], ['Cash-secured put', 'short_put', 150, 140, 2.25]] as [string, string, number, number, number][]).map(([label, st, spot, k, prem]) => (
                                    <button key={label} type="button" onClick={() => { setStrategy(st); setStockPrice(spot); setStrikePrice(k); setPremium(prem); }} className={`rounded-full border px-3 py-1 text-xs font-bold ${strategy === st ? 'border-blue-700 bg-blue-700 text-white' : 'border-gray-300 text-gray-700'}`}>{label}</button>
                                ))}
                            </div>
                            <label htmlFor="optionsprofit-strategy" className="block text-sm font-medium text-gray-700 mb-1">Strategy</label>
                            <select id="optionsprofit-strategy"
                                value={strategy}
                                onChange={(e) => setStrategy(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="long_call">Long Call (Buy Call)</option>
                                <option value="short_call">Short Call (Sell Call)</option>
                                <option value="long_put">Long Put (Buy Put)</option>
                                <option value="short_put">Short Put (Sell/Cash Secured Put)</option>
                                <option value="covered_call">Covered Call (Own 100 Shares + Sell Call)</option>
                            </select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="optionsprofit-current-stock" className="block text-sm font-medium text-gray-700 mb-1">Current Stock $</label>
                                <input id="optionsprofit-current-stock" type="number" min="0" step="0.01" value={stockPrice} onChange={(e) => setStockPrice(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                            <div>
                                <label htmlFor="optionsprofit-strike-price" className="block text-sm font-medium text-gray-700 mb-1">Strike Price $</label>
                                <input id="optionsprofit-strike-price" type="number" min="0" step="0.01" value={strikePrice} onChange={(e) => setStrikePrice(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="optionsprofit-premium-cost" className="block text-sm font-medium text-gray-700 mb-1">Premium per share ($)</label>
                                <input id="optionsprofit-premium-cost" type="number" min="0" step="0.01" value={premium} onChange={(e) => setPremium(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                            <div>
                                <label htmlFor="optionsprofit-contracts" className="block text-sm font-medium text-gray-700 mb-1">Contracts</label>
                                <input id="optionsprofit-contracts" type="number" min="1" value={contracts} onChange={(e) => setContracts(Number(e.target.value))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                        </div>
                        <div className="bg-blue-50 p-3 rounded border border-blue-100 text-sm text-blue-800">
                            <strong>Assumption:</strong> Standard 100-share contract, no commissions or fees. {result && `Total premium: $${result.totalPremium.toFixed(2)}.`}
                        </div>
                    </div>
                </div>

                {result ? <div className="lg:col-span-2 space-y-6">
                    <div className="grid grid-cols-3 gap-4">
                        <div className="p-4 bg-green-50 rounded-lg border border-green-200 shadow-sm">
                            <p className="text-sm font-medium text-gray-600 mb-1">Max Profit</p>
                            <p className="text-xl font-bold text-green-700">
                                {typeof result.maxProfit === 'number' ? `$${result.maxProfit.toLocaleString('en-US')}` : result.maxProfit}
                            </p>
                        </div>
                        <div className="p-4 bg-red-50 rounded-lg border border-red-200 shadow-sm">
                            <p className="text-sm font-medium text-gray-600 mb-1">Max Loss</p>
                            <p className="text-xl font-bold text-red-700">
                                {typeof result.maxLoss === 'number' ? `$${result.maxLoss.toLocaleString('en-US')}` : result.maxLoss}
                            </p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
                            <p className="text-sm font-medium text-gray-600 mb-1">Break-Even Point</p>
                            <p className="text-xl font-bold text-gray-900">{result.breakEven === null ? 'None at nonnegative prices' : `$${result.breakEven.toFixed(2)}`}</p>
                        </div>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 h-96 relative">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">P&L at Expiration</h3>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={result.chartData} margin={{ top: 5, right: 20, left: 20, bottom: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis
                                    dataKey="price"
                                    type="number"
                                    domain={['dataMin', 'dataMax']}
                                    name="Stock Price"
                                    label={{ value: 'Underlying Stock Price at Expiration', position: 'insideBottom', offset: -10 }}
                                />
                                <YAxis
                                    tickFormatter={(value) => `$${value}`}
                                    domain={['auto', 'auto']}
                                />
                                <RechartsTooltip content={<CustomTooltip />} />
                                <ReferenceLine y={0} stroke="#64748b" strokeWidth={2} />
                                <ReferenceLine x={currentStockPriceMarker(stockPrice)} stroke="#3b82f6" strokeDasharray="3 3" label={{ position: 'top', value: 'Current Price', fill: '#3b82f6', fontSize: 12 }} />
                                {result.breakEven !== null && <ReferenceLine x={result.breakEven} stroke="#10b981" strokeDasharray="3 3" label={{ position: 'top', value: 'Break-Even', fill: '#10b981', fontSize: 12 }} />}

                                <Line
                                    type="linear"
                                    dataKey="profit"
                                    stroke={result.chartData.length > 0 && result.chartData[result.chartData.length - 1].profit > result.chartData[0].profit ? "#10b981" : "#3b82f6"}
                                    strokeWidth={3}
                                    dot={false}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div> : <p className="lg:col-span-2 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm" role="status">Enter positive stock and strike prices, a nonnegative premium, and a whole number of contracts.</p>}
            </div>
        </div>
    );
}

function currentStockPriceMarker(price: number) {
    return price;
}
