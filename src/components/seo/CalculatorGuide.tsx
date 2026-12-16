import Link from 'next/link';
import type { ReactNode } from 'react';
import { calcMonthlyPI } from '@/lib/formulas';

const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const pay = (amount: number, apr: number, months: number) => calcMonthlyPI(amount, apr, months / 12);

function Table({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
    return (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-xs sm:text-sm [&_th]:p-1.5 [&_td]:p-1.5 [&_th]:text-left [&_tr]:border-b [&_th]:whitespace-nowrap [&_td]:whitespace-nowrap [&_th]:![word-break:normal] [&_th]:![overflow-wrap:normal]">
                <thead><tr>{head.map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead>
                <tbody>{rows.map((r, i) => <tr key={i}><th scope="row">{r[0]}</th>{r.slice(1).map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
            </table>
        </div>
    );
}

const A = ({ href, children }: { href: string; children: ReactNode }) => <Link className="font-semibold text-blue-700 underline" href={href}>{children}</Link>;
const H = ({ children }: { children: ReactNode }) => <h2 className="text-2xl font-bold">{children}</h2>;
const Note = ({ children }: { children: ReactNode }) => <p className="text-sm text-slate-600">{children}</p>;
const FORMULA = <strong>P &times; r &divide; (1 &minus; (1 + r)<sup>&minus;n</sup>)</strong>;

function Amortization() {
    const monthly = pay(300000, 6.5, 360);
    let balance = 300000;
    const rows: (string | number)[][] = [];
    for (let m = 1; m <= 360; m++) {
        const interest = balance * 0.065 / 12;
        const principal = monthly - interest;
        balance = Math.max(0, balance - principal);
        if ([1, 2, 3, 12, 60, 120, 240, 360].includes(m)) rows.push([m, usd(interest), usd(principal), usd(balance)]);
    }
    return <>
        <H>How does a loan amortization calculator work?</H>
        <p><strong>Amortization</strong> splits each fixed payment into interest and principal. Interest for a month is the balance multiplied by the annual rate divided by 12; the rest of the payment reduces the balance. The payment itself is {FORMULA}, where P is the loan amount, r is the monthly rate and n is the number of payments.</p>
        <H>Amortization schedule example: $300,000 at 6.5% for 30 years</H>
        <p>The monthly principal and interest payment is about <strong>{usd(monthly)}</strong>, and total interest over 360 payments is about <strong>{usd(monthly * 360 - 300000)}</strong>.</p>
        <Table head={['Month', 'Interest', 'Principal', 'Balance']} rows={rows} />
        <Note>Illustrative fixed-rate loan without taxes, insurance or extra payments. The same method applies to other fixed-rate installment loans. To test extra principal, use the <A href="/calculators/mortgage-payoff">mortgage payoff calculator</A>; for taxes and insurance, use the <A href="/calculators/mortgage-calculator">mortgage calculator</A>.</Note>
    </>;
}

function Affordability() {
    return <>
        <H>How do you calculate mortgage affordability?</H>
        <p>Start with gross monthly income, then set a monthly housing budget that leaves room for your other debts. A common planning scenario uses <strong>28% of gross income for housing</strong> and <strong>36% for all debt</strong>; use the lower of the two housing amounts. These are planning references, not approval limits.</p>
        <p>For example, with $8,000 gross monthly income and $600 of other debt payments, 28% allows $2,240 for housing, while 36% allows $2,880 minus $600, or $2,280. The planning budget is the lower figure, $2,240.</p>
        <H>Monthly housing budget by income</H>
        <p>In the table, 28% is the housing amount, 36% is the all-debt amount and the last column is what remains for housing under 36% (capped at 28%) with $600 of other debt.</p>
        <Table head={['Income', '28%', '36%', 'With $600 debt']} rows={[4000, 6000, 8000, 10000, 12000].map(i => [usd(i), usd(i * 0.28), usd(i * 0.36), usd(Math.min(i * 0.28, i * 0.36 - 600))])} />
        <H>Does an FHA or VA loan change how much house you can afford?</H>
        <p>Program rules differ on down payment, mortgage insurance or funding fees, and how ratios are reviewed, so the same income can produce a different payment. Compare your own figures in the <A href="/calculators/fha">FHA calculator</A> and <A href="/calculators/va">VA calculator</A>, then ask a lender which limits apply to you.</p>
        <Note>The housing budget must cover principal, interest, property tax, homeowners insurance, mortgage insurance and HOA dues. Check your ratio with the <A href="/calculators/dti">debt-to-income calculator</A> and keep cash for <A href="/calculators/closing-costs">closing costs</A>. See also <A href="/blog/how-much-house-can-i-afford-2026">how much house can I afford</A>.</Note>
    </>;
}

function Dti() {
    return <>
        <H>How do you calculate your debt-to-income ratio?</H>
        <p><strong>Debt-to-income (DTI) ratio</strong> is total monthly debt payments divided by gross monthly income, multiplied by 100. For example, $2,000 of monthly debt on $6,000 gross income is a DTI of 33.3%.</p>
        <p><strong>Front-end DTI</strong> counts housing costs only. <strong>Back-end DTI</strong> counts housing plus other required debt payments such as car, student loan and card minimums. Everyday costs such as groceries and utilities are not debt payments.</p>
        <H>Monthly debt at different DTI levels</H>
        <Table head={['Gross monthly', '28% DTI', '36% DTI', '43% DTI']} rows={[4000, 5000, 6000, 8000, 10000].map(i => [usd(i), usd(i * 0.28), usd(i * 0.36), usd(i * 0.43)])} />
        <H>How can you lower your debt-to-income ratio?</H>
        <ul className="list-disc space-y-1 pl-5"><li>Pay off a debt with a large monthly payment relative to its balance, if cash reserves allow.</li><li>Avoid taking new loans or opening new financed purchases before a mortgage application.</li><li>Add documented income; ask the lender which income types it can count.</li><li>Ask about a longer term only after comparing the extra total interest.</li></ul>
        <Note>These levels are reference points. Lenders and loan programs set their own limits, and 43% is not a universal mortgage maximum. Read <A href="/blog/front-end-vs-back-end-dti-2026">front-end vs back-end DTI</A> or estimate a price range with the <A href="/calculators/affordability">home affordability calculator</A>.</Note>
    </>;
}

function PersonalLoan() {
    return <>
        <H>How is a personal loan payment calculated?</H>
        <p>A fixed-rate personal loan payment is {FORMULA}, where P is the amount borrowed, r is the annual rate divided by 12 and n is the number of months. For example, $10,000 at 12% for 36 months is about <strong>{usd(pay(10000, 12, 36))} a month</strong>, with about {usd(pay(10000, 12, 36) * 36 - 10000)} of interest.</p>
        <H>Personal loan payment table: 36 months</H>
        <Table head={['Amount', '8%', '12%', '18%', '24%']} rows={[5000, 10000, 15000, 20000, 30000].map(p => [usd(p), ...[8, 12, 18, 24].map(a => usd(pay(p, a, 36)))])} />
        <H>What is the difference between interest rate and APR?</H>
        <p>The interest rate prices the borrowed balance. <strong>APR</strong> also reflects certain fees, such as an origination fee. If a 5% fee is taken from a $10,000 loan, you receive $9,500 but repay the full $10,000 plus interest, so compare APR and the cash you actually receive.</p>
        <H>What fees and alternatives should you compare?</H>
        <ul className="list-disc space-y-1 pl-5"><li>Origination fee: may be taken from the money you receive.</li><li>Late payment and returned payment fees: listed in the loan agreement.</li><li>Prepayment terms: check whether paying early has any charge.</li><li>Alternatives: savings, a lower-rate balance transfer with its fee and end date, or a payment plan with the biller.</li></ul>
        <Note>Rates are examples, not offers. Read about <A href="/blog/personal-loan-apr-origination-fees-2026">APR and origination fees</A> and compare <A href="/blog/personal-loan-36-vs-60-months">36 and 60 month terms</A>.</Note>
    </>;
}

function Heloc() {
    return <>
        <H>HELOC or home equity loan: which payment are you calculating?</H>
        <Table head={['Feature', 'HELOC', 'Home equity loan']} rows={[['Money', 'Draw as needed', 'One lump sum'], ['Rate', 'Usually variable', 'Usually fixed'], ['Payment', 'Can change', 'Usually level']]} />
        <H>Home equity loan payment table</H>
        <p>For a fixed-rate home equity loan, the payment repays principal and interest over the term. For example, $50,000 at 8.5% for 10 years is about <strong>{usd(pay(50000, 8.5, 120))} a month</strong>.</p>
        <Table head={['Amount at 8.5%', '5 years', '10 years', '15 years', '20 years']} rows={[25000, 50000, 75000, 100000].map(p => [usd(p), ...[60, 120, 180, 240].map(n => usd(pay(p, 8.5, n)))])} />
        <H>How much home equity can you borrow?</H>
        <p>Lenders limit the <strong>combined loan-to-value</strong>: your mortgage plus the new borrowing, divided by the home value. For example, at an 80% limit, a $400,000 home with a $250,000 mortgage leaves up to $320,000 minus $250,000, or $70,000. Your lender sets the actual limit, and income and credit also apply.</p>
        <H>What does home equity borrowing cost, and what is the risk?</H>
        <ul className="list-disc space-y-1 pl-5"><li>Possible costs include appraisal, origination, title, recording and annual or early-closure fees.</li><li>Ask for the rate, APR, fees and, for a HELOC, the index, margin, caps and repayment period in writing.</li><li><strong>Your home secures the debt.</strong> Missed payments can put it at risk.</li></ul>
        <Note>The 8.5% rate is an example, not an offer, and fees are excluded. Compare <A href="/blog/heloc-vs-home-equity-loan-2026">HELOC and home equity loan</A> differences and see how a <A href="/blog/heloc-payment-rate-increase">rate increase changes a HELOC payment</A>.</Note>
    </>;
}

function StudentLoan() {
    return <>
        <H>How do you calculate a student loan payment?</H>
        <p>On a fixed-payment plan, the monthly amount is {FORMULA}, where P is the balance, r is the annual rate divided by 12 and n is the number of months. For example, $30,000 at 6.5% over 10 years is about <strong>{usd(pay(30000, 6.5, 120))} a month</strong>.</p>
        <H>Student loan payment table: 10-year repayment</H>
        <Table head={['Balance', '5%', '6.5%', '8%', '9%']} rows={[10000, 20000, 30000, 50000, 80000].map(p => [usd(p), ...[5, 6.5, 8, 9].map(a => usd(pay(p, a, 120)))])} />
        <H>How much interest does a student loan add each day?</H>
        <p>A simple daily estimate is the balance multiplied by the annual rate, divided by 365.</p>
        <Table head={['Balance at 6.5%', 'Per day', 'Per 30 days']} rows={[10000, 30000, 50000].map(p => [usd(p), '$' + (p * 0.065 / 365).toFixed(2), '$' + (p * 0.065 / 365 * 30).toFixed(2)])} />
        <H>Do federal and private student loans calculate the same way?</H>
        <p>A fixed-payment estimate works for either type when you know the balance, rate and term. Federal loans can also offer income-driven plans, deferment and forgiveness programs with their own rules, while private loan terms come from your contract. Check those benefits before refinancing federal loans into a private loan.</p>
        <Note>Income-driven plans calculate payments from income and household details, not this formula. See <A href="/blog/student-loan-rap-vs-tiered-standard-2026">RAP and Tiered Standard plans</A>, <A href="/blog/student-loan-idr-recertification-2026">income-driven recertification</A> and the <A href="/blog/student-loan-auto-pay-deadline-december-31">auto pay discount deadline</A>.</Note>
    </>;
}

function payoff(principal: number, apr: number, months: number, extra: number, lump = 0) {
    const pmt = pay(principal, apr, months);
    const r = apr / 1200;
    let b = principal - lump, n = 0, interest = 0;
    while (b > 0.005 && n < months + 1) { const i = b * r; interest += i; b = b + i - (pmt + extra); n++; }
    return { months: n, interest };
}
const yrs = (m: number) => `${Math.floor(m / 12)} yr ${m % 12} mo`;

function MortgagePayoff() {
    const base = pay(300000, 7, 360);
    const baseInterest = base * 360 - 300000;
    const rows = [100, 200, 300, 500].map(e => { const x = payoff(300000, 7, 360, e); return [`$${e}/month`, yrs(x.months), usd(baseInterest - x.interest)]; });
    const thirteenth = payoff(300000, 7, 360, base / 12);
    const lump = payoff(300000, 7, 360, 0, 10000);
    return <>
        <H>How much does an extra mortgage payment save?</H>
        <p>Extra money sent as <strong>principal</strong> lowers the balance that interest is charged on, so the loan ends sooner and total interest falls. For example, a $300,000 loan at 7% for 30 years has a principal and interest payment of about <strong>{usd(base)}</strong> and about {usd(baseInterest)} of interest if paid as scheduled.</p>
        <Table head={['Extra payment', 'Paid off in', 'Interest saved']} rows={rows} />
        <H>What happens if you make one extra payment a year?</H>
        <p>Adding one-twelfth of the monthly payment each month ({usd(base / 12)}) equals a 13th payment a year. In this example the loan is paid off in about <strong>{yrs(thirteenth.months)}</strong> and saves about <strong>{usd(baseInterest - thirteenth.interest)}</strong> of interest. Two extra payments a year roughly doubles that monthly amount.</p>
        <H>Is a lump sum better than monthly extra payments?</H>
        <p>Money paid earlier saves more interest because it removes balance sooner. A one-time $10,000 principal payment at the start of this loan shortens it to about {yrs(lump.months)} and saves about {usd(baseInterest - lump.interest)}. Run your own balance, rate and timing in the calculator above.</p>
        <H>What to check before paying extra</H>
        <ul className="list-disc space-y-1 pl-5">
            <li>Ask your servicer to apply the money to principal, not to next month&apos;s payment.</li>
            <li>Check your note for any prepayment penalty.</li>
            <li>Keep an emergency fund and pay down higher-rate debt first.</li>
        </ul>
        <Note>Illustrative fixed-rate loan; taxes, insurance and escrow excluded. Compare with the <A href="/calculators/amortization">amortization calculator</A> and our guide to <A href="/blog/biweekly-mortgage-payments-savings">biweekly mortgage payments</A>.</Note>
    </>;
}

function RentalProperty() {
    return <>
        <H>What numbers does a rental property calculator use?</H>
        <Table head={['Metric', 'Formula']} rows={[
            ['NOI', 'Rent after vacancy minus operating costs'],
            ['Cash flow', 'NOI minus loan payments'],
            ['Cap rate', 'NOI ÷ price'],
            ['Cash-on-cash', 'Cash flow ÷ cash invested'],
            ['1% rule', 'Monthly rent ≥ 1% of price'],
        ]} />
        <p><strong>Net operating income (NOI)</strong> leaves out the mortgage, so <strong>cap rate</strong> compares properties as if bought with cash. <strong>Cash-on-cash return</strong> includes your loan and the cash you put in, such as the down payment, closing costs and repairs. The 1% and 50% rules are quick screens, not a substitute for real expense estimates.</p>
        <Note>See worked examples, including why a mortgage rate above the cap rate can lower your return, in <A href="/blog/rental-property-cap-rate-cash-on-cash-return">cap rate vs cash-on-cash return</A>. Compare loan options in <A href="/blog/investment-property-mortgage-rates-2026">investment property mortgage rates</A>.</Note>
    </>;
}

function FirePlanner() {
    const ages = [25, 30, 35, 40, 45, 50];
    return <>
        <H>How do you calculate your FIRE number?</H>
        <p>Your <strong>FIRE number</strong> is annual spending in retirement divided by your withdrawal rate. At a 4% withdrawal rate that is <strong>25 times</strong> annual spending; at 3.5%, which some early retirees use for a longer retirement, it is about 28.6 times.</p>
        <Table head={['Annual spending', 'At 4%', 'At 3.5%']} rows={[40000, 60000, 80000, 100000].map(s => [usd(s), usd(s / 0.04), usd(s / 0.035)])} />
        <H>FIRE number by age: how much do you need invested now?</H>
        <p>Age changes how long your money has to grow, not the FIRE number itself. The <strong>Coast FIRE</strong> amount is what you would need invested today to reach the target by a set age without adding more. The table assumes a $1,500,000 target at age 60 and a 5% yearly return after inflation.</p>
        <Table head={['Age now', 'Years to 60', 'Invested now']} rows={ages.map(a => [a, 60 - a, usd(1500000 / Math.pow(1.05, 60 - a))])} />
        <Note>Returns are assumptions, not guarantees, and taxes, fees and health costs change the result. Read about the <A href="/blog/4-percent-rule-safe-withdrawal-rate">4% rule</A> and <A href="/blog/coast-fire-vs-barista-fire-2026">Coast FIRE vs Barista FIRE</A>.</Note>
    </>;
}

function Investment() {
    const fv = (m: number, r: number, y: number) => m * ((Math.pow(1 + r / 1200, y * 12) - 1) / (r / 1200));
    return <>
        <H>How does an investment calculator estimate growth?</H>
        <p>With regular monthly deposits, the future value is <strong>deposit &times; ((1 + r)<sup>n</sup> &minus; 1) &divide; r</strong>, where r is the yearly return divided by 12 and n is the number of months. For example, $500 a month for 20 years at 6% grows to about <strong>{usd(fv(500, 6, 20))}</strong>, from {usd(500 * 240)} of deposits.</p>
        <H>How much could $500 a month grow?</H>
        <Table head={['Years', '4%', '6%', '8%']} rows={[10, 20, 30].map(y => [y, ...[4, 6, 8].map(r => usd(fv(500, r, y)))])} />
        <Note>Assumed returns compound monthly and are not guaranteed; fees, taxes and inflation are excluded. Compare <A href="/blog/dividend-vs-growth-investing-2026">dividend and growth investing</A> or see the <A href="/calculators/retirement">retirement calculator</A>.</Note>
    </>;
}

const GUIDES = { amortization: Amortization, affordability: Affordability, dti: Dti, 'personal-loan': PersonalLoan, heloc: Heloc, 'student-loan': StudentLoan, 'mortgage-payoff': MortgagePayoff, 'rental-property': RentalProperty, 'fire-planner': FirePlanner, investment: Investment };

/** Server-rendered, answer-first explanations with worked examples under each calculator. */
export default function CalculatorGuide({ slug }: { slug: keyof typeof GUIDES }) {
    const Guide = GUIDES[slug];
    return <section className="mx-auto my-8 max-w-4xl space-y-4 px-4 text-slate-800" data-guide={slug}><Guide /></section>;
}
