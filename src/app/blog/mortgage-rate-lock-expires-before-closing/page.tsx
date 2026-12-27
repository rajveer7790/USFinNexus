import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import { PMMS } from '@/lib/market-data';

const path = '/blog/mortgage-rate-lock-expires-before-closing';
const url = 'https://usfinnexus.com' + path;
const title = 'Mortgage Rate Lock Expired Before Closing? What to Do';
const description = 'Compare a mortgage rate lock extension with a float-down, relock or new lender, check your closing deadline, and see what each option costs in dollars.';
const image = '/images/mortgage-rate-lock-expires-before-closing.webp';
const alt = 'A model house beside a calendar, watch, and mortgage closing folder';
const cfpbLock = 'https://www.consumerfinance.gov/ask-cfpb/whats-a-lock-in-or-a-rate-lock-en-143/';
const cfpbLoanEstimate = 'https://www.consumerfinance.gov/owning-a-home/loan-estimate/';
const cfpbClosingDisclosure = 'https://www.consumerfinance.gov/ask-cfpb/when-do-i-get-a-closing-disclosure-en-179/';
const cfpbThreeDays = 'https://www.consumerfinance.gov/ask-cfpb/what-should-i-do-if-i-do-not-get-a-closing-disclosure-three-days-before-my-mortgage-closing-en-1911/';
const regZ = 'https://www.consumerfinance.gov/rules-policy/regulations/1026/19/';
const trid = 'https://www.consumerfinance.gov/compliance/compliance-resources/mortgage-resources/tila-respa-integrated-disclosures/tila-respa-integrated-disclosure-faqs/';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  alternates: { canonical: url },
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  openGraph: {
    type: 'article', title, description, url,
    publishedTime: '2026-12-04', modifiedTime: '2026-12-27',
    images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }],
  },
});

const faqs: [string, string][] = [
  ['What happens if my mortgage rate lock expires before closing?', 'Contact your lender at once. Ask whether it can extend or reinstate the lock, what rate, points and credits apply to a new quote, and whether the change affects cash to close or approval. Get every answer in writing before you agree to anything.'],
  ['How much does a rate lock extension cost?', 'It varies by lender, loan program and number of days. Many lenders price it as a percentage of the loan amount or as a rate or points adjustment, and some waive it when the lender caused the delay. Ask for the exact dollar fee and the new expiration date.'],
  ['Can I relock at a lower rate if the market has dropped?', 'Maybe. A lender may offer a float-down, if your lock included one, or a renegotiation, but it is not required to. Ask for the written rate, points and credits for the same loan amount and term, then compare them with your extension quote.'],
  ['Does a new rate lock restart the three-day Closing Disclosure wait?', 'Not always. A new three-business-day wait generally applies if the annual percentage rate becomes inaccurate beyond the federal tolerance, the loan product changes, or a prepayment penalty is added. Ask your lender whether your revised numbers trigger it and what the new closing date would be.'],
  ['Who pays the extension fee if the seller or lender causes the delay?', 'It depends on the contract and the lender. A lender may waive the fee when it caused the delay. A seller may agree to cover it in writing, subject to loan program limits on seller credits. Do not assume anyone else is paying until it is documented.'],
  ['Can I switch lenders if my rate lock is about to expire?', 'You can, but a new lender must start its own disclosures, underwriting and appraisal review, which can take longer than a short extension. Compare new Loan Estimates for the same loan, and ask both lenders for the earliest realistic closing date first.'],
];

const options = [
  { name: 'Extend for 7 days', fee: '0.125% = $450', rate: '7.00% (unchanged)', pi: '$2,395.09', note: 'Cheapest if only a small item is outstanding' },
  { name: 'Extend for 15 days', fee: '0.25% = $900', rate: '7.00% (unchanged)', pi: '$2,395.09', note: 'Covers a likely appraisal or title delay' },
  { name: 'Extend for 30 days', fee: '0.50% = $1,800', rate: '7.00% (unchanged)', pi: '$2,395.09', note: 'Longest cover, highest cost' },
  { name: 'Float down', fee: 'Only if your lock includes it', rate: 'Lender sets a lower rate', pi: 'Depends on the rate', note: 'Usually needs a minimum rate drop' },
  { name: 'Relock new rate', fee: 'Set by lender', rate: 'Today’s pricing', pi: '$2,364.94 at 6.875%; $2,455.83 at 7.25%', note: 'Rate can go either way' },
  { name: 'Switch lenders', fee: 'New fees, new appraisal timing', rate: 'New quote', pi: 'Depends on the quote', note: 'Slowest path to closing' },
];

