import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/form-1098-mortgage-interest-statement-mismatch-2026';
const url = 'https://usfinnexus.com' + path;
const title = 'Form 1098 Doesn’t Match What I Paid: How to Reconcile';
const description = 'Your Form 1098 interest is lower than your payments? Learn what Box 1 includes, why escrow, points and a closing differ, and how to file with the right number.';
const image = '/images/form-1098-mortgage-interest-statement-mismatch-2026.webp';
const alt = 'Two mortgage statement worksheets beside a magnifying glass';
const i1098 = 'https://www.irs.gov/instructions/i1098';
const pub936 = 'https://www.irs.gov/publications/p936';
const pub523 = 'https://www.irs.gov/pub/irs-pdf/p523.pdf';
const tc505 = 'https://www.irs.gov/taxtopics/tc505';
const schedA = 'https://www.irs.gov/instructions/i1040sca';
const tc503 = 'https://www.irs.gov/taxtopics/tc503';
const cfpbEscrow = 'https://www.consumerfinance.gov/owning-a-home/';
const cfpbCd = 'https://www.consumerfinance.gov/owning-a-home/';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  alternates: { canonical: url },
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  openGraph: {
    type: 'article', title, description, url,
    publishedTime: '2026-12-28', modifiedTime: '2026-12-28',
    images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }],
  },
});

const usd = (n: number) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const payments = 12 * 2410.55;
const escrowPart = 12 * 585;
const interest = 14262.18;
const principal = payments - escrowPart - interest;

const boxes: [string, string, string][] = [
  ['Box 1', 'Mortgage interest received from you during the year', 'Interest only. Not principal, escrow, or points.'],
  ['Box 2', 'Outstanding mortgage principal', 'Generally the January 1 balance, or the balance at origination or acquisition if it occurred during the year.'],
  ['Box 3', 'Mortgage origination date', 'Helps decide which debt-limit rule applies.'],
  ['Box 4', 'Refund or credit of interest overpaid in a prior year', 'Some of the refund may be taxable if the earlier deduction reduced your tax. Check Publication 936.'],
  ['Box 5', 'Qualified mortgage insurance premiums', 'Check the 2026 Schedule A instructions for whether, and how much, you can deduct.'],
  ['Box 6', 'Points paid on a purchase', 'Points on your home purchase may be deductible in the year paid. Check Publication 936.'],
  ['Box 10', 'Other, such as real estate taxes paid from escrow', 'Lenders may report it here, but verify with your own tax bill.'],
];

const faqs: [string, string][] = [
  ['Why is the interest on my Form 1098 lower than what I paid?', 'Your payment is not all interest. It is split among interest, principal, escrow for taxes and insurance, and sometimes fees. Form 1098 Box 1 reports only the interest the lender received during the calendar year. Multiply your monthly payment by twelve and you will overshoot the box.'],
  ['Which number do I use if my Form 1098 is wrong?', 'Use the correct amount, and keep proof. If your own statements show different interest, ask the servicer for a corrected Form 1098 first. If it cannot be fixed before you file, report the correct figure on Schedule A and keep the paperwork that explains the difference.'],
  ['Where are my points and closing costs on Form 1098?', 'Box 6 reports certain points on a purchase of a principal residence, including qualifying seller-paid points. Compare it with your Closing Disclosure. Check whether each charge is deductible under Publication 936 before claiming it.'],
  ['Can Box 1 include interest I cannot deduct for 2026?', 'Yes. It can include prepaid interest attributable to January 2027. Subtract that portion when working out the 2026 deduction. Keep the payment and allocation records for your 2027 return.'],
  ['Does Form 1098 include property taxes?', 'Not in Box 1. Some servicers report real estate taxes paid from escrow in Box 10, but your deduction depends on taxes actually assessed and paid, not the escrow deposits. Use the tax bill and your servicer’s annual escrow statement, then check the state and local tax cap.'],
  ['When should I receive my 2026 Form 1098?', 'The general deadline for lenders to furnish the form is Monday, February 1, 2027, because January 31 falls on a Sunday. Delivery can take longer if the lender mails it. Check your servicer’s online tax documents for a copy.'],
  ['What if I paid interest on a loan that did not send a Form 1098?', 'A lender must file the form only when it receives $600 or more of interest during the year. Interest below that threshold may still be deductible if you itemize and the loan qualifies, so use your own statements and keep them with your records.'],
];

