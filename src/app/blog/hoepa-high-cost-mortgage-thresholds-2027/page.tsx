import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/hoepa-high-cost-mortgage-thresholds-2027';
const url = 'https://usfinnexus.com' + path;
const title = '2027 HOEPA High-Cost Mortgage Thresholds and Examples';
const description = 'See the 2027 HOEPA mortgage fee thresholds, compare three worked examples, and learn what to ask your lender before signing.';
const image = '/images/hoepa-high-cost-mortgage-thresholds-2027.webp';
const alt = 'House model, calculator, and mortgage papers on a dark desk';
const date = '2026-12-13';
const rule = 'https://www.govinfo.gov/content/pkg/FR-2026-12-10/html/2026-25165.htm';
const regulation = 'https://www.consumerfinance.gov/rules-policy/regulations/1026/32/';

export const metadata: Metadata = completeEditorialMetadata({
  title, description, alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, publishedTime: date, modifiedTime: date, images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [{ url: 'https://usfinnexus.com' + image, alt }] },
});

const faqs: [string, string][] = [
  ['When do the 2027 HOEPA thresholds take effect?', 'The CFPB annual threshold adjustment takes effect January 1, 2027. If your loan spans the year-end transition, ask the lender to identify the applicable year in its written calculation.'],
  ['Does every dollar in closing costs count toward HOEPA?', 'No. Regulation Z defines which points and fees count. Ask the lender for its itemized calculation and compare it with your closing paperwork before treating a fee as included or excluded.'],
  ['Can a low-fee loan still be a high-cost mortgage?', 'Yes. A covered transaction can trigger HOEPA through its annual percentage rate or certain prepayment penalty terms even when it is below the points-and-fees trigger.'],
  ['Does meeting the points-and-fees threshold mean my loan is affordable?', 'No. The regulatory threshold and your ability to afford the loan answer different questions. Compare the full monthly obligation, upfront cash, and the costs of selling or refinancing early.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2026-12-13" modified="2026-12-13" image={image} alt={alt} faqs={faqs}
      answer={<>Starting January 1, 2027, the HOEPA points-and-fees test generally uses 5% of the total loan amount for covered loans of at least $28,643. Below that amount, the trigger is the lesser of 8% of the total loan amount or $1,432. Separate APR and prepayment penalty tests can also apply.</>}>
      <h2>What changed for 2027</h2>
      <p>The Consumer Financial Protection Bureau published its <a href={rule}>annual Regulation Z threshold adjustment</a> on December 10, 2026, with a January 1, 2027 effective date. The dividing line between the two points-and-fees formulas rises from $27,592 in 2026 to $28,643 in 2027. The flat dollar trigger used in the smaller-loan formula rises from $1,380 to $1,432. The adjustment changes those dollar amounts. It keeps the underlying percentage formulas in place.</p>
      <p>These numbers matter most when comparing a small mortgage or home-equity offer with significant upfront fees. A charge that looks modest in dollars can represent a meaningful share of the credit you receive. Ask the lender to identify the applicable year if the quote arrives in December and the closing is scheduled in January. Keep a copy of the estimate and the written response together, especially if fees or the loan amount change before signing.</p>

      <h2>What a high-cost mortgage means under HOEPA</h2>
      <p>The Home Ownership and Equity Protection Act, or HOEPA, applies heightened protections to certain consumer credit transactions secured by the borrower’s principal dwelling. Under <a href={regulation}>Regulation Z section 1026.32</a>, coverage can depend on the APR, points and fees, or certain prepayment penalty terms. Each test can matter on its own. The regulation also lists exclusions, so start by confirming the type and purpose of credit with the lender. A home-secured loan can put the home at risk if the borrower cannot repay.</p>
      <p>The three questions to ask are whether this transaction falls within the rule’s scope, which test or tests the lender evaluated, and what inputs it used. A lender’s marketing name for the loan is less useful than the actual terms. For instance, a line of credit and a fixed installment loan may both be secured by a home, but the documents, amounts and assumptions needed to evaluate them can differ.</p>
      <p>You may also hear a lender refer to a higher-priced mortgage. That term appears in a separate Regulation Z provision, with its own tests and consequences. If the lender mentions an appraisal exemption, see our <Link href="/blog/2027-higher-priced-mortgage-appraisal-exemption">guide to the higher-priced mortgage appraisal exemption</Link>. Ask the lender to name the exact provision it is discussing when two different labels appear on paperwork for the same loan.</p>

      <h2>Three worked examples of the 2027 fee test</h2>
      <p>Each illustration assumes the loan is within HOEPA’s scope and that the stated amounts are the lender’s regulatory total loan amount and countable points and fees. The figures are for education. They do not determine whether an individual loan qualifies under either of the other coverage tests.</p>
      <table>
        <caption>Illustrative 2027 HOEPA points-and-fees calculations in U.S. dollars</caption>
        <thead><tr><th scope="col">Total loan amount</th><th scope="col">Fee trigger calculation</th><th scope="col">Countable fees</th><th scope="col">Does the fee test trigger?</th></tr></thead>
        <tbody>
          <tr><td>$15,000</td><td>Lower of $1,200 and $1,432 is $1,200</td><td>$1,250</td><td>Yes, by $50</td></tr>
          <tr><td>$25,000</td><td>Lower of $2,000 and $1,432 is $1,432</td><td>$1,432</td><td>No, the amounts are equal</td></tr>
          <tr><td>$40,000</td><td>5% × $40,000 is $2,000</td><td>$2,100</td><td>Yes, by $100</td></tr>
        </tbody>
      </table>
      <p>The second row illustrates why the wording matters. The fees must exceed the calculated trigger for this test. Equality alone does not meet it. A different fee may change the answer, and the APR or prepayment penalty test can still apply. The first two examples use the same smaller-loan formula, but in the first the percentage is lower and in the second the flat dollar amount is lower.</p>
      <p>The amounts shown are also different from cash to close. A borrower can bring cash for taxes, prepaid items, or other charges that have a different treatment under the federal definition. Similarly, financing a charge may change the way money moves at settlement without settling whether the charge counts for this test. Ask the lender to reconcile three figures separately: the amount you will owe, the cash you need to bring, and the points and fees it counted under section 1026.32.</p>

      <h3>What to do when the fee changes late in the process</h3>
      <p>Suppose the quote in the third row shows $2,100 of countable fees on Monday. The lender offers a revised quote with a different rate on Friday. Ask for a fresh fee calculation and a comparable rate quote labeled with the same loan amount, term, and lock assumptions. The revised offer may cost less upfront while adding interest over time. How long you expect to keep the loan helps explain whether the difference matters to your budget.</p>
      <p>Save both versions and note which figures came from the lender. If the amounts differ because a creditor used a different regulatory denominator, the percentage changes even when the fee stays fixed. Review the revised annual percentage rate separately from the fee result. If you cannot tell what changed, ask for a written explanation before relying on a threshold calculation based on the earlier documents.</p>

      <h2>How to review an offer before signing</h2>
      <h3>Get the fee calculation in writing</h3>
      <p>Start with the current itemized quote or the Loan Estimate when one applies. Ask for the amount the lender used as the denominator and a list of each counted fee. If you have discounts, credits, or charges paid to other companies, ask specifically how they were treated. Request an updated breakdown after any change in the offer. The <Link href="/blog/loan-estimate-comparison-checklist-2026">Loan Estimate comparison checklist</Link> can help you organize the rate, charges, and credits before you call.</p>
      <h3>Compare the budget on the same assumptions</h3>
      <p>Use the <Link href="/calculators/closing-costs">closing cost calculator</Link> to make a worksheet for cash due at settlement. For a purchase or a closed-end refinance, record whether each cost is paid upfront, financed, or offset by a credit. Compare offers with the same loan term and assumptions wherever possible. For a home equity line, use the actual disclosures for the line and ask how payments could change when the draw period ends. The calculator estimates budgeting costs and does not classify a loan under HOEPA.</p>
      <p>Write down the expected monthly payment alongside the cash estimate. Keep principal and interest separate from property taxes, homeowners insurance, mortgage insurance, and any homeowners association dues. Consider whether the payment leaves enough room for irregular expenses. Those questions matter even when the loan stays below the regulatory trigger. A loan estimate does not establish approval, and a low monthly payment can coexist with meaningful upfront costs.</p>
      <h3>Ask about protections and deadlines</h3>
      <p>If the lender says the transaction is high-cost, ask which disclosures and counseling requirements apply and when they must be satisfied. The CFPB’s <a href="https://www.consumerfinance.gov/rules-policy/regulations/1026/34/">section 1026.34 guidance</a> describes additional rules, including pre-loan counseling for covered high-cost mortgages. Ask for enough time to read any revised paperwork and discuss the obligation with a qualified housing counselor. Save the latest written quote so the counselor can review the terms you are actually considering.</p>
      <p>If the offer includes a prepayment charge, ask what events trigger it and how much it would cost at the time you might sell or refinance. Get the answer in writing. If the lender says the terms changed after your first quote, compare the latest documents line by line with the earlier version. Focus on which terms changed and whether the dollar cost of that change still fits your budget.</p>
      <p>This guide is educational and does not provide legal advice or an individual lending decision. Confirm the regulatory calculation, applicable disclosures, and the terms of your own transaction with the lender or a qualified adviser.</p>
    </ReviewedGuide>
  );
}
