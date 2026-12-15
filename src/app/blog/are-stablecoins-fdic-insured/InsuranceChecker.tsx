'use client';
import { useState } from 'react';

type Verdict = { tone: 'yes' | 'maybe' | 'no'; title: string; body: string[] };
type Step = { q: string; options: { label: string; next: string }[] };

const STEPS: Record<string, Step> = {
    start: {
        q: 'Where is the money, and what does your balance show?',
        options: [
            { label: 'U.S. dollars in a checking, savings, money market account or CD at a bank', next: 'v-deposit' },
            { label: 'A U.S. dollar cash balance inside an app, wallet or crypto exchange', next: 'app' },
            { label: 'A stablecoin, such as USDC, USDT or PayPal USD', next: 'v-stablecoin' },
            { label: 'A tokenized deposit issued by a bank', next: 'tokenized' },
            { label: 'Bitcoin, ether or another crypto asset', next: 'v-crypto' },
        ],
    },
    app: {
        q: 'Does the app name the FDIC-insured bank that holds your dollars in a custodial or “for benefit of” account?',
        options: [
            { label: 'Yes, it names the bank and says the cash is held for customers', next: 'v-passthrough' },
            { label: 'No, or I can’t find it', next: 'v-app-unknown' },
        ],
    },
    tokenized: {
        q: 'Is the token a deposit liability of the insured bank itself, shown in your account with that bank?',
        options: [
            { label: 'Yes, the bank says it is a deposit', next: 'v-tokenized' },
            { label: 'No, or it is issued by a bank subsidiary or another company', next: 'v-stablecoin' },
        ],
    },
};

const VERDICTS: Record<string, Verdict> = {
    'v-deposit': { tone: 'yes', title: 'FDIC insured, up to the limit', body: [
        'Deposits are insured up to $250,000 per depositor, per FDIC-insured bank, for each account ownership category.',
        'Check that the bank is FDIC insured and add up all your balances there in the same ownership category.',
    ] },
    'v-passthrough': { tone: 'maybe', title: 'Possibly insured on a pass-through basis', body: [
        'Pass-through coverage can apply when the bank’s records disclose the custodial relationship, your ownership can be identified from the records, and the funds really belong to you.',
        'It protects you only if the named bank fails. It does not cover the failure of the app or exchange itself.',
        'Crypto and stablecoins held in the same app are never covered.',
    ] },
    'v-app-unknown': { tone: 'no', title: 'Treat it as not insured until you confirm', body: [
        'An app or exchange is not a bank. Without a disclosed FDIC-insured bank and proper records, a cash balance may have no deposit insurance.',
        'Ask the provider in writing which bank holds the funds and how it records your share.',
    ] },
    'v-tokenized': { tone: 'yes', title: 'Insured like any other deposit', body: [
        'The FDIC’s final rule says the technology used to record deposits does not change whether they are deposits.',
        'A tokenized deposit that meets the legal definition of a deposit is covered under the normal $250,000 limits, combined with your other deposits at that bank.',
    ] },
    'v-stablecoin': { tone: 'no', title: 'Not FDIC insured', body: [
        'The GENIUS Act says payment stablecoins are not subject to FDIC deposit insurance, and issuers must disclose this.',
        'Under the FDIC rule effective January 18, 2027, bank deposits backing a stablecoin are insured only to the issuer, as one corporate depositor capped at $250,000 per bank. Nothing passes through to holders.',
        'Your protection is the issuer’s reserves and your right to redeem. FDIC-supervised issuers must redeem within two business days of a request.',
    ] },
    'v-crypto': { tone: 'no', title: 'Not FDIC insured', body: [
        'The FDIC lists crypto assets among products it does not insure, even when bought through a bank.',
        'Their value can rise or fall, and SIPC coverage, where it applies, does not protect against market losses.',
    ] },
};

const tone = {
    yes: { box: 'border-emerald-300 bg-emerald-50', pill: 'bg-emerald-600 text-white', icon: '✓' },
    maybe: { box: 'border-amber-300 bg-amber-50', pill: 'bg-amber-500 text-slate-900', icon: '?' },
    no: { box: 'border-rose-300 bg-rose-50', pill: 'bg-rose-600 text-white', icon: '✕' },
};

export default function InsuranceChecker() {
    const [path, setPath] = useState<string[]>(['start']);
    const current = path[path.length - 1];
    const step = STEPS[current];
    const verdict = VERDICTS[current];
    const progress = verdict ? 100 : Math.min(90, path.length * 40);

    return (
        <section className="not-prose my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-sm" aria-labelledby="fdic-check-title">
            <div className="bg-gradient-to-r from-indigo-950 to-sky-900 px-5 py-4 text-white">
                <h3 id="fdic-check-title" className="text-lg font-black text-white">Is my money FDIC insured? 30-second check</h3>
                <p className="mt-1 text-sm text-sky-100">Answer one or two questions. Nothing you choose is stored or sent.</p>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/20" aria-hidden="true">
                    <div className="h-full rounded-full bg-sky-300 transition-[width] duration-500 ease-out motion-reduce:transition-none" style={{ width: `${progress}%` }} />
                </div>
            </div>
            <div className="p-5" aria-live="polite">
                {step && (
                    <div key={current} className="animate-slide-up motion-reduce:animate-none">
                        <p className="text-base font-bold">{step.q}</p>
                        <div className="mt-3 grid gap-2">
                            {step.options.map(o => (
                                <button key={o.label} type="button" onClick={() => setPath([...path, o.next])}
                                    className="rounded-xl border border-slate-300 px-4 py-3 text-left text-sm font-semibold transition hover:-translate-y-0.5 hover:border-sky-500 hover:bg-sky-50 hover:shadow-sm active:scale-[0.99] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                                    {o.label}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
                {verdict && (
                    <div key={current} className={`animate-slide-up rounded-xl border p-4 motion-reduce:animate-none ${tone[verdict.tone].box}`}>
                        <p className="flex items-center gap-2 text-lg font-black">
                            <span aria-hidden="true" className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-base ${tone[verdict.tone].pill}`}>{tone[verdict.tone].icon}</span>
                            {verdict.title}
                        </p>
                        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-800">
                            {verdict.body.map(b => <li key={b}>{b}</li>)}
                        </ul>
                    </div>
                )}
                {path.length > 1 && (
                    <div className="mt-4 flex gap-3 text-sm">
                        <button type="button" onClick={() => setPath(path.slice(0, -1))} className="font-semibold text-sky-800 underline underline-offset-2">Back</button>
                        <button type="button" onClick={() => setPath(['start'])} className="font-semibold text-sky-800 underline underline-offset-2">Start over</button>
                    </div>
                )}
                <p className="mt-4 text-xs text-slate-600">General information, not a coverage determination. Confirm your coverage with the FDIC’s EDIE estimator or by calling 1-877-ASK-FDIC.</p>
            </div>
        </section>
    );
}
