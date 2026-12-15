'use client';
import { useState } from 'react';

type Tier = { min: number; kind: 'pct' | 'flat'; value: number; label: string };
/** 12 CFR 1026.43(e)(3)(ii) comment, 2026 and 2027 amounts from the CFPB final rule, 91 FR 80837. */
const TIERS: Record<'2026' | '2027', Tier[]> = {
    '2027': [
        { min: 143215, kind: 'pct', value: 0.03, label: '3% of the total loan amount ($143,215 or more)' },
        { min: 85929, kind: 'flat', value: 4296, label: '$4,296 ($85,929 to $143,214)' },
        { min: 28643, kind: 'pct', value: 0.05, label: '5% of the total loan amount ($28,643 to $85,928)' },
        { min: 17902, kind: 'flat', value: 1432, label: '$1,432 ($17,902 to $28,642)' },
        { min: 0, kind: 'pct', value: 0.08, label: '8% of the total loan amount (under $17,902)' },
    ],
    '2026': [
        { min: 137958, kind: 'pct', value: 0.03, label: '3% of the total loan amount ($137,958 or more)' },
        { min: 82775, kind: 'flat', value: 4139, label: '$4,139 ($82,775 to $137,957)' },
        { min: 27592, kind: 'pct', value: 0.05, label: '5% of the total loan amount ($27,592 to $82,774)' },
        { min: 17245, kind: 'flat', value: 1380, label: '$1,380 ($17,245 to $27,591)' },
        { min: 0, kind: 'pct', value: 0.08, label: '8% of the total loan amount (under $17,245)' },
    ],
};

const PRESETS = [
    { name: '$350,000 purchase', loan: 350000, orig: 4200, points: 7000, comp: 0, affiliate: 0, ins: 0, rate: 'apor1' },
    { name: '$140,000 loan', loan: 140000, orig: 1650, points: 0, comp: 1900, affiliate: 700, ins: 0, rate: 'none' },
    { name: '$60,000 loan', loan: 60000, orig: 1800, points: 600, comp: 0, affiliate: 750, ins: 0, rate: 'none' },
] as const;

const usd = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const num = (s: string) => { const n = Number(s.replace(/[$,\s]/g, '')); return Number.isFinite(n) && n >= 0 ? n : NaN; };

