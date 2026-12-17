import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import DpaTradeoffCalculator from './DpaTradeoffCalculator';

const path = '/blog/down-payment-assistance-dpa-programs';
const url = 'https://usfinnexus.com' + path;
const title = 'Down Payment Assistance 2027: $18K Average, 2,110 Programs';
const description = 'How down payment assistance works, what the average $18,000 benefit saves you, which programs must be repaid, and state examples with income limits.';
const image = '/images/down-payment-assistance-dpa-programs.webp';
const alt = 'Chart of 2,833 US homebuyer programs by type, led by 1,581 second-mortgage programs, with an $18,000 average benefit';
const published = '2026-05-26';
const modified = '2026-12-17';
const dpr = 'https://downpaymentresource.com/professional-resource/down-payment-programs-reach-record-levels-in-q3-2026-as-grants-grow-and-program-flexibility-increases/';
const nc = 'https://www.nchfa.com/home-buyers/buy-home/nc-home-advantage-mortgage';
const nc1st = 'https://www.nchfa.com/home-buyers/home-buyer-mortgage-products/nc-1st-home-advantage-down-payment';
const fl = 'https://www.floridahousing.org/programs/homebuyer-overview-page';
const wa = 'https://heretohome.org/downpayment-assistance/';

export const metadata: Metadata = completeEditorialMetadata({
    title, description, alternates: { canonical: url },
    openGraph: { type: 'article', url, title, description, publishedTime: published, modifiedTime: modified, images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }] },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: 'https://usfinnexus.com' + image, alt }] },
});

const faqs: [string, string][] = [
    ['How does down payment assistance work?', 'A state housing agency, city, nonprofit or lender gives you money toward the down payment or closing costs, usually as a grant or a second loan recorded behind your first mortgage. You still need to qualify for the first mortgage, and most programs set income limits, price limits and a homebuyer education requirement.'],
    ['Do you have to pay back down payment assistance?', 'It depends on the type. Grants are not repaid. Forgivable loans are wiped out if you keep the home long enough. Deferred loans have no monthly payment but are due when you sell, refinance or pay off the first mortgage. Repayable second loans have a monthly payment. Second-mortgage programs are the largest group, at 1,581 of 2,833 programs tracked by Down Payment Resource in Q3 2026.'],
    ['What is the biggest downside of down payment assistance?', 'The money usually comes with strings: a second lien that may be due if you sell or refinance early, extra paperwork and education requirements, and sometimes a higher first-mortgage rate or fees. Funding also runs out; in Q3 2026, 696 of 2,833 tracked programs (25%) were on a waitlist, temporarily suspended or inactive.'],
    ['Is down payment assistance a good idea?', 'It is usually worth it if you plan to stay past any forgiveness or repayment trigger and the program does not raise your rate or fees by more than it saves. Compare two Loan Estimates, one with and one without the assistance, and run both through the calculator on this page.'],
    ['Can I get down payment assistance if I am not a first-time buyer?', 'Often, yes. Down Payment Resource found that 1,080 of 2,833 programs (38%) have no first-time homebuyer requirement. North Carolina’s Home Advantage Mortgage and Washington’s Home Advantage DPA, for example, do not require first-time buyer status.'],
    ['Is there an income limit for down payment assistance?', 'Most programs have one, but limits can be high. North Carolina’s Home Advantage Mortgage allows incomes up to $158,000 and Washington’s Home Advantage DPA up to $215,000. Only 311 programs, or 11%, have no income restriction at all.'],
    ['How much is a 3.5% down payment on a $300,000 house?', 'It is $10,500. That is the minimum down payment on an FHA loan for borrowers with a credit score of 580 or higher. Many assistance programs can cover all or part of it, and some also help with closing costs.'],
];

