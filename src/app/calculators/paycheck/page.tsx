import type { Metadata } from 'next';
import Link from 'next/link';
import PaycheckClient from './PaycheckClient';
import Breadcrumbs from '@/components/Breadcrumbs';
import WebApplicationSchema from '@/components/WebApplicationSchema';
import CalculatorFAQ from '@/components/CalculatorFAQ';

const url = 'https://usfinnexus.com/calculators/paycheck';
const title = 'Paycheck Calculator 2026 & 2027: Take-Home Pay';
const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const description = 'Estimate 2026 or 2027 take-home pay from salary or hourly wages. Enter pay frequency, Form W-4 settings, state and local withholding, and payroll deductions.';
export const metadata: Metadata = { title, description, alternates: { canonical: url }, openGraph: { type: 'website', title, description, url, images: [{ url: 'https://usfinnexus.com/images/og/paycheck.webp', width: 1200, height: 630, alt: 'Salary Paycheck Calculator' }] }, twitter: { card: 'summary_large_image', title, description, images: ['https://usfinnexus.com/images/og/paycheck.webp'] } };

const PAYCHECK_FAQS = [
    {
        question: 'How do I estimate take-home pay from my salary?',
        answer: 'Divide annual salary by the number of paychecks in the year, then subtract estimated federal withholding, Social Security, Medicare, state and local withholding, and payroll deductions. Enter your own W-4 and deduction amounts because two employees with the same salary can have different net pay.',
    },
    {
        question: 'What is the difference between biweekly and semimonthly pay?',
        answer: 'Biweekly pay usually means 26 checks a year, while semimonthly pay means 24 checks a year. The same annual salary produces a smaller gross amount per biweekly check than per semimonthly check, but two biweekly months usually have an extra paycheck compared with a semimonthly schedule.',
    },
    {
        question: 'Does this paycheck calculator include state and local taxes?',
        answer: 'It estimates state withholding for supported 2026 state methods and lets you enter state and local withholding amounts. For 2027 it does not reuse 2026 state tables, so use a current payroll estimate or paystub and enter an override where applicable.',
    },
    {
        question: 'Why can my actual paycheck differ from this estimate?',
        answer: 'Your employer’s payroll setup, W-4 entries, benefit deductions, state and local rules, year-to-date wages, bonuses and rounding can change a check. This calculator estimates withholding and does not calculate your final tax bill, refund or payroll deposit.',
    },
];