export default function QmFeeTest() {
    const [year, setYear] = useState<'2026' | '2027'>('2027');
    const [loan, setLoan] = useState('350000');
    const [orig, setOrig] = useState('4200');
    const [points, setPoints] = useState('7000');
    const [comp, setComp] = useState('0');
    const [affiliate, setAffiliate] = useState('0');
    const [ins, setIns] = useState('0');
    const [rate, setRate] = useState<'apor1' | 'apor2' | 'none'>('apor1');

    const L = num(loan), vals = [orig, points, comp, affiliate, ins].map(num);
    const valid = L > 0 && L <= 5_000_000 && vals.every(v => !Number.isNaN(v));
    const tier = TIERS[year].find(t => L >= t.min) || TIERS[year][4];
    const limit = valid ? (tier.kind === 'pct' ? L * tier.value : tier.value) : 0;
    const [o, p, c, a, i] = vals;
    const excludablePoints = rate === 'apor1' ? 2 : rate === 'apor2' ? 1 : 0;
    const excluded = valid ? Math.min(p, L * 0.01 * excludablePoints) : 0;
    const counted = valid ? o + (p - excluded) + c + a + i : 0;
    const headroom = limit - counted;
    const pass = headroom >= 0;
    const used = limit > 0 ? Math.min(counted / limit, 1.5) : 0;

    const field = (id: string, label: string, value: string, set: (v: string) => void, hint: string) => (
        <label htmlFor={id} className="block text-sm font-semibold text-slate-800">
            {label}
            <span className="mt-1 flex items-center rounded-lg border border-slate-300 bg-slate-50 px-3 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-200">
                <span className="text-slate-500">$</span>
                <input id={id} inputMode="decimal" className="w-full bg-transparent px-2 py-2 text-base text-slate-900 outline-none" value={value} onChange={e => set(e.target.value)} />
            </span>
            <span className="mt-1 block text-xs font-normal text-slate-600">{hint}</span>
        </label>
    );

    return (
        <section className="not-prose my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-sm" aria-labelledby="qm-test-title">
            <div className="bg-gradient-to-r from-slate-900 to-emerald-900 px-5 py-4 text-white">
                <h3 id="qm-test-title" className="text-lg font-black text-white">QM points and fees test calculator</h3>
                <p className="mt-1 text-sm text-emerald-100">Enter the fees from your Loan Estimate. The result updates as you type.</p>
            </div>
            <div className="space-y-5 p-5">
                <div className="flex flex-wrap gap-2" role="group" aria-label="Try an example">
                    {PRESETS.map(x => (
                        <button key={x.name} type="button" onClick={() => { setLoan(String(x.loan)); setOrig(String(x.orig)); setPoints(String(x.points)); setComp(String(x.comp)); setAffiliate(String(x.affiliate)); setIns(String(x.ins)); setRate(x.rate); }}
                            className="rounded-full border border-emerald-600 px-3 py-1.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50 active:scale-95 motion-reduce:transition-none">
                            Try: {x.name}
                        </button>
                    ))}
                </div>
                <div className="flex w-fit rounded-lg bg-slate-100 p-1" role="radiogroup" aria-label="Limit year">
                    {(['2027', '2026'] as const).map(y => (
                        <button key={y} type="button" role="radio" aria-checked={year === y} onClick={() => setYear(y)}
                            className={`rounded-md px-4 py-1.5 text-sm font-bold transition motion-reduce:transition-none ${year === y ? 'bg-white text-slate-900 shadow' : 'text-slate-600'}`}>
                            {y} limits
                        </button>
                    ))}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    {field('qm-loan', 'Total loan amount', loan, setLoan, 'Use the lender’s regulatory figure if it gives one; the note amount is an approximation.')}
                    {field('qm-orig', 'Lender origination and underwriting fees', orig, setOrig, 'Loan Estimate page 2, Section A, excluding points.')}
                    {field('qm-points', 'Discount points paid', points, setPoints, 'Section A, “% of Loan Amount (Points)”.')}
                    {field('qm-comp', 'Mortgage broker compensation', comp, setComp, 'Whether you or the lender pays it. Leave $0 for a retail lender’s own loan officer.')}
                    {field('qm-aff', 'Fees paid to a lender affiliate', affiliate, setAffiliate, 'For example title or appraisal fees paid to a company owned by the lender.')}
                    {field('qm-ins', 'Upfront credit insurance or debt cancellation', ins, setIns, 'Credit life or similar premiums paid at closing.')}
                </div>
                <fieldset>
                    <legend className="text-sm font-semibold text-slate-800">Interest rate before the discount points</legend>
                    <div className="mt-2 grid gap-2 sm:grid-cols-3">
                        {([['apor1', 'Within 1 point of APOR'], ['apor2', '1 to 2 points above APOR'], ['none', 'Higher, unknown or not bona fide']] as const).map(([v, t]) => (
                            <label key={v} className={`cursor-pointer rounded-lg border px-3 py-2 text-sm transition motion-reduce:transition-none ${rate === v ? 'border-emerald-600 bg-emerald-50 font-semibold' : 'border-slate-300'}`}>
                                <input type="radio" name="qm-rate" value={v} checked={rate === v} onChange={() => setRate(v)} className="mr-2" />{t}
                            </label>
                        ))}
                    </div>
                    <p className="mt-1 text-xs text-slate-600">APOR is the average prime offer rate. Ask the lender for the undiscounted rate and its APOR comparison.</p>
                </fieldset>

                <div aria-live="polite" className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    {valid ? (
                        <div key={`${year}-${pass}`} className="animate-fade-in motion-reduce:animate-none">
                            <p className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-black ${pass ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'}`}>
                                <span aria-hidden="true">{pass ? '✓' : '!'}</span>{pass ? `Within the ${year} QM limit` : `Over the ${year} QM limit`}
                            </p>
                            <div className="mt-4 h-4 w-full overflow-hidden rounded-full bg-slate-200" role="img" aria-label={`${Math.round(used * 100)}% of the limit used`}>
                                <div className={`h-full rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none ${pass ? 'bg-emerald-500' : 'bg-rose-500'}`} style={{ width: `${Math.min(used, 1) * 100}%` }} />
                            </div>
                            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                                <div><dt className="text-slate-600">Limit</dt><dd className="text-lg font-black">{usd(limit)}</dd></div>
                                <div><dt className="text-slate-600">Counted fees</dt><dd className="text-lg font-black">{usd(counted)}</dd></div>
                                <div><dt className="text-slate-600">Points excluded</dt><dd className="text-lg font-black">{usd(excluded)}</dd></div>
                                <div><dt className="text-slate-600">{pass ? 'Room left' : 'Over by'}</dt><dd className={`text-lg font-black ${pass ? 'text-emerald-700' : 'text-rose-700'}`}>{usd(Math.abs(headroom))}</dd></div>
                            </dl>
                            <p className="mt-3 text-sm text-slate-700">Tier used: {tier.label}. Counted fees are {(counted / L * 100).toFixed(2)}% of the loan amount.</p>
                        </div>
                    ) : <p className="text-sm">Enter a loan amount above $0 and fees of $0 or more.</p>}
                </div>
                <p className="text-xs text-slate-600">Educational estimate only. The lender’s own points-and-fees test decides QM status and may count items this tool leaves out, such as certain prepayment penalties. It assumes the discount points you enter are bona fide, meaning they buy a lower rate.</p>
            </div>
        </section>
    );
}