const types: [string, number][] = [
    ['Second mortgage', 1581], ['Combined assistance', 290], ['First mortgage', 255], ['Grant', 239],
    ['Below-market / resale-restricted', 155], ['Housing choice voucher', 93], ['Matched savings', 66], ['Mortgage credit certificate', 49],
];
const status: [string, number, string][] = [
    ['Active and funded', 2137, '#0f766e'], ['Waitlist', 141, '#d97706'], ['Temporarily suspended', 203, '#ea580c'], ['Inactive', 352, '#94a3b8'],
];
const states: { state: string; program: string; amount: string; type: string; firstTime: string; income: string; src: string }[] = [
    { state: 'North Carolina', program: 'NC Home Advantage Mortgage', amount: 'Up to 3% of the loan', type: 'Deferred, forgiven 20% a year in years 11–15', firstTime: 'No (first-time and move-up)', income: 'Up to $158,000', src: nc },
    { state: 'North Carolina', program: 'NC 1st Home Advantage Down Payment', amount: '$15,000', type: '0% deferred second, forgiven in years 11–15', firstTime: 'Yes, or veteran', income: 'See agency limits', src: nc1st },
    { state: 'Florida', program: 'Florida Assist', amount: 'Up to $10,000', type: '0% deferred second, not forgiven', firstTime: 'Yes (no home in 3 years)', income: 'County limits', src: fl },
    { state: 'Florida', program: 'HFA Preferred / Advantage PLUS', amount: '3%, 4% or 5% of the loan', type: 'Forgivable second, 20% a year over 5 years', firstTime: 'Yes (no home in 3 years)', income: 'County limits', src: fl },
    { state: 'Florida', program: 'FL HLP Second Mortgage', amount: '$12,500', type: 'Repayable, 3% over 30 years', firstTime: 'Yes (no home in 3 years)', income: 'County limits', src: fl },
    { state: 'Washington', program: 'Home Advantage DPA', amount: '3%, 4% or 5% of the loan', type: '0% deferred, due on sale, refinance or payoff', firstTime: 'No', income: 'Up to $215,000', src: wa },
];
const maxType = types[0][1];
const statusTotal = status.reduce((s, r) => s + r[1], 0);

