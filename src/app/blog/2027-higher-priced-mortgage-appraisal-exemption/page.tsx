import Link from 'next/link';
import { StoryPage, storyMetadata, type Story } from '../_components/StoryPage';

const story: Story = {
  slug: '2027-higher-priced-mortgage-appraisal-exemption',
  title: '2027 Higher-Priced Mortgage Appraisal Exemption: $35,500',
  description: 'See when the $35,500 higher-priced mortgage appraisal exemption starts in 2027, how it works at closing, and why your lender may still order a valuation.',
  category: 'Mortgage',
  alt: 'An appraiser holding a floor plan near a window overlooking a detached home',
  faq: [
    ['Is a $35,500 mortgage exempt under the 2027 amount test?', 'Yes. If $35,500 is the credit extended at consummation in 2027, it meets the dollar test for the special higher-priced mortgage appraisal exemption. Your lender can still require a valuation for other reasons.'],
    ['What if I apply in December but close in January?', 'The threshold in effect at consummation controls. Ask the lender to confirm when you become contractually obligated and what final credit amount it will use.'],
    ['Does a balance below $35,500 qualify my refinance?', 'The amount of the new extension of credit controls the dollar test. An old balance below the limit does not qualify the new loan if the new amount exceeds the threshold.'],
    ['Can my lender still charge for an appraisal?', 'The amount-based exemption alone does not prevent a lender from requiring a valuation. Ask which rules or loan policies apply, what type of valuation is being ordered, and how the charge is disclosed.'],
  ],
};

const published = '2026-11-30';
export const metadata = storyMetadata(story, published);