export default function PaycheckPage() {
    return <div className="max-w-6xl mx-auto px-4 py-10">
        <WebApplicationSchema name="Paycheck Calculator" description={description} url={url} dateModified="2026-12-30" />
        <Breadcrumbs items={[{ name: 'Calculators', item: '/calculators' }, { name: 'Paycheck Calculator', item: '/calculators/paycheck' }]} />
        <p className="text-sm font-semibold text-sky-700">2026 and 2027 U.S. W-2 payroll estimator</p>
        <h1 className="mt-2 text-3xl sm:text-5xl font-black">Paycheck Calculator: Estimate Your Take-Home Pay</h1>
        <p className="mt-4 mb-8 max-w-3xl">Use this payroll calculator for employees to estimate what a regular paycheck leaves after federal withholding, Social Security, Medicare, payroll deductions and the state and local withholding you enter.</p>
        <PaycheckClient />
        <section className="mt-10 space-y-3 max-w-3xl">
            <h2 className="text-2xl font-bold">What is your gross pay per paycheck?</h2>
            <p><strong>Gross pay</strong> is pay before deductions: divide an annual salary by the number of paychecks in a year. <strong>Take-home pay</strong> is what remains after federal income tax withholding, Social Security, Medicare, state and local withholding and your payroll deductions.</p>
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="w-full text-xs sm:text-sm [&_th]:p-1.5 [&_td]:p-1.5 [&_th]:text-left [&_tr]:border-b [&_th]:whitespace-nowrap [&_td]:whitespace-nowrap [&_th]:![word-break:normal] [&_th]:![overflow-wrap:normal]">
                    <thead><tr><th scope="col">Salary</th><th scope="col">Weekly</th><th scope="col">Biweekly</th><th scope="col">2x/month</th><th scope="col">Monthly</th></tr></thead>
                    <tbody>{[40000, 50000, 60000, 80000, 100000].map(s => <tr key={s}><th scope="row">{usd(s)}</th>{[52, 26, 24, 12].map(n => <td key={n}>{usd(s / n)}</td>)}</tr>)}</tbody>
                </table>
            </div>
            <h2 className="text-2xl font-bold">How much are Social Security and Medicare?</h2>
            <p>The employee share is <strong>6.2% for Social Security</strong> on wages up to $184,500 in 2026 or $192,300 in 2027 and <strong>1.45% for Medicare</strong> on all wages, or 7.65% together below that limit. Employers also withhold an extra 0.9% Medicare tax on wages above $200,000. Source: <a className="underline" href="https://www.ssa.gov/oact/COLA/cbb.html">SSA 2026 and 2027 figures</a> and <a className="underline" href="https://www.irs.gov/publications/p15">IRS Publication 15</a>.</p>
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="w-full text-xs sm:text-sm [&_th]:p-1.5 [&_td]:p-1.5 [&_th]:text-left [&_tr]:border-b [&_th]:whitespace-nowrap [&_td]:whitespace-nowrap [&_th]:![word-break:normal] [&_th]:![overflow-wrap:normal]">
                    <thead><tr><th scope="col">Salary</th><th scope="col">Biweekly</th><th scope="col">FICA</th><th scope="col">After FICA</th></tr></thead>
                    <tbody>{[40000, 50000, 60000, 80000, 100000].map(s => <tr key={s}><th scope="row">{usd(s)}</th><td>{usd(s / 26)}</td><td>{usd(s / 26 * 0.0765)}</td><td>{usd(s / 26 * 0.9235)}</td></tr>)}</tbody>
                </table>
            </div>
            <p>At an $80,000 salary, 26 biweekly checks are about $3,077 gross each; 24 semimonthly checks are about $3,333. The annual salary is unchanged. See the <Link className="underline" href="/blog/biweekly-vs-semimonthly-pay">biweekly and semimonthly pay comparison</Link>.</p>
            <p className="text-sm text-slate-600">Biweekly columns show gross pay, 7.65% FICA and the remainder. &quot;After FICA&quot; is not take-home pay: federal income tax, state and local tax and other deductions still come out. It assumes no pre-tax health, HSA or FSA deductions. Use the calculator above for your own estimate.</p>
        </section>
        <section className="mt-10 space-y-3 max-w-3xl">
            <h2 className="text-2xl font-bold">How is take-home pay calculated?</h2>
            <p>Subtract withholding and payroll deductions from gross pay. This tool applies IRS Publication 15-T Worksheet 1A for the selected year to regular wages and uses same-employer wage totals before the modeled check. For example, $6,000 in taxable monthly wages gives $584.17 federal withholding in 2026 or $560.79 in 2027 for a single filer with an unchecked W-4 Step 2 box and no other W-4 adjustments. For example, if your Medicare wages are already $199,500 this year, a paycheck with $2,000 of Medicare wages crosses the withholding threshold: 0.9% on $1,500 adds $13.50 to the regular $29.00 Medicare withholding. The employer’s $200,000 withholding threshold is not the filing-status threshold used to determine the tax on your federal return.</p>
            <p>Hourly pay assumes the entered hours for 52 paid weeks, without overtime or unpaid leave. A traditional 401(k) reduces modeled federal income-tax wages, but not FICA wages. The tool assumes eligible Section 125 HSA, health FSA and health premiums reduce both wage bases. It does not enforce plan contribution limits or calculate bonuses, self-employment taxes, state benefits, reciprocity or final tax liability.</p>
            <p>Official sources: <a className="underline" href="https://www.irs.gov/publications/p15t">2027 IRS Publication 15-T</a>, <a className="underline" href="https://www.irs.gov/pub/irs-prior/p15t--2026.pdf">2026 Publication 15-T</a>, <a className="underline" href="https://www.irs.gov/publications/p15">Publication 15</a> and <a className="underline" href="https://www.irs.gov/publications/p15b">Publication 15-B</a>. The calculator uses your entered W-4 values and does not model a claim of exemption. For a different planning question, use the <Link className="underline" href="/calculators/income-tax">federal income tax calculator</Link> or the <Link className="underline" href="/calculators/budget">monthly budget calculator</Link>.</p>
            <p>Not sure what to enter for federal withholding? See the <Link className="underline" href="/blog/tax-withholding-w4-2026">Form W-4 and paycheck withholding guide</Link> for where to find these amounts and when to review your form.</p>
            <p className="text-sm text-slate-600">Educational estimate, not payroll, tax or legal advice. Check your actual withholding with your employer or a tax professional.</p>
        </section>
        <CalculatorFAQ faqs={PAYCHECK_FAQS} title="Paycheck Calculator FAQs" />
    </div>;
}