export default function Page() {
  return <ReviewedGuide title={title} description={description} path={path} published="2026-12-04" modified="2026-12-27"
    image={image} alt={alt} faqs={faqs}
    answer={<>If your mortgage rate lock could expire before closing, ask the lender today for an extension quote and a same-loan relock quote in writing. Compare the dollar fee, the rate, points, credits, cash to close and the date each offer covers. If the lock already expired, ask what pricing is available before you commit to a new closing date.</>}>
    <aside className="my-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 sm:px-5" aria-label="Key takeaways">
      <p className="!my-0"><strong>Key takeaways</strong></p>
      <ul className="!mb-0">
        <li>Find the exact expiration date and time on your lock confirmation, and what event it requires: closing, signing or funding.</li>
        <li>An extension keeps your rate for a fee. A relock uses current pricing, which may be lower or higher.</li>
        <li>Compare the one-time fee with the monthly payment difference, not the rate alone.</li>
        <li>A change in rate, APR or loan terms can mean new disclosures and, sometimes, a new three-day wait.</li>
      </ul>
    </aside>
    <h2>Where do I find my rate lock deadline?</h2>
    <p>Start with your lock confirmation and the first page of your <a href={cfpbLoanEstimate}>Loan Estimate</a>. If the rate is locked, the Loan Estimate shows when the lock ends, and a separate date shows how long the estimated closing costs stay available. Those are different deadlines. Read both, then ask which milestone the lender counts: signing, closing or funding. Funding can fall a business day or more after you sign.</p>
    <p>The <a href={cfpbLock}>Consumer Financial Protection Bureau’s rate lock explainer</a> says a lock protects the quoted rate for a set period, and that the protection depends on closing in time and on the application staying the same. A change in income, debts, property or loan amount can change the terms even while the lock is active. Ask the lender to separate any change caused by your file from any change caused by the expiration itself.</p>
    <p>For context, <a href="https://www.freddiemac.com/pmms">Freddie Mac’s Primary Mortgage Market Survey</a> reported an average 30-year fixed rate of {PMMS.thirtyYear.toFixed(2)}% for the week of {PMMS.label}, versus {PMMS.priorWeek.thirtyYear.toFixed(2)}% the week before. That national average is a headline benchmark, not an offer. Your lender’s relock price depends on your credit, loan type and points.</p>
    <h2>What are my options when the lock is about to expire?</h2>
    <p>You generally have four routes: extend the lock, use a float-down if your lock includes one, relock at current pricing, or move to a different lender. The costs below are hypothetical, so use them as a template for the questions you ask rather than as quotes. Rate lock rules are set by each lender’s policy, not by a single federal price schedule.</p>
    <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
      <table className="my-0 w-full text-sm">
        <caption className="px-3 py-3 text-left">Options on a hypothetical $360,000 30-year fixed loan locked at 7.00%</caption>
        <thead><tr><th scope="col" className="px-3 py-2">Option</th><th scope="col" className="px-3 py-2">Hypothetical cost</th><th scope="col" className="px-3 py-2">Rate</th><th scope="col" className="px-3 py-2">Monthly principal and interest</th><th scope="col" className="px-3 py-2">When it fits</th></tr></thead>
        <tbody>{options.map(o => <tr key={o.name}><th scope="row" className="px-3 py-2">{o.name}</th><td className="px-3 py-2">{o.fee}</td><td className="px-3 py-2">{o.rate}</td><td className="px-3 py-2">{o.pi}</td><td className="px-3 py-2">{o.note}</td></tr>)}</tbody>
      </table>
    </div>
    <p>Notice that an extension changes your cash, not your payment, while a relock changes the payment and may change points. Neither is better by default. Which one wins depends on how many days you need and how the lender prices them. Our <Link href="/blog/mortgage-rate-lock-before-fed-meeting-2026">guide to locking before a Fed meeting</Link> covers how long a lock should run in the first place, and the <Link href="/blog/loan-estimate-comparison-checklist-2026">Loan Estimate comparison checklist</Link> shows which lines to compare when quotes differ.</p>
    <h2>How do I work out what an extension costs?</h2>
    <p>Ask for the fee as a dollar amount and as a percentage of the loan, then check the arithmetic yourself. Suppose a lender prices a hypothetical 7-day extension at 0.125% of a $360,000 loan, a 15-day extension at 0.25% and a 30-day extension at 0.50%. The fee is the loan amount times the percentage.</p>
    <ul>
      <li>7 days: $360,000 × 0.00125 = <strong>$450</strong></li>
      <li>15 days: $360,000 × 0.0025 = <strong>$900</strong></li>
      <li>30 days: $360,000 × 0.005 = <strong>$1,800</strong></li>
    </ul>
    <p>Now compare the 15-day extension with relocking at a hypothetical 7.25%. At 7.00%, principal and interest on $360,000 over 30 years is $2,395.09. At 7.25% it is $2,455.83, or $60.74 more each month. The $900 fee equals about 14.8 months of that difference ($900 ÷ $60.74). If you expected to keep the loan longer than that and the relock rate were really 7.25%, paying for the extension would likely cost less over time. If the market rate has fallen to 6.875%, the payment is $2,364.94, or $30.15 less each month, and relocking would beat even a free extension on payment alone. These rates are examples, not forecasts.</p>
    <p>This is a first screen. The loan balance also differs if the lender finances a fee, and a lower rate bought with points changes the cash due at closing. Run both payments through the <Link href="/calculators/mortgage-calculator">mortgage calculator</Link> with the same loan amount and term, and add taxes, insurance and any mortgage insurance separately. If the numbers do not match your paperwork, read our guide to <Link href="/blog/lender-quote-vs-online-calculator">comparing a lender quote with a calculator estimate</Link>.</p>
    <h2>Is a float-down or switching lenders worth it?</h2>
    <p>A float-down lets you take a lower rate if the market drops after you lock, usually for a fee or a slightly higher starting rate, and often only if the drop passes a minimum set by the lender. Ask for the trigger, the cost and whether it can be used after an extension. If your lock has no float-down, the lender is not obligated to give you the lower rate. Some will renegotiate when you are likely to go elsewhere, but that is the lender’s choice.</p>
    <p>Switching lenders is the slowest option. The new lender must issue its own Loan Estimate, collect documents, order or accept an appraisal and underwrite the file, and your closing date may slip well past the old lock. It makes sense mainly when the quote difference is large and the contract deadline allows for it. If you consider it, use our <Link href="/blog/loan-estimate-comparison-checklist-2026">Loan Estimate comparison checklist</Link> to compare the same loan amount, term, points and credits side by side, and ask both lenders for a realistic closing date in writing.</p>
    <h2>Does changing the rate trigger new disclosures or a new three-day wait?</h2>
    <p>It can. Lenders can issue a revised Loan Estimate when a lock is made or extended, and the Closing Disclosure must reach you at least three business days before closing under <a href={regZ}>Regulation Z § 1026.19</a>. The <a href={cfpbClosingDisclosure}>CFPB’s Closing Disclosure guidance</a> and its <a href={cfpbThreeDays}>page on what to do if you do not receive it three days ahead</a> explain the waiting period. A new three-day wait generally applies if the annual percentage rate becomes inaccurate beyond the tolerance, the loan product changes, or a prepayment penalty is added. A smaller change, such as a minor fee correction, may only need a corrected disclosure at or before closing. The <a href={trid}>CFPB’s TILA-RESPA integrated disclosure FAQs</a> list the details.</p>
    <p>That matters because a relock that moves the rate enough can push your closing date back by days, which can in turn expire the new lock. Ask your loan officer whether the new numbers restart the clock before you accept. Our <Link href="/blog/closing-disclosure-three-day-rule-2026">three-day Closing Disclosure rule guide</Link> walks through which changes reset it.</p>
    <h2>Who pays if the delay is not my fault?</h2>
    <p>Sometimes nobody has to, but you should ask. Some lenders waive or reduce the extension fee when their own processing caused the delay. If a seller’s repairs, a title problem or an appraisal issue caused it, the purchase contract may let the seller pay or credit part of the cost, within the limits of your loan program. Whatever is agreed should appear in writing and on your final disclosures. Until it is confirmed, budget as if you will pay the fee yourself.</p>
    <p>Send your lender a short note with the facts: “Please confirm my lock expiration date, time and time zone, the milestone it requires, the price of 7-, 15- and 30-day extensions, and any available relock terms for the same loan, with the latest time I can accept each.” Keep the reply with your closing file.</p>
    <h2>What if the closing date moves again?</h2>
    <p>Find out what is still outstanding, who owns it and when it should clear. An appraisal correction and a seller signature need different follow-up. If the new date is uncertain, ask for prices on two plausible extension lengths and whether a shorter extension could leave you facing a second fee. Also check the financing and closing deadlines in your purchase contract, and ask your agent or attorney how a delay affects them. The lender’s lock and the seller’s agreement to move the closing date are separate conversations.</p>
    <p>Finally, keep cash for the unexpected. An extension fee is a closing cost you may not have planned for, so check your reserves against the cash-to-close figure on your latest disclosure before you agree to anything.</p>
  </ReviewedGuide>;
}
