'use client';

import { useState } from 'react';
import { Percent, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

const benchmarkRatios = [28, 31, 36, 41, 43, 50];
function calculateRatio(payment: number, income: number) {
    const ratio = payment * 100 / income;
    // Clear floating-point noise at a benchmark without rounding real differences.
    return benchmarkRatios.find(limit => Math.abs(ratio - limit) <= limit * Number.EPSILON * 4) ?? ratio;
}
function formatDti(value: number) {
    const rounded = Number(value.toFixed(1));
    if (value !== rounded && benchmarkRatios.includes(rounded)) {
        const precise = Number(value.toFixed(4));
        if (precise === rounded) return value < rounded ? `Just below ${rounded}%` : `Just above ${rounded}%`;
        return `${value.toFixed(4)}%`;
    }
    return `${value.toFixed(1)}%`;
}

export default function DtiClient() {
    const [grossIncome, setGrossIncome] = useState(8000);
    const [housing,setHousing]=useState(2000);
    const [auto,setAuto]=useState(350);
    const [student,setStudent]=useState(250);
    const [cards,setCards]=useState(100);
    const [monthlyDebt, setMonthlyDebt] = useState(500);
    const totalDebt = housing + auto + student + cards + monthlyDebt;
    const rawDti = calculateRatio(totalDebt, grossIncome);
    const validIncome = Number.isFinite(grossIncome) && grossIncome > 0 && Number.isFinite(rawDti);
    const frontEnd = validIncome ? calculateRatio(housing, grossIncome) : null;
    const dti = validIncome ? rawDti : 0;
    const roomAt36 = grossIncome * 0.36 - totalDebt;
    const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2, minimumFractionDigits: 2 });

    const getStatus = () => {
        if (dti <= 28) return { label: 'Low DTI', color: 'text-emerald-500', border: 'border-emerald-500/30', bg: 'bg-emerald-500/5', icon: CheckCircle, advice: 'Your current recurring debt is low relative to gross monthly income. Actual mortgage qualification still depends on the loan program, housing payment, credit, assets and lender underwriting.' };
        if (dti <= 36) return { label: 'Moderate DTI', color: 'text-[#0da6f2]', border: 'border-[#0da6f2]/30', bg: 'bg-[#0da6f2]/5', icon: TrendingUp, advice: 'This range is commonly used as a planning benchmark, but it is not a universal mortgage approval threshold.' };
        if (dti <= 43) return { label: 'Higher DTI', color: 'text-amber-500', border: 'border-amber-500/30', bg: 'bg-amber-500/5', icon: AlertCircle, advice: 'A higher DTI can reduce borrowing flexibility. The current CFPB General Qualified Mortgage definition does not impose a universal 43% DTI maximum.' };
        return { label: 'High DTI', color: 'text-rose-500', border: 'border-rose-500/30', bg: 'bg-rose-500/5', icon: AlertCircle, advice: 'A high DTI may make qualification more difficult, but approval limits vary by loan program, lender, credit profile and other underwriting factors.' };
    };

    const status = getStatus();
    const StatusIcon = status.icon;
    const dtiPercent = Math.min(dti, 60);

    const getBarColor = () => {
        if (dti <= 28) return 'from-emerald-500 to-emerald-400';
        if (dti <= 36) return 'from-[#0da6f2] to-blue-400';
        if (dti <= 43) return 'from-amber-500 to-amber-400';
        return 'from-rose-500 to-rose-400';
    };

    return (
        <div className="relative min-h-screen bg-white text-navy-900 pb-20">
            <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0da6f2]/8 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/8 rounded-full blur-[120px]" />
            </div>

            <div className="max-w-2xl mx-auto px-4 pt-5 sm:pt-7 lg:pt-8 pb-8 sm:pb-12 relative z-10">
                <div className="mb-6 sm:mb-12">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 rounded-xl bg-[#0da6f2]/10 border border-[#0da6f2]/20"><Percent className="text-[#0da6f2]" size={22} /></div>
                        <span className="text-xs font-black uppercase tracking-[0.3em] text-[#0da6f2]">Debt Analysis</span>
                    </div>
                    <h1 className="text-2xl sm:text-4xl md:text-5xl font-black mb-4 tracking-tight bg-gradient-to-r from-navy-900 via-[#0da6f2] to-navy-900 bg-clip-text text-transparent">Debt-to-Income (DTI) Ratio Calculator: Front-End & Back-End</h1>
                    <p className="text-gray-500 font-medium text-lg">Calculate your DTI from recurring monthly debt and gross monthly income.</p>
                </div>

                <div className="space-y-6">
                    <div className="glass-card p-10">
                        <div className="space-y-6">{[{id:"dti-housing",label:"Proposed housing PITI + HOA",v:housing,set:setHousing},{id:"dti-auto",label:"Auto loan payments",v:auto,set:setAuto},{id:"dti-student",label:"Student loan payments",v:student,set:setStudent},{id:"dti-cards",label:"Credit card minimums",v:cards,set:setCards}].map(f=><label key={f.id} htmlFor={f.id} className="block"><span className="input-label">{f.label}</span><input id={f.id} type="number" min={0} value={f.v} onChange={e=>f.set(Math.max(0,+e.target.value))} className="glass-input" /></label>)}<p className="text-sm">Front-end housing DTI: {frontEnd === null ? 'Not calculated' : formatDti(frontEnd)}. The total DTI below includes housing, auto, student loans, cards and other debt. If you are modeling a move that replaces your current housing payment, enter the proposed amount and do not also include the payment it replaces.</p>
                            <div>
                                <label htmlFor="dti-gross-monthly-income-before-taxes" className="input-label">Gross Monthly Income (Before Taxes)</label>
                                <div className="relative group">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-base font-semibold text-gray-500 group-focus-within:text-[#0da6f2] transition-colors">$</span>
                                    <input id="dti-gross-monthly-income-before-taxes" type="number" min={0} value={grossIncome || ''} onChange={(e) => setGrossIncome(Number(e.target.value))} className="glass-input pl-8" />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="dti-other-monthly-debt-payments" className="input-label">Other Monthly Debt Payments</label>
                                <p className="text-xs text-gray-400 mb-3 font-medium">Enter only recurring debts not already listed above. The exact obligations counted can vary by program.</p>
                                <div className="relative group">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-base font-semibold text-gray-500 group-focus-within:text-[#0da6f2] transition-colors">$</span>
                                    <input id="dti-other-monthly-debt-payments" type="number" min={0} value={monthlyDebt || ''} onChange={(e) => setMonthlyDebt(Math.max(0, Number(e.target.value)))} className="glass-input pl-8" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {validIncome ? <div aria-live="polite" className={`glass-card p-4 sm:p-6 text-center border-2 ${status.border}`}>
                        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-8 ${status.bg} ${status.color}`}><StatusIcon size={12} />{status.label}</div>
                        <p className="mb-4 text-sm text-slate-700">Your entered monthly housing and debt payments total <strong>{dollars.format(totalDebt)}</strong>. That is <strong>{dollars.format(Math.abs(roomAt36))} {roomAt36 < 0 ? "above" : "below"}</strong> the illustrative 36% total-debt budget. This is a planning comparison, not a lender limit.</p>
                        <div className={`text-4xl sm:text-5xl font-black tracking-tighter mb-2 tabular-nums ${status.color}`}>{formatDti(dti)}</div>
                        <p className="text-xs font-black uppercase tracking-[0.3em] text-gray-400 mb-10">Your DTI Ratio</p>
                        <div className="mb-8">
                            <div className="h-3 rounded-full bg-white/5 relative overflow-hidden">
                                <div className={`h-full rounded-full bg-gradient-to-r ${getBarColor()} transition-all duration-700`} style={{ width: `${(dtiPercent / 60) * 100}%` }} />
                            </div>
                            <div className="flex justify-between text-xs font-black uppercase tracking-widest text-gray-500 mt-2"><span>0%</span><span>28%</span><span>36%</span><span>43%</span><span>60%+</span></div>
                        </div>
                        <p className={`text-sm font-semibold leading-relaxed ${status.color}`}>{status.advice}</p>
                    </div> : <p role="status" className="glass-card p-4">Enter positive gross monthly income to calculate DTI.</p>}

                    {validIncome && frontEnd !== null && <div className="glass-card p-5 sm:p-6">
                        <h2 className="text-lg font-black mb-1">Front-end vs. back-end DTI by loan program</h2>
                        <p className="text-sm text-gray-500 mb-4">Front-end (housing only): <strong>{formatDti(frontEnd)}</strong>. Back-end (housing plus all debts): <strong>{formatDti(dti)}</strong>.</p>
                        <div className="overflow-x-auto"><table className="w-full text-sm text-left">
                            <thead><tr className="text-gray-500"><th className="py-2 pr-2">Program guide</th><th className="py-2 pr-2">Front-end</th><th className="py-2 pr-2">Back-end</th><th className="py-2">Your result</th></tr></thead>
                            <tbody>{[
                                { name: '28/36 budget benchmark', fe: 28, be: 36 },
                                { name: 'FHA manual underwriting benchmark', fe: 31, be: 43 },
                                { name: 'VA (41% total, plus residual income)', fe: null as number | null, be: 41 },
                                { name: 'Fannie Mae DU standard maximum', fe: null as number | null, be: 50 },
                            ].map(p => { const ok = (p.fe === null || frontEnd <= p.fe) && dti <= p.be; return <tr key={p.name} className="border-t border-gray-100"><td className="py-2 pr-2 font-semibold">{p.name}</td><td className="py-2 pr-2">{p.fe === null ? 'Not shown' : `${p.fe}%`}</td><td className="py-2 pr-2">{p.be}%</td><td className={`py-2 font-bold ${ok ? 'text-emerald-700' : 'text-rose-700'}`}>{ok ? 'Within guide' : 'Above guide'}</td></tr>; })}</tbody>
                        </table></div>
                        <p className="mt-3 text-xs text-gray-600">Results use the unrounded ratios. The calculator shows extra precision near a threshold so you can see which side you are on. A result within a guide does not mean you qualify.</p>
                        <ul className="mt-3 list-disc space-y-2 pl-4 text-sm text-gray-600">
                            <li>The 28/36 row is a budgeting reference, not a conventional loan approval rule.</li>
                            <li><a className="underline" href="https://answers.hud.gov/FHA/s/article/What-are-the-maximum-qualifying-ratio-requirements-for-manually-underwritten-loans">FHA manual underwriting</a> uses different permitted ratios depending on credit and documented compensating factors.</li>
                            <li><a className="underline" href="https://www.ecfr.gov/current/title-38/chapter-I/part-36/subpart-B/section-36.4340">VA underwriting</a> considers the 41% benchmark alongside residual income, which this tool does not calculate.</li>
                            <li><a className="underline" href="https://selling-guide.fanniemae.com/sel/b3-6-02/debt-income-ratios">Fannie Mae Desktop Underwriter (DU)</a> has a standard 50% total DTI maximum. Reserves or strong credit do not by themselves override it. Check the Selling Guide for transaction-specific exceptions.</li>
                        </ul>
                    </div>}
                    <div className="glass-card p-8">
                        <h3 className="text-xs font-black uppercase tracking-[0.3em] text-gray-400 mb-4">Planning Benchmarks — Not Approval Limits</h3>
                        <p className="text-sm text-gray-500 leading-relaxed mb-5">28%, 36% and 43% are commonly encountered planning reference points, but mortgage underwriting varies. The CFPB removed the former fixed 43% DTI cap from the General Qualified Mortgage definition and replaced it with price-based thresholds.</p>
                        <div className="space-y-3">
                            {[
                                { range: '≤ 28%', label: 'Conservative housing-planning reference', color: 'text-emerald-500' },
                                { range: '≤ 36%', label: 'Common total-debt planning reference', color: 'text-[#0da6f2]' },
                                { range: '≤ 43%', label: 'Historical General QM reference — not current universal cap', color: 'text-amber-500' },
                                { range: 'Varies', label: 'Actual loan-program and lender underwriting limit', color: 'text-rose-400' },
                            ].map(item => (
                                <div key={item.label} className="flex items-center justify-between gap-4 py-3 border-b border-white/5 last:border-0 hover:bg-white/5 px-2 rounded-lg transition-colors">
                                    <span className="text-sm font-medium text-gray-500">{item.label}</span><span className={`text-sm font-black tabular-nums text-right ${item.color}`}>{item.range}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
