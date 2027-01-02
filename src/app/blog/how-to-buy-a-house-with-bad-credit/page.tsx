import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import FhaPathCheck from './FhaPathCheck';

const path = '/blog/how-to-buy-a-house-with-bad-credit';
const url = `https://usfinnexus.com${path}`;
const title = 'How to Buy a House with Bad Credit: Real Score Rules';
const description = 'Denied with a 580 or 600 score? See the real FHA and conventional score rules, why lenders say 620, and what to do next. Includes a free FHA path check.';
const image = '/images/how-to-buy-a-house-with-bad-credit.webp';
const alt = 'FHA minimum down payment on a 300,000 dollar home: 30,000 dollars with a 500 to 579 score and 10,500 dollars with a score of 580 or higher';

export const metadata: Metadata = completeEditorialMetadata({
  title, description, authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', title, description, url, publishedTime: '2026-05-26', modifiedTime: '2027-01-02', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['What is the lowest credit score to buy a house?', 'FHA-insured loans start at 500. With a score from 500 to 579 you need at least 10% down. At 580 or higher you need at least 3.5%. Many lenders set their own minimum above these.'],
  ['Why did a lender say FHA requires a 620 score?', 'That is the lender’s own rule, often called an overlay. FHA’s floor is lower. Another FHA lender may accept your score, so ask each one for its minimum before you apply.'],
  ['Can I get a conventional loan with a score under 620?', 'Possibly. Fannie Mae no longer sets a minimum score for loans reviewed by its automated system, but the software still looks at your full credit history. Loans reviewed by hand need at least 620 for a fixed rate. Lenders can ask for more.'],
  ['Can I buy a house with no credit score?', 'Yes, it is possible. FHA lets lenders review a history of bills such as rent and utilities. In a manual review, a borrower with no score is held to the basic 31% and 43% limits.'],
  ['How long after bankruptcy can I buy a house?', 'For a Fannie Mae loan, the usual wait is four years after a Chapter 7 discharge or two years after a Chapter 13 discharge. Documented hardship can shorten the Chapter 7 wait to two years. FHA and VA have their own rules, so ask the lender.'],
  ['Will a co-borrower with good credit help?', 'It depends on the loan. Fannie Mae uses an average of the borrowers’ middle scores to check eligibility when a file is reviewed by hand. Other loans may use the lowest middle score. Ask the lender to run the file with and without the second person.'],
];

const T = 'text-sm [&_caption]:text-left [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]';
const N = 'max-sm:[&_td]:!px-1.5 max-sm:[&_th]:!px-1.5';

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2026-05-26" modified="2027-01-02" image={image} alt={alt} faqs={faqs}
      answer={<>You can buy a house with bad credit if your score is <strong>at least 500</strong>. FHA rules allow 3.5% down from 580 and 10% down from 500 to 579. Many lenders refuse scores under 620, but that is usually their own rule. Ask several FHA lenders for their real minimum before you give up.</>}
    >
      <dl className="not-prose my-6 grid gap-3 sm:grid-cols-3">
        {[['580+', '3.5% down', '$10,500 on a $300,000 home', 'bg-emerald-50 border-emerald-200'], ['500–579', '10% down', '$30,000 on a $300,000 home', 'bg-amber-50 border-amber-300'], ['Under 500', 'No FHA loan', 'Work on credit first', 'bg-red-50 border-red-200']].map(([v, l, d, c]) => (
          <div key={v} className={`rounded-xl border p-4 text-slate-900 ${c}`}><dt className="text-sm font-semibold">Credit score {v}</dt><dd className="mt-1 text-2xl font-black">{l}</dd><dd className="mt-1 text-xs text-slate-700">{d}</dd></div>
        ))}
      </dl>
      <p className="text-sm">Source: <a href="https://www.hud.gov/sites/default/files/hudclips/documents/2026-11hsgml.pdf">HUD Mortgagee Letter 2026-11</a>. Down payments exclude closing costs.</p>
      <div className="not-prose my-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-slate-900"><p className="font-bold">Key takeaways</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm"><li>&quot;FHA needs 620&quot; is almost always a lender rule, not an FHA rule.</li><li>A denial from one lender does not decide what the next one will say.</li><li>If software rejects you, ask whether a person can review the file.</li><li>A few points near 580 can change your down payment by thousands.</li></ul></div>

      <FhaPathCheck />

      <h2>What credit score do I need to buy a house?</h2>
      <div className="overflow-x-auto"><table className={`min-w-[460px] ${T}`}><caption>Program rules compared with what lenders may ask</caption><thead><tr><th scope="col">Loan</th><th scope="col">Program minimum</th><th scope="col">What to know</th></tr></thead><tbody>
        <tr><th scope="row">FHA</th><td>500, or 580 for 3.5% down</td><td>Lenders often ask for more. Mortgage insurance is required</td></tr>
        <tr><th scope="row">Conventional, automated review</th><td>No set minimum at Fannie Mae</td><td>The software still weighs your whole credit history</td></tr>
        <tr><th scope="row">Conventional, manual review</th><td>620 for a fixed rate, 640 for an adjustable rate</td><td>Few lenders offer it</td></tr>
        <tr><th scope="row">VA</th><td>Set by the lender</td><td>You need eligible military service and must meet VA and lender credit rules</td></tr>
      </tbody></table></div>
      <p>The conventional rules come from <a href="https://selling-guide.fanniemae.com/sel/b3-5.1-01/general-requirements-credit-scores">Fannie Mae&apos;s Selling Guide</a>. Service rules are on the <a href="https://www.va.gov/housing-assistance/home-loans/eligibility/">VA eligibility page</a>.</p>
      <p>Most lenders pull scores from all three credit bureaus and use the middle one, the <a href="https://www.consumerfinance.gov/ask-cfpb/does-my-credit-score-affect-my-ability-to-get-a-mortgage-loan-or-the-mortgage-rate-i-pay-en-319/">CFPB says</a>. The free score in a banking app can be a different version, so ask the lender which score it used.</p>

      <h2>I was denied. What should I do now?</h2>
      <ol className="list-decimal pl-5">
        <li><strong>Get the reason in writing.</strong> The notice should list the main reasons. Look for score, debt, income or property.</li>
        <li><strong>Ask one direct question.</strong> &quot;Is this an FHA rule or your company&apos;s rule?&quot; If it is the company&apos;s rule, another lender may say yes.</li>
        <li><strong>Call three to five FHA lenders.</strong> Ask for the minimum score first. You do not need a credit check to get that answer.</li>
        <li><strong>Ask about manual underwriting.</strong> This means a person reviews your file. Many lenders do not offer it, so ask by name.</li>
        <li><strong>Check your credit reports.</strong> Use the free reports at <a href="https://www.annualcreditreport.com/">AnnualCreditReport.com</a> and dispute real errors before you reapply.</li>
      </ol>
      <p>Mixed-up accounts are common enough to check for. Our guide to <Link href="/blog/dispute-credit-report-errors">disputing credit report errors</Link> covers the steps.</p>

      <h2>What does manual underwriting look at?</h2>
      <p>FHA sets limits on how much of your income can go to debt. The first number is the full house payment. The second is the house payment plus your other monthly debts. Both are shares of income before tax.</p>
      <div className="overflow-x-auto"><table className={`min-w-[280px] ${T} ${N}`}><caption>FHA debt limits when a person reviews the file</caption><thead><tr><th scope="col">Score</th><th scope="col">Limits</th><th scope="col">What you need</th></tr></thead><tbody>
        <tr><th scope="row">500–579 or no score</th><td>31% / 43%</td><td>No way to go higher in a standard case</td></tr>
        <tr><th scope="row">580 and up</th><td>31% / 43%</td><td>Nothing extra</td></tr>
        <tr><th scope="row">580 and up</th><td>37% / 47%</td><td>One extra strength</td></tr>
        <tr><th scope="row">580 and up</th><td>40% / 50%</td><td>Two extra strengths</td></tr>
      </tbody></table></div>
      <p>FHA calls these strengths compensating factors. Examples include at least three months of house payments in savings for a one- or two-unit home, a new payment close to your current rent, and enough money left each month after bills. The limits are explained in <a href="https://www.federalregister.gov/documents/2013/12/11/2013-29170/federal-housing-administration-fha-risk-management-initiatives-new-manual-underwriting-requirements">HUD&apos;s manual underwriting notice</a>.</p>
      <p>For example, you earn $6,500 a month before tax. The house payment is $2,300 and other debts are $450. Your ratios are 35% and 42%. With a 590 score, you would need one extra strength. With a 570 score, you are over the 31% limit and need a cheaper home or more income.</p>

      <h2>Should I wait for 580 or buy now?</h2>
      <p>On a $300,000 home, moving from 579 to 580 cuts the minimum down payment from $30,000 to $10,500. If you are close, waiting a month or two can be worth more than rushing.</p>
      <ul className="list-disc pl-5">
        <li><strong>Pay card balances down first.</strong> A lower balance compared with your limit can help once the card company reports it.</li>
        <li><strong>Ask about a rapid rescore.</strong> The lender can request a faster update after you pay something off. It cannot promise a number of points.</li>
        <li><strong>Do not open new credit.</strong> The CFPB warns against applying for a lot of new credit before a mortgage.</li>
        <li><strong>Keep every payment on time.</strong> A new late payment hurts more than an old one.</li>
      </ul>
      <p>Waiting is not always right. If rent is high and you already qualify at a payment you can afford, buying now and improving your credit later may suit you. Do not count on refinancing, because future rates are unknown.</p>

      <h2>What will bad credit cost me?</h2>
      <p>A lower score usually means a higher rate, and the gap differs by lender and loan. FHA loans also carry mortgage insurance. On low-down-payment loans it can last for the life of the loan. See <Link href="/blog/fha-mortgage-pmi-mip-2026">how FHA mortgage insurance works</Link> before you compare it with a conventional loan.</p>
      <p>Ask for quotes on the same day for the same loan amount. Then test each payment in the <Link href="/calculators/fha">FHA loan calculator</Link>.</p>

      <h2>Myth or fact?</h2>
      <ul className="list-disc pl-5">
        <li><strong>&quot;You need 20% down with bad credit.&quot;</strong> Myth. FHA&apos;s minimum is 10% from 500 to 579 and 3.5% from 580.</li>
        <li><strong>&quot;One denial means every lender will say no.&quot;</strong> Myth. Lenders have different minimums.</li>
        <li><strong>&quot;Manual underwriting skips the score rules.&quot;</strong> Myth. The program minimum still applies, and the debt limits can be tighter.</li>
        <li><strong>&quot;A company can erase true bad marks.&quot;</strong> Myth. Nobody can legally remove accurate, current negative information just because you pay them.</li>
      </ul>

      <h2>Your next steps</h2>
      <ol className="list-decimal pl-5">
        <li>Find your middle mortgage score.</li>
        <li>Run the path check above with a payment you can live with.</li>
        <li>List each lender&apos;s minimum score and whether it does manual reviews.</li>
        <li>Talk to a HUD-approved housing counselor. You can <a href="https://www.consumerfinance.gov/find-a-housing-counselor/">find one through the CFPB</a>.</li>
        <li>Look for <Link href="/blog/down-payment-assistance-dpa-programs">down payment assistance</Link>, and check its score rule too.</li>
      </ol>

      <h2>Sources</h2>
      <p><a href="https://www.hud.gov/sites/default/files/hudclips/documents/2026-11hsgml.pdf">HUD Mortgagee Letter 2026-11</a> for FHA score bands, the <a href="https://www.federalregister.gov/documents/2013/12/11/2013-29170/federal-housing-administration-fha-risk-management-initiatives-new-manual-underwriting-requirements">Federal Register notice</a> for manual limits, and Fannie Mae for <a href="https://selling-guide.fanniemae.com/sel/b3-5.1-01/general-requirements-credit-scores">scores</a> and <a href="https://selling-guide.fanniemae.com/sel/b3-5.3-07/significant-derogatory-credit-events-waiting-periods-and-re-establishing-credit">waiting periods</a>. Checked January 2, 2027. The examples are ours.</p>
    </ReviewedGuide>
  );
}
