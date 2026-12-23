import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import AssumptionCalculator from './AssumptionCalculator';

const path = '/blog/assumable-mortgages-2026-strategy';
const url = `https://usfinnexus.com${path}`;
const title = 'Assumable Mortgage: How It Works and Is It Worth It?';
const description = 'Take over a seller’s low rate with an FHA, VA or USDA loan. Check the equity gap, fees, timing, seller risks and what happens after a death or divorce.';
const image = '/images/assumable-mortgages-2026-strategy.webp';
const alt = 'Example of an equity gap: a 500,000 dollar home price minus a 300,000 dollar loan balance leaves 200,000 dollars to cover';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', title, description, url, publishedTime: '2026-05-26', modifiedTime: '2026-12-23', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['Which mortgages are assumable?', 'FHA, VA and USDA loans can usually be assumed if the buyer is approved. Most conventional loans cannot be assumed in a normal sale, because the lender can demand full payment when the home is sold.'],
  ['Do you have to be a veteran to assume a VA loan?', 'No. A buyer who is not a veteran can assume a VA loan if approved. The catch is for the seller: the VA entitlement used for that loan can stay tied up until it is paid off, unless an eligible veteran buyer substitutes their own.'],
  ['How do you cover the equity gap on an assumable mortgage?', 'With cash, a second mortgage or a deal with the seller. The gap is the price minus the loan balance. A second loan must be allowed by the loan servicer, and its higher rate can wipe out much of the saving.'],
  ['How long does a mortgage assumption take?', 'Plan for longer than a normal purchase. For VA loans, a servicer with authority to decide has 45 days after it gets a complete application, and closing comes after that. Ask your servicer for its current timeline.'],
  ['Can I assume a mortgage after a divorce or death?', 'Often you can keep the loan in place. Federal law stops a lender from demanding full payment when a home passes to a spouse in a divorce, or to a relative after the borrower dies. Ask the servicer how to be added to or approved on the loan.'],
  ['Is the seller off the hook after an assumption?', 'Not automatically. The seller should get a written release of liability. On USDA-guaranteed loans, federal rules say the seller stays personally liable after an approved assumption.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2026-05-26" modified="2026-12-23" image={image} alt={alt} faqs={faqs}
      answer={<>An assumable mortgage lets you <strong>take over the seller&apos;s loan, including its interest rate</strong>. FHA, VA and USDA loans usually qualify. You must be approved by the loan servicer and pay the seller the difference between the price and what they still owe. It is worth it when the rate is much lower than today&apos;s and you can cover that gap.</>}
    >
      <div className="not-prose my-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-slate-900"><p className="font-bold">Key takeaways</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm"><li>The biggest hurdle is the equity gap, not the approval.</li><li>You do not need to be a veteran to assume a VA loan.</li><li>Sellers should not close without a written release of liability.</li><li>Approval is slow. Build extra time into the contract.</li></ul></div>
      <AssumptionCalculator />

      <h2>How does an assumable mortgage work?</h2>
      <ol className="list-decimal pl-5">
        <li><strong>Find out what loan the seller has.</strong> Ask for the loan type, balance, rate and years left.</li>
        <li><strong>Ask the seller&apos;s servicer for its assumption package.</strong> The seller usually has to give permission first.</li>
        <li><strong>Work out the equity gap</strong> and how you will pay it.</li>
        <li><strong>Apply.</strong> The servicer checks your credit and income, much like a normal loan.</li>
        <li><strong>Close.</strong> You take over the loan, pay the seller the gap, and the seller gets a release if the program allows it.</li>
      </ol>

      <h2>Which loans can you assume?</h2>
      <div className="overflow-x-auto"><table className="min-w-[400px] text-sm [&_caption]:text-left [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]"><caption>Assumption rules by loan type</caption><thead><tr><th scope="col">Loan</th><th scope="col">Can a buyer assume it?</th><th scope="col">What to watch</th></tr></thead><tbody>
<tr><th scope="row">FHA</th><td>Yes, after a <a href="https://www.law.cornell.edu/cfr/text/24/203.512">credit check</a></td><td>The home must be your residence. Investors are not approved.</td></tr>
<tr><th scope="row">VA</th><td>Yes, veteran or not</td><td>0.5% funding fee unless exempt. Seller entitlement can stay tied up.</td></tr>
<tr><th scope="row">USDA</th><td>Yes, with <a href="https://www.law.cornell.edu/cfr/text/7/3555.256">USDA approval</a></td><td>Buyer must be eligible, a new guarantee fee applies and the seller stays liable.</td></tr>
<tr><th scope="row">Conventional</th><td>Rarely in a normal sale</td><td>The lender can usually demand full payment. Some family transfers are protected.</td></tr>
</tbody></table></div>

      <h2>What is the equity gap, and how do I pay it?</h2>
      <p>You take over only what the seller still owes. If the price is $500,000 and the balance is $300,000, the other $200,000 has to come from you.</p>
      <p>Say the seller&apos;s rate is 3% with 25 years left, and a new loan costs 6.5%:</p>
      <div className="overflow-x-auto"><table className="min-w-[560px] text-sm [&_caption]:text-left [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]"><caption>Monthly principal and interest on a $500,000 home</caption><thead><tr><th scope="col">Your cash</th><th scope="col">Assume the loan</th><th scope="col">New 30-year loan</th><th scope="col">Difference</th></tr></thead><tbody>
<tr><th scope="row">$200,000</th><td>$1,423</td><td>$1,896</td><td>You save $474</td></tr>
<tr><th scope="row">$100,000, plus a $100,000 second loan at 8.5%</th><td>$2,407</td><td>$2,528</td><td>You save $121</td></tr>
</tbody></table></div>
      <p>The second row shows why many buyers are disappointed. Borrowing the gap at a high rate eats most of the benefit. You also pay the assumed loan off sooner, so compare the balance you would owe when you expect to move, not just the monthly payment.</p>
      <h3>Can I use a second mortgage or personal loan?</h3>
      <p>Maybe. The servicer has to accept it, and the payment counts when it reviews your debts. Not every lender offers second loans for assumptions, so find one before you sign a contract. Another option is seller financing, where the seller lets you pay part of the gap over time. Have a real estate attorney write that agreement.</p>

      <h2>How much does an assumption cost?</h2>
      <ul className="list-disc pl-5">
        <li><strong>VA:</strong> a <a href="https://www.va.gov/housing-assistance/home-loans/funding-fee-and-closing-costs/">0.5% funding fee</a> on the loan balance unless you are exempt. VA&apos;s <a href="https://benefits.va.gov/HOMELOANS/documents/circulars/26-23-10.pdf">2023 assumption circular</a> caps the processing fee at $300, or $250 when VA must approve it first. It also says the funding fee cannot be added to the loan.</li>
        <li><strong>FHA:</strong> the most a servicer can charge for processing rose to $1,800 in 2024, according to <a href="https://www.insidemortgagefinance.com/articles/231254-fha-hikes-allowable-fees-for-assumable-mortgages">Inside Mortgage Finance</a>. Monthly mortgage insurance usually continues.</li>
        <li><strong>USDA:</strong> a new guarantee fee based on the remaining balance.</li>
        <li><strong>All loans:</strong> title work, recording and escrow deposits. Ask for an itemized estimate.</li>
      </ul>

      <h2>Why is my assumption taking so long?</h2>
      <p>Slow servicers are a common complaint. You cannot control their pace, but you can remove the usual delays:</p>
      <ul className="list-disc pl-5">
        <li>Get written confirmation of the date your application was <strong>complete</strong>. For VA loans, the 45-day decision clock starts then.</li>
        <li>Send every document in one package, and reply to requests the same day.</li>
        <li>Put a long closing date and an extension option in the contract.</li>
        <li>If the servicer goes silent, send a written complaint, then file with the <a href="https://www.consumerfinance.gov/complaint/">CFPB</a>. For a VA loan, also call your VA regional loan center.</li>
      </ul>

      <h2>What are the risks for the seller?</h2>
      <ul className="list-disc pl-5">
        <li><strong>Liability.</strong> Without a release, you can still owe the debt if the buyer stops paying. Get the release in writing at closing.</li>
        <li><strong>VA entitlement.</strong> If a non-veteran assumes your loan, the entitlement you used can stay locked until the loan is paid. That can limit your next VA purchase. See <Link href="/blog/va-loan-entitlement-restoration">how VA entitlement is restored</Link>.</li>
        <li><strong>Time.</strong> A slow approval can hold up your own next purchase.</li>
      </ul>
      <p>A low rate is also something you can sell. If your loan is assumable, say so in the listing and state the rate and balance.</p>

      <h2>Can I take over a loan after a death or divorce?</h2>
      <p>These cases follow different rules. <a href="https://www.law.cornell.edu/uscode/text/12/1701j-3">Federal law</a> bars a lender from calling the loan due when a home goes to a spouse in a divorce settlement, or to a relative because the borrower died. This covers conventional loans too, for homes with fewer than five units. You keep making the payments while you ask the servicer about being recognized on the loan. In a divorce, the spouse who leaves should still ask for a release of liability.</p>

      <h2>Is &ldquo;subject to&rdquo; the same as an assumption?</h2>
      <p>No, and it is riskier. In a &ldquo;subject to&rdquo; sale, the buyer makes the payments but the loan stays in the seller&apos;s name without approval. The lender may be able to demand the full balance, and the seller stays responsible for a home they no longer own. Speak to an attorney before you agree to one.</p>

      <h2>Sources</h2>
      <p>VA <a href="https://www.va.gov/housing-assistance/home-loans/funding-fee-and-closing-costs/">funding fee page</a> and <a href="https://benefits.va.gov/HOMELOANS/documents/circulars/26-23-10.pdf">Circular 26-23-10</a>. FHA rule <a href="https://www.law.cornell.edu/cfr/text/24/203.512">24 CFR 203.512</a>. USDA rule <a href="https://www.law.cornell.edu/cfr/text/7/3555.256">7 CFR 3555.256</a>. Due-on-sale limits in <a href="https://www.law.cornell.edu/uscode/text/12/1701j-3">12 U.S.C. 1701j-3</a>. Checked December 23, 2026. Payment examples are ours. We chose some of the questions from titles and previews of public forum posts shown in search results. They are not a source for any rule on this page.</p>
    </ReviewedGuide>
  );
}