const amounts = [34200, 35000, 35500, 35501];
const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export default function Page() {
  return (
    <StoryPage story={story} datePublished="2026-11-30">
      <p>Starting January 1, 2027, a U.S. higher-priced mortgage loan can qualify for the federal small-loan appraisal exemption if the credit extended at consummation is $35,500 or less. The 2026 limit is $34,200. The change applies to special higher-priced mortgage appraisal requirements. Ask your lender separately whether its program still requires a valuation.</p>

      <h2>What changed and who should check it?</h2>
      <p>The Consumer Financial Protection Bureau, Federal Reserve Board and Office of the Comptroller of the Currency announced the change on November 25, 2026. The new ceiling is $1,300 higher. Borrowers in the newly covered range, more than $34,200 and up to $35,500, should check whether their loan otherwise falls under the higher-priced mortgage appraisal rule. See the <a href="https://www.occ.treas.gov/news-issuances/news-releases/2026/nr-ia-2026-105.html">joint announcement</a> and the <a href="https://www.occ.treas.gov/news-issuances/news-releases/2026/nr-ia-2026-105a.pdf">agencies’ final rule and official interpretations</a>. The same day, the Fed and CFPB raised the separate <Link href="/blog/truth-in-lending-threshold-2027-consumer-leases">2027 Truth in Lending and Consumer Leasing threshold to $76,300</Link>, which matters for large auto loans and leases.</p>
      <p>The cutoff applies to the amount your creditor extends for the transaction. The home’s price, an existing mortgage balance and the net cash deposited into your bank account answer different questions. If you are considering a small, fixed-payment loan secured by a home you already own, ask the creditor for the final credit amount it will use. If fees, a payoff or other adjustments change the loan amount, ask for a refreshed answer before signing.</p>

      <h3>Do not use cash received as the loan amount</h3>
      <p>Suppose a 2027 refinance extends $36,000 and directs $4,000 of the proceeds to a documented payoff or charges, leaving $32,000 payable to you. The $36,000 credit amount still exceeds the $35,500 limit if the transaction is otherwise subject to the HPML appraisal rule. It does not matter that the amount reaching your bank account is below the cutoff. Ask your lender to identify the amount extended under <a href="https://www.consumerfinance.gov/rules-policy/regulations/1026/35/">Regulation Z §1026.35(c)(2)(ii)</a>, and whether any separate appraisal exemption applies.</p>
      <h2>How to tell whether your loan is higher-priced</h2>
      <p>Under Regulation Z, a higher-priced mortgage loan, or HPML, is a closed-end consumer loan secured by your main home with an annual percentage rate sufficiently above the average prime offer rate for a comparable transaction when the interest rate is set. The benchmark is called APOR. Your amortization payment uses the loan interest rate. The HPML comparison uses the APR, which can include certain financing charges. Ask for both figures on the same quote.</p>
      <p>For a first lien at or below the applicable Freddie Mac purchase limit, the HPML cutoff is 1.5 percentage points above APOR. For a first lien above that limit it is 2.5 percentage points. For a subordinate lien it is 3.5 percentage points. For example, an APR of 9.25% against a hypothetical APOR of 6.00% is a spread of 3.25 points. That clears the first-lien comparison and falls below the subordinate-lien comparison. Check the <a href="https://www.consumerfinance.gov/rules-policy/regulations/1026/2026-04-08/35/">CFPB’s Regulation Z text and official commentary</a> for the applicable test.</p>

      <h2>Four examples at the 2026 and 2027 limits</h2>
      <p>In each example, assume the loan is otherwise covered by the HPML appraisal rules and no other exemption applies. Each row compares the same credit amount under the threshold in effect at consummation. Consummation is when you become contractually obligated on the loan. Ask the lender which date that means for your transaction, particularly when signing and funding are scheduled on different days.</p>
      <div className="overflow-x-auto"><table>
        <caption>Whether the loan amount qualifies for the small-loan appraisal exemption</caption>
        <thead><tr><th scope="col">Credit extended</th><th scope="col">2026 ($34,200)</th><th scope="col">2027 ($35,500)</th></tr></thead>
        <tbody>{amounts.map(amount => <tr key={amount}><th scope="row">{dollars.format(amount)}</th><td>{amount <= 34200 ? 'Meets amount test' : 'Above amount limit'}</td><td>{amount <= 35500 ? 'Meets amount test' : 'Above amount limit'}</td></tr>)}</tbody>
      </table></div>
      <p>A borrower taking out $35,000 should ask again if consummation moves across New Year’s Day. A borrower taking out $35,501 should ask whether a different exemption applies because that amount exceeds the new dollar limit. Exactly $35,500 meets the 2027 amount test. A later principal payment does not change how much credit the lender extended at consummation.</p>

      <h3>When a refinance changes the answer</h3>
      <p>Suppose a borrower repays an old loan with a new $36,000 loan in 2027. Even if the old loan was eligible for the exemption, $36,000 exceeds the new dollar limit. Apply the test to the replacement transaction. For a broader comparison, use our <Link href="/calculators/refinance">mortgage refinance calculator</Link> to estimate the impact of the new term, payment and fees. A lower payment can result from spreading payments across more years, so review total interest and the projected balance at the time you expect to sell.</p>

      <h2>What your lender may still ask for</h2>
      <p>For a covered loan without an exemption, the special rule generally calls for a written appraisal by a certified or licensed appraiser who physically visits the inside of the property. Regulation Z also has provisions for additional appraisals on certain quick resales and separate provisions concerning escrow. The small-loan exemption discussed here belongs to the appraisal subsection. A creditor may still need a valuation under another rule or may order one under its underwriting policy.</p>
      <p>If your lender orders a valuation, ask what it will use for the underwriting decision, whether an appraiser needs access to the home, and when you can expect the result. If a purchase agreement has an appraisal contingency, check the contract’s deadline and what happens if the property appraises below the agreed price. Our <Link href="/blog/appraisal-contingency-low-appraisal">guide to appraisal contingencies and low appraisals</Link> explains how those contract terms can affect a buyer’s options.</p>

      <h3>Compare the cost of the whole offer</h3>
      <p>Get an itemized estimate before you compare loans. Put the lender’s APR, principal-and-interest payment, upfront financing charges and any valuation fee on a single worksheet. If the loan pays an existing debt, record the estimated payoff and the cash that remains after closing. For a purchase, separately include taxes, homeowners insurance, any applicable mortgage insurance and association dues in your budget. Use the <Link href="/calculators/mortgage-calculator">mortgage payment calculator</Link> to see how the amount borrowed and term change the monthly estimate. Use the lender’s disclosures for actual costs and terms.</p>
      <p>If a lender offers an option with a smaller loan amount, compare how much cash it leaves you for the expense you are financing. For a repair, that means checking whether your available funds cover the contractor’s deposit, installments and a reasonable reserve for surprises. An offer fitting below the threshold can still cost more over your planned holding period if it carries higher financing charges or a longer payoff period.</p>

      <h2>Questions to ask before you commit</h2>
      <ol>
        <li>Is this loan classified as a higher-priced mortgage under Regulation Z? What APR and comparable APOR did you use?</li>
        <li>What is the final amount of credit extended and the expected date of consummation?</li>
        <li>Which appraisal exemptions, if any, apply to the transaction?</li>
        <li>Will you still order a valuation? What kind, what fee, and how could it affect the closing schedule?</li>
        <li>Who should I contact if the final amount, rate or date changes?</li>
      </ol>
      <p>Save the answers alongside the loan estimate and updates. If a late revision pushes the amount over the limit, ask whether you should arrange property access or adjust the timeline before making commitments to a seller or contractor. If offers are close, compare the expected date you will actually receive usable funds as well as the dollar cost. This article is general educational information and does not provide personalized financial or legal advice.</p>
    </StoryPage>
  );
}