export default function Page() {
    return (
        <ReviewedGuide title={title} description={description} path={path} published={published} modified={modified} image={image} alt={alt} faqs={faqs}
            answer={<><strong>Down payment assistance (DPA)</strong> is money from a state housing agency, city, nonprofit or lender toward your down payment or closing costs. Down Payment Resource counted <strong>2,110 down payment and closing-cost programs</strong> as of October 1, 2026, with an <strong>average benefit of $18,000</strong>. Most of it comes as a second loan, not free cash, so check whether yours is a grant, forgivable, deferred or repayable before you sign.</>}>

            <div className="not-prose my-6 overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-sky-900 p-5 text-white shadow-lg sm:p-7">
                <p className="text-xs font-bold uppercase tracking-widest text-sky-300">By the numbers · Q3 2026</p>
                <p className="mt-2 text-2xl font-black leading-tight sm:text-3xl">Thousands of programs, but most buyers never ask</p>
                <dl className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {[
                        ['2,833', 'homebuyer programs nationwide'],
                        ['$18,000', 'average benefit per buyer'],
                        ['38%', 'have no first-time buyer rule'],
                        ['25%', 'waitlisted, suspended or inactive'],
                    ].map(([n, l]) => (
                        <div key={l} className="rounded-xl bg-white/10 p-3 ring-1 ring-white/15 sm:p-4">
                            <dt className="sr-only">{l}</dt>
                            <dd className="m-0 text-2xl font-black text-white sm:text-3xl">{n}</dd>
                            <dd className="m-0 mt-1 text-xs text-slate-200 sm:text-sm">{l}</dd>
                        </div>
                    ))}
                </dl>
                <p className="mt-4 text-xs text-slate-300">Source: <a className="underline" style={{ color: '#7dd3fc' }} href={dpr}>Down Payment Resource Homeownership Program Index</a>, data as of October 1, 2026.</p>
            </div>

            <nav aria-label="On this page" className="not-prose my-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
                <p className="m-0 font-bold text-slate-900">On this page</p>
                <ol className="mt-2 grid gap-1 pl-5 text-slate-700 sm:grid-cols-2">
                    <li><a href="#how-much" className="underline">How much it can save you</a></li>
                    <li><a href="#types" className="underline">The four types and who repays</a></li>
                    <li><a href="#calculator" className="underline">Calculator: is it worth it?</a></li>
                    <li><a href="#programs" className="underline">Where the programs are</a></li>
                    <li><a href="#states" className="underline">State examples and income limits</a></li>
                    <li><a href="#apply" className="underline">How to find and claim it</a></li>
                </ol>
            </nav>

            <h2 id="how-much">How much can down payment assistance save you?</h2>
            <p>Take a $350,000 home bought with 3.5% of your own money ($12,250) and a 30-year fixed loan at 6.5%. If an $18,000 award, the national average, is applied to the purchase, your first mortgage falls by $18,000:</p>
            <div className="overflow-x-auto">
                <table>
                    <caption>$350,000 home, $12,250 of your own cash, 30-year fixed at 6.5%, principal and interest only</caption>
                    <thead><tr><th scope="col"><span className="sr-only">Item</span></th><th scope="col">Without help</th><th scope="col">With $18,000</th></tr></thead>
                    <tbody>
                        <tr><th scope="row">First mortgage</th><td>$337,750</td><td>$319,750</td></tr>
                        <tr><th scope="row">Monthly payment</th><td>$2,134.81</td><td>$2,021.04</td></tr>
                        <tr><th scope="row">Interest over 30 years</th><td>$430,782</td><td>$407,824</td></tr>
                        <tr><th scope="row">Loan-to-value</th><td>96.5%</td><td>91.4%</td></tr>
                    </tbody>
                </table>
            </div>
            <p>That is <strong>$113.77 less a month and $22,958 less interest</strong> over the full term, before mortgage insurance, which can also fall with a lower loan-to-value. The rate here is an illustration, not a quote. If the assistance is a repayable second loan, subtract its payment: $18,000 at 3% over 30 years costs about $75.89 a month.</p>
            <p>Many buyers use assistance differently: to cover the minimum down payment instead of their own savings. That keeps the loan the same size but lets you buy sooner, which is why the payoff terms matter more than the headline amount.</p>

            <h2 id="types">The four types of down payment assistance, and who pays it back</h2>
            <div className="not-prose my-5 grid gap-3 sm:grid-cols-2">
                {[
                    ['Grant', 'Not repaid. Usually smaller, and only 239 programs (8%) are grants.', 'border-emerald-300 bg-emerald-50'],
                    ['Forgivable loan', 'A second lien that is forgiven if you keep the home for the full term; leave early and you may owe some or all of it.', 'border-sky-300 bg-sky-50'],
                    ['Deferred loan', 'No monthly payment, often 0% interest, but the full amount is due when you sell, refinance or pay off the first mortgage.', 'border-amber-300 bg-amber-50'],
                    ['Repayable second loan', 'A small second mortgage with its own monthly payment, usually at a low fixed rate.', 'border-rose-300 bg-rose-50'],
                ].map(([h, t, c]) => (
                    <div key={h} className={`rounded-xl border p-4 text-slate-900 ${c}`}>
                        <p className="m-0 font-black">{h}</p>
                        <p className="m-0 mt-1 text-sm text-slate-700">{t}</p>
                    </div>
                ))}
            </div>
            <p>Ask the lender which of these your offer is, what triggers repayment and whether the first-mortgage rate or fees are higher because of the assistance. All of it appears on the Loan Estimate and the program’s own documents.</p>

            <h2 id="calculator">Calculator: is the assistance worth it for you?</h2>
            <DpaTradeoffCalculator />

            <h2 id="programs">Where the programs are: most help is a second mortgage</h2>
            <p>Down Payment Resource tracked <strong>2,833 homeownership programs</strong> as of October 1, 2026, up 87 from the second quarter. Of those, 2,110 (74%) help with the down payment or closing costs. Second-mortgage programs dominate:</p>
            <figure className="not-prose my-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
                <figcaption className="text-base font-bold text-slate-900">Homebuyer programs by type, Q3 2026</figcaption>
                <ul className="mt-4 space-y-3" aria-label="Second mortgage 1,581; combined assistance 290; first mortgage 255; grant 239; below-market or resale-restricted 155; housing choice voucher 93; matched savings 66; mortgage credit certificate 49">
                    {types.map(([label, n], i) => (
                        <li key={label} className="grid grid-cols-[minmax(0,8.5rem)_1fr] items-center gap-3 text-sm sm:grid-cols-[13rem_1fr]">
                            <span className="text-right text-slate-700">{label}</span>
                            <span className="flex items-center gap-2">
                                <span className="h-5 rounded" style={{ width: `${Math.max(2, (n / maxType) * 70)}%`, background: i === 0 ? '#2a78d6' : '#93c5fd' }} />
                                <strong className="whitespace-nowrap text-slate-900">{n.toLocaleString('en-US')}</strong>
                            </span>
                        </li>
                    ))}
                </ul>
                <p className="mt-2 text-xs text-slate-600">Source: <a className="underline" href={dpr}>Down Payment Resource</a>. Categories as published; a program counts once.</p>
            </figure>

            <h3>Not every program has money right now</h3>
            <figure className="not-prose my-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
                <figcaption className="text-base font-bold text-slate-900">Program status, Q3 2026 (2,833 programs)</figcaption>
                <div className="mt-3 flex h-6 overflow-hidden rounded-full" role="img" aria-label="75% active and funded, 5% waitlist, 7% temporarily suspended, 12% inactive">
                    {status.map(([l, n, c]) => <div key={l} style={{ width: `${(n / statusTotal) * 100}%`, background: c }} />)}
                </div>
                <ul className="mt-3 grid gap-1 text-sm text-slate-800 sm:grid-cols-2">
                    {status.map(([l, n, c]) => <li key={l}><span className="mr-2 inline-block h-3 w-3 rounded-full align-middle" style={{ background: c }} />{l}: <strong>{n.toLocaleString('en-US')}</strong> ({Math.round((n / statusTotal) * 100)}%)</li>)}
                </ul>
            </figure>
            <p>Funding moves in cycles, so a program that is suspended today may reopen. Apply early in a funding year when you can, and ask your lender to confirm funds are reserved before you rely on them.</p>

            <h2 id="states">State examples: amounts, terms and income limits</h2>
            <p>Every state has a housing finance agency, and many cities and counties run their own programs. These examples were checked on each agency’s site in December 2026:</p>
            <div className="overflow-x-auto">
                <table className="min-w-[880px]" style={{ overflowWrap: 'normal', wordBreak: 'normal' }}>
                    <caption>Selected state down payment assistance programs</caption>
                    <thead><tr><th scope="col">State</th><th scope="col">Program</th><th scope="col">Amount</th><th scope="col">Type and payoff</th><th scope="col">First-time buyers only?</th><th scope="col">Income limit</th></tr></thead>
                    <tbody>{states.map(s => <tr key={s.program}><th scope="row">{s.state}</th><td><a href={s.src}>{s.program}</a></td><td>{s.amount}</td><td>{s.type}</td><td>{s.firstTime}</td><td>{s.income}</td></tr>)}</tbody>
                </table>
            </div>
            <p>Program terms change, and income and price limits often vary by county and household size. Confirm current figures with the agency or a participating lender before you apply.</p>

            <h2 id="apply">How to find and claim down payment assistance</h2>
            <ol>
                <li><strong>Start with your state housing finance agency.</strong> It lists its programs and participating lenders; a lender approved by the agency already knows the paperwork.</li>
                <li><strong>Check city, county and employer programs.</strong> Local programs can be combined with a state program in some areas.</li>
                <li><strong>Take the homebuyer education course early.</strong> Most programs require it, and Florida and Washington both list it as a requirement.</li>
                <li><strong>Get two Loan Estimates.</strong> Compare one with assistance and one without; look at the rate, fees and cash to close, not just the payment. Our <Link href="/blog/loan-estimate-comparison-checklist-2026">Loan Estimate comparison checklist</Link> shows what to line up.</li>
                <li><strong>Read the repayment terms.</strong> Note when the lien is forgiven or due, and what happens if you refinance.</li>
            </ol>

            <h2 id="tools">Plan the rest of your purchase</h2>
            <ul>
                <li>See how much cash you need with the <Link href="/calculators/down-payment">down payment calculator</Link> and the <Link href="/calculators/closing-costs">closing costs calculator</Link>.</li>
                <li>Model an FHA loan, the most common pairing for assistance, with the <Link href="/calculators/fha">FHA loan calculator</Link>, or a conventional loan with the <Link href="/calculators/mortgage-calculator">mortgage calculator</Link>.</li>
                <li>Check your budget with the <Link href="/calculators/affordability">home affordability calculator</Link>.</li>
                <li>Using family money too? Read the <Link href="/blog/gifted-down-payment-rules-documentation">gift letter and documentation rules</Link>, or compare <Link href="/blog/no-down-payment-mortgages-va-usda-fha">VA and USDA loans with no down payment</Link>.</li>
            </ul>
        </ReviewedGuide>
    );
}
