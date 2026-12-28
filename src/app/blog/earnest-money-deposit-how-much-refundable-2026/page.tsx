import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/earnest-money-deposit-how-much-refundable-2026';
const url = 'https://usfinnexus.com' + path;
const title = 'Earnest Money Deposit: How Much and Is It Refundable?';
const description = 'How much earnest money should you offer, when is it refundable and how does it count at closing? See examples, contingencies and what lenders verify.';
const image = '/images/earnest-money-deposit-how-much-refundable-2026.webp';
const alt = 'Purchase contract, pen and house keys on a table beside a calculator';
const cfpb = 'https://www.consumerfinance.gov/owning-a-home/';
const fanniePath = 'https://selling-guide.fanniemae.com/';
const hud4000 = 'https://www.hud.gov/program_offices/housing/sfh/handbook_4000-1';
const hudBuy = 'https://www.hud.gov/buying';
const ftcWire = 'https://consumer.ftc.gov/';
const fbiIc3 = 'https://www.ic3.gov/';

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

const usd = (n: number) => '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 });
const price = 400000;
const pcts = [0.01, 0.02, 0.03];
const downPct = 0.05;
const cash = price * downPct;

const faqs: [string, string][] = [
  ['How much earnest money should I put down?', 'No federal rule sets an amount. Amounts are negotiated and often expressed as a percentage of the price, commonly in the low single digits, but local customs and competition decide. A larger deposit can strengthen an offer, while a smaller one limits your risk. Ask your agent what is normal in your market.'],
  ['Is earnest money refundable?', 'It depends on your contract. You typically get it back if you cancel under a valid contingency within its deadline, such as inspection, financing or appraisal. Miss the deadline or back out without a contractual reason, and the seller may be entitled to keep it. Read the contract and the dates.'],
  ['Does earnest money count toward my down payment?', 'Usually yes. It is credited to you at closing and applied toward your down payment or closing costs. It is not an extra fee on top. Your Closing Disclosure should show it as a credit, so compare it with your contract before closing.'],
  ['Who holds the earnest money?', 'Typically a neutral third party such as a title company, escrow company or the listing brokerage’s trust account, depending on state practice. It should not go to the seller directly. Confirm who holds it and get a written receipt.'],
  ['Does my lender need to verify my earnest money?', 'Often, yes. Lenders document where large deposits came from. If the money clears your account, the bank statement usually serves as proof. Cash, gifts or transfers from several accounts can require extra paperwork, so keep every record.'],
  ['What is the biggest earnest money mistake?', 'Wiring money to the wrong place. Fraudsters impersonate title companies and send changed wire instructions. Call a phone number you already trust, not one in an email, before you send funds, and confirm receipt.'],
];