export default function Page() {
  return <ReviewedGuide title={title} description={description} path={path} published="2026-12-28" modified="2026-12-28"
    image={image} alt={alt} faqs={faqs}
    answer={<>Start with the interest lines on your mortgage statements. Box 1 excludes principal and escrow and can include certain prepaid interest. Compare it with your payment history and the dates each interest charge covers. Ask the servicer to explain a gap before deciding whether you need a corrected form.</>}>
    <aside className="my-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 sm:px-5" aria-label="Key takeaways">
      <p className="!my-0"><strong>Key takeaways</strong></p>
      <ul className="!mb-0">
        <li>Box 1 is interest the lender received during the calendar year, not your total payments.</li>
        <li>Points, mortgage insurance and escrowed taxes appear in different boxes or not at all.</li>
        <li>The year you buy, closing documents and Form 1098 often disagree for legitimate reasons.</li>
        <li>Ask for a corrected form when your statements show a real error, and keep the evidence.</li>
      </ul>
    </aside>
    <h2>What does Form 1098 actually report?</h2>
    <p>The IRS <a href={i1098}>instructions for Form 1098</a> tell lenders to report mortgage interest of $600 or more received during the year on each mortgage, with points, mortgage insurance premiums and other items in separate boxes. Seller-paid interest on a buyer’s mortgage is not included in Box 1. The form you receive is a summary of what the lender recorded, so mistakes are possible, but mismatches usually come from differences in definition, not errors.</p>
    <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
      <table className="my-0 w-full text-sm">
        <caption className="px-3 py-3 text-left">The main boxes on Form 1098 and how to use them</caption>
        <thead><tr><th scope="col" className="px-3 py-2">Box</th><th scope="col" className="px-3 py-2">What it reports</th><th scope="col" className="px-3 py-2">What to remember</th></tr></thead>
        <tbody>{boxes.map(([b, w, n]) => <tr key={b}><th scope="row" className="px-3 py-2">{b}</th><td className="px-3 py-2">{w}</td><td className="px-3 py-2">{n}</td></tr>)}</tbody>
      </table>
    </div>
    <p>For tax year 2026, the IRS says in <a href={pub523}>Publication 523</a> that the itemized deduction for qualified mortgage insurance premiums is back. Check Box 5 and your own records separately from Box 1. Use the 2026 Schedule A instructions to see whether you qualify and how much to claim on line 8d.</p>
    <p>Whatever the form says, the deduction itself follows <a href={pub936}>Publication 936</a> and the <a href={schedA}>Schedule A instructions</a>. The form is evidence, not the rule. See our <Link href="/blog/mortgage-interest-tax-deduction-2026">mortgage interest deduction guide</Link> for who qualifies to itemize it.</p>
    <h2>Why is Box 1 lower than 12 monthly payments?</h2>
    <p>Because your payment is a bundle. A typical payment pays principal and interest, then adds an escrow deposit for property taxes and homeowners insurance. Only the interest piece goes in Box 1. Here is a hypothetical year with a payment of $2,410.55 a month, including $585 of escrow:</p>
    <ul>
      <li>Total paid: 12 × $2,410.55 = <strong>{usd(payments)}</strong></li>
      <li>Escrow deposits: 12 × $585 = <strong>{usd(escrowPart)}</strong></li>
      <li>Interest per the servicer’s year-end statement: <strong>{usd(interest)}</strong></li>
      <li>Principal paid: {usd(payments)} − {usd(escrowPart)} − {usd(interest)} = <strong>{usd(principal)}</strong></li>
    </ul>
    <p>The borrower in this example sees a Box 1 of {usd(interest)}, about half of the payments, and that is correct. The principal is not deductible. Escrow deposits are not deductible either. The <a href={cfpbEscrow}>CFPB’s home-buying guides</a> shows where those deposits go. If you want to check the split yourself, the <Link href="/calculators/amortization">amortization calculator</Link> lists interest month by month, and our <Link href="/blog/mortgage-amortization-schedule-guide">amortization schedule guide</Link> explains how to read it.</p>
    <h2>What if you bought or refinanced in 2026?</h2>
    <p>A purchase or refinance year is where mismatches multiply. You may receive more than one Form 1098, one from the old servicer and one from the new one. Each reports only the interest it received. Check that the amounts cover separate payments before adding them. The <a href={cfpbCd}>Closing Disclosure</a> may list interest paid at closing for a specific period. Compare that line with Box 1 and the payment history to avoid counting it twice. If the closing interest is missing from Box 1, use Publication 936 and the Schedule A instructions to determine what qualifies and how to report it.</p>
    <p>Points deserve a separate check. Points paid on your purchase can be reported in Box 6, but if the seller paid them or the form leaves them out, look at the closing statement and the rules in Publication 936 before deducting. Refinance points are usually spread over the life of the new loan. Our <Link href="/blog/mortgage-payoff-statement-escrow-refund-2026">payoff statement and escrow refund guide</Link> explains the final-month interest on a loan you paid off.</p>
    <h3>What if Box 1 includes interest for January 2027?</h3>
    <p>Suppose your 2026 Form 1098 shows $8,400 in Box 1. The servicer confirms that $240 was paid in December for interest that accrued in January 2027. Start with $8,160 for 2026, then apply the usual deduction limits. Keep a record of the $240 for 2027 and check the next form before adding it so you claim it only once. If the $240 instead covered December 2026, the January due date alone would give you no reason to subtract it.</p>
    <h2>How do you reconcile your records, step by step?</h2>
    <ol>
      <li><strong>Gather the December statement.</strong> It normally shows year-to-date interest paid. Compare it with Box 1.</li>
      <li><strong>Sum the interest recorded as paid.</strong> If you sent the January 1 installment early, identify the interest it paid and the dates that interest covers. Keep principal and escrow out of the total.</li>
      <li><strong>Separate the reporting year from the deduction year.</strong> A lender may include December payments of interest that accrues in full by January 15 in the prior year’s Box 1. Under <a href={pub936}>Publication 936</a>, subtract any part attributable to January 2027 when working out your 2026 deduction. See our guide on <Link href="/blog/pay-january-mortgage-payment-in-december-tax-deduction-2026">paying the January mortgage payment in December</Link>.</li>
      <li><strong>Separate points, mortgage insurance and taxes.</strong> Match each to Box 6, Box 5 and your tax bill, not to Box 1.</li>
      <li><strong>Ask for a corrected form if the gap is a servicer error.</strong> Use a written request and keep a copy. If the servicer made a mistake, our <Link href="/blog/mortgage-servicer-error-letter">mortgage servicer error letter guide</Link> shows how to write the notice.</li>
      <li><strong>File with the correct figure.</strong> Keep a short note that explains the difference between the form and your return.</li>
    </ol>
    <h2>What if two borrowers or a second home are involved?</h2>
    <p>If you share a mortgage with someone who is not your spouse, only the person named as payer of record may receive the form. Each borrower can deduct only the interest they actually paid, within limits, as <a href={pub936}>Publication 936</a> explains. Keep proof of who paid. For a second home, the same rules apply, but the combined debt limit covers both homes. HELOC interest is deductible only when the borrowed money was used to buy, build or improve the home. Our <Link href="/blog/heloc-interest-tax-deductible-2026">HELOC interest deduction guide</Link> has the details.</p>
    <p>Property tax is also a common source of confusion. <a href={tc503}>Tax Topic 503</a> says deductible taxes are those imposed and paid in the year, so the escrow deposits on your statement are not the same thing. Use the servicer’s annual escrow disclosure and the county bill, and see the <Link href="/blog/salt-deduction-limit-2026">SALT deduction limit guide</Link> for the cap.</p>
    <h2>When should you ask a tax professional?</h2>
    <p>Get help if the numbers still differ by a material amount after reconciling, if you split a loan with a non-spouse, if you used part of a home for business or rent, or if you bought during the year and have multiple servicers. A short consult usually costs less than amending a return. Also check the <a href={tc505}>Tax Topic 505</a> overview for the types of interest you cannot deduct.</p>
  </ReviewedGuide>;
}