export default function Page() {
  return <ReviewedGuide title={title} description={description} path={path} published="2026-12-28" modified="2026-12-28"
    image={image} alt={alt} faqs={faqs}
    answer={<>Earnest money is a good-faith deposit you give with a purchase offer, held by a neutral third party and credited to you at closing. No federal rule sets the amount, so it is negotiated, often a small percentage of the price. It is generally refundable only when you cancel under a contract contingency before its deadline.</>}>
    <aside className="my-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 sm:px-5" aria-label="Key takeaways">
      <p className="!my-0"><strong>Key takeaways</strong></p>
      <ul className="!mb-0">
        <li>Earnest money is part of your cash to close, not an extra cost.</li>
        <li>The amount is negotiated. Local practice, competition and risk tolerance decide it.</li>
        <li>Your contingencies and their deadlines decide whether you can get it back.</li>
        <li>Keep a paper trail. Lenders verify where the money came from.</li>
      </ul>
    </aside>
    <h2>What is an earnest money deposit?</h2>
    <p>An earnest money deposit shows a seller that you are serious. You deliver it soon after the seller accepts your offer, and it sits with a neutral holder until closing. At closing it is credited to you. The <a href={cfpb}>Consumer Financial Protection Bureau’s home-buying resources</a> walk through the overall process of making an offer, getting a loan and closing, and the same pages explain the documents that show your cash to close. The deposit differs from your down payment, which is a percentage of the price paid at closing, and from closing costs, which are fees. The deposit is credited toward those amounts.</p>
    <h2>How much earnest money do you need?</h2>
    <p>There is no federal minimum or maximum. The amount is a term of your contract. It is commonly set as a small percentage of the purchase price, and in a hot market buyers sometimes offer more to stand out. The table shows what 1%, 2% and 3% would be on a hypothetical $400,000 purchase, with a 5% down payment of {usd(cash)} for reference. These are illustrations of arithmetic, not recommendations or market averages.</p>
    <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
      <table className="my-0 w-full text-sm">
        <caption className="px-3 py-3 text-left">Earnest money on a {usd(price)} purchase and how much of the down payment it covers</caption>
        <thead><tr><th scope="col" className="px-3 py-2">Deposit</th><th scope="col" className="px-3 py-2">Amount</th><th scope="col" className="px-3 py-2">Share of a {usd(cash)} down payment</th><th scope="col" className="px-3 py-2">Cash still due at closing for the down payment</th></tr></thead>
        <tbody>{pcts.map(p => { const d = price * p; return <tr key={p}><th scope="row" className="px-3 py-2">{(p * 100).toFixed(0)}%</th><td className="px-3 py-2">{usd(d)}</td><td className="px-3 py-2">{((d / cash) * 100).toFixed(0)}%</td><td className="px-3 py-2">{usd(cash - d)}</td></tr>; })}</tbody>
      </table>
    </div>
    <p>The arithmetic: 1% of {usd(price)} is {usd(price * 0.01)}, which is {((price * 0.01 / cash) * 100).toFixed(0)}% of the {usd(cash)} down payment, leaving {usd(cash - price * 0.01)} to bring at closing. The deposit does not reduce what you owe. It only moves part of your cash forward. To size the full picture, use our <Link href="/calculators/down-payment">down payment calculator</Link> and <Link href="/calculators/closing-costs">closing costs calculator</Link>.</p>
    <h2>When is earnest money refundable?</h2>
    <p>Refundability comes from the contract, not from a law that applies to everyone. State forms differ, so treat the following as the common pattern and read your own contract and addendums.</p>
    <ul>
      <li><strong>Inspection contingency.</strong> You can usually cancel and recover the deposit if you object to inspection results within the stated number of days.</li>
      <li><strong>Financing contingency.</strong> If the loan is denied despite a good-faith effort, you can usually cancel before the deadline and get the deposit back.</li>
      <li><strong>Appraisal contingency.</strong> If the home appraises below the price and you cannot negotiate, the contract may let you cancel. Read our guide on a <Link href="/blog/appraisal-contingency-low-appraisal">low appraisal and the appraisal contingency</Link>.</li>
      <li><strong>Title or seller default.</strong> If the seller cannot deliver clear title or breaks the contract, you typically recover the deposit.</li>
      <li><strong>Buyer default.</strong> If you walk away without a contractual reason, or miss a deadline, the seller may be entitled to keep the money.</li>
    </ul>
    <p>The most common loss comes from a missed date. Put every contingency deadline in your calendar the day you sign, and send any notice in writing, in the way your contract requires. Disputes over who gets the deposit often require both sides’ written release, so the money can stay held up for weeks. If you are weighing a waiver of contingencies to win a bid, remember that you are giving up the protections that make the deposit refundable.</p>
    <h2>How do lenders treat earnest money?</h2>
    <p>Lenders want to know that your cash came from an acceptable source. Fannie Mae’s <a href={fanniePath}>Selling Guide</a> asks lenders to document large deposits and unusual sources of funds, and the <a href={hud4000}>HUD Handbook 4000.1</a> for FHA loans has similar verification rules for earnest money that is large relative to the price. Exact thresholds change, so rely on your loan officer’s checklist. A deposit that clears from your own checking account is easy to document. A deposit made in cash, or from a gift, takes extra steps. See our guide to <Link href="/blog/gifted-down-payment-rules-documentation">gifted down payment rules and documentation</Link> and the <Link href="/blog/mortgage-cash-reserves-after-closing-2026">cash reserves after closing guide</Link>.</p>
    <p>Your loan type also affects what else you need at the table. Compare the programs in our <Link href="/blog/first-time-homebuyer-programs-grants-2026">first-time home buyer programs guide</Link>, and read the <a href={hudBuy}>HUD buyer resources</a> if you are considering FHA.</p>
    <h2>How should you send the deposit safely?</h2>
    <p>Earnest money is a favorite target for wire fraud, because the amount is large and the timing is predictable. The Federal Trade Commission’s <a href={ftcWire}>advice on closing scams</a> and the FBI’s <a href={fbiIc3}>Internet Crime Complaint Center</a> both describe emails that change wire instructions at the last minute. Before sending funds:</p>
    <ol>
      <li>Get the holder’s name and phone number from the contract or a source you verified, not from an email.</li>
      <li>Call to confirm the instructions, using a number you already trust.</li>
      <li>Send a small test amount only if the holder agrees, then the rest.</li>
      <li>Ask for a written receipt, and save it with your offer documents.</li>
    </ol>
    <p>Our <Link href="/blog/mortgage-closing-wire-fraud-checklist-2026">mortgage closing wire fraud checklist</Link> repeats these steps for closing day.</p>
    <h2>How do you choose the right amount?</h2>
    <p>Start with your reserves. Do not drain the money you need for the down payment, closing costs and an emergency cushion. Then consider your protections. A buyer with strong contingencies can offer a larger deposit with less risk, because the money is refundable if the deal fails for a covered reason. A buyer who waives inspections or financing risks the full amount. Ask your agent for recent norms and compare your plan with the affordability tools in our <Link href="/blog/how-much-house-can-i-afford-2026">how much house can I afford guide</Link>. Educational content cannot replace advice from a licensed agent or a real estate attorney in your state.</p>
  </ReviewedGuide>;
}
