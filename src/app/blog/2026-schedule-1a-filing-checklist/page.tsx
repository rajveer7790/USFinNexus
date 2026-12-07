import Link from 'next/link';
import { StoryPage, storyMetadata, type Story } from '../_components/StoryPage';

const story: Story = {
  slug: '2026-schedule-1a-filing-checklist',
  title: '2026 Schedule 1-A Filing Checklist for Your 2027 Tax Return',
  description: 'Get your records ready for Schedule 1-A. Reconcile qualified tips, overtime premiums and vehicle loan interest before filing your 2026 federal return in 2027.',
  category: 'Taxes',
  alt: 'Tax paperwork, a blank checklist, a calculator and car keys on a wooden desk',
  faq: [
    ['Which tax year does this checklist cover?', 'It covers tax year 2026, generally filed in 2027. Use the final 2026 IRS forms and instructions for that return.'],
    ['Should I enter my full overtime wages on Schedule 1-A?', 'Start with the qualifying overtime premium, which is the amount over the regular rate that the Fair Labor Standards Act requires, subject to applicable rules. Reconcile it against your employer’s reporting.'],
    ['Can I use my monthly car payments to estimate eligible interest?', 'Use the lender’s record of interest paid for the year. A monthly payment can include principal and other amounts. Confirm that the loan and vehicle qualify before calculating a deduction.'],
  ],
};

export const metadata = storyMetadata(story, '2026-11-29');

export default function Page() {
  return (
    <StoryPage story={story} datePublished="2026-11-29">
      <p><strong>Quick answer.</strong> For your 2026 federal return, build a separate record for each Schedule 1-A deduction you may claim. Match tips to employer or platform records, overtime to the qualifying premium portion, and vehicle interest to a lender statement and purchase documents. Review the final 2026 instructions when filing in 2027.</p>
      <h2>What the IRS reminder changes about your preparation</h2>
      <p>The IRS’s November <a href="https://www.irs.gov/newsroom/irs-reminder-take-steps-now-to-make-tax-filing-in-2027-easier">Get Ready reminder</a> asks taxpayers to organize records and prepare for the 2027 filing season. The reminder concerns the return for income and eligible expenses in tax year 2026. It is a preparation notice, so use it to gather evidence now and consult the final tax-year instructions when preparing the return. An article describing the 2025 schedule may reflect reporting arrangements for that earlier year.</p>
      <p>Set up a folder for the return and create a line on a worksheet for each employer, tip-paying activity and auto lender. Include the payer or lender name, date range covered, the total shown on its document and whether you have reconciled it. That last column is especially useful if you changed jobs or refinanced, since the year’s records can be split across more than one source. Keep copies securely and use the employer or lender’s verified contact details when requesting missing information.</p>
      <h2>Start with the source document for each amount</h2>
      <div className="overflow-x-auto"><table>
        <caption>Three Schedule 1-A records to reconcile before filing</caption>
        <thead><tr><th scope="col">Potential deduction</th><th scope="col">Start with</th><th scope="col">Check before entering an amount</th></tr></thead>
        <tbody>
          <tr><td>Qualified tips</td><td>Applicable wage, contractor or platform records and a tip log</td><td>Which tips meet the rules and which records describe the same payment</td></tr>
          <tr><td>Qualified overtime</td><td>Employer-reported premium and payroll details</td><td>Whether the amount represents qualifying premium pay</td></tr>
          <tr><td>Qualified vehicle loan interest</td><td>Lender interest statement and purchase and financing records</td><td>Interest paid in 2026 and whether the vehicle and loan meet the rules</td></tr>
        </tbody>
      </table></div>
      <h3>Tips from more than one source</h3>
      <p>Make one list by job or activity. Put wage statements in the same folder as the pay records that describe how tips were collected and reported. If you received a platform statement, compare its covered dates and transactions with your log. A platform payout can combine payments for services and tips, and a bank deposit can represent money already present on another report. Work transaction by transaction where necessary so one payment does not appear twice on your worksheet.</p>
      <p>Review the IRS rules on eligible occupations and the nature of the payment. A total marked as gratuities on an informal worksheet can include amounts that need separate treatment, such as mandatory service charges. Start by asking who set the charge and whether the customer could choose the amount. The <Link href="/blog/no-tax-on-tips-deduction-2026">qualified tips deduction guide</Link> explains the eligibility questions to resolve before using the number.</p>
      <h3>Overtime where the pay stub shows a combined amount</h3>
      <p>Ask payroll for the qualifying premium or for a breakdown you can compare with the employer’s annual reporting. <a href="https://www.irs.gov/publications/p505">IRS Publication 505 for 2026</a> describes qualified overtime reporting. For illustration, an employee with a regular rate of $20 per hour who works 10 hours of qualifying overtime at $30 per hour receives $300 for those hours. The premium component is $10 per hour, or $100. The calculation assumes that the premium meets the federal rule and leaves out any separate payout, phaseout or other limitation.</p>
      <p>If you received overtime at different rates, keep each rate and the hours it applied to on a separate line. An amount paid because of a contract, state rule or workplace policy may require closer review to determine which portion qualifies under the federal standard. Use the <Link href="/blog/no-tax-on-overtime-deduction-2026">qualified overtime deduction guide</Link> for more details and ask payroll to clarify ambiguous entries before filing.</p>
      <p><strong>Add Form 1098-VLI to the intake checklist.</strong> The <a href="https://www.irs.gov/instructions/i1098vli">December 2026 IRS instructions</a> tell covered lenders to report $600 or more in interest on the specified loan. Compare each received statement with your VIN, acquisition documents and any refinancing history. A missing form does not itself show that the interest was ineligible, and receiving the form does not establish all of the taxpayer’s eligibility tests.</p>
                    <h3>Auto loan interest when more than one lender is involved</h3>
      <p>Download the annual interest information and keep the loan agreement, purchase agreement and vehicle identification documentation together. If a loan was transferred or refinanced, confirm which servicer covered each month and whether the replacement loan meets the relevant rules. Two statements can cover separate periods, or one statement can summarize amounts another account page already shows. Check the dates before adding the figures.</p>
      <p>Suppose a borrower paid $4,800 in installments and the statement shows $900 of interest for the year. The starting figure for the interest review is $900, subject to eligibility and tax limitations. The remainder of the installments may include principal or other charges. The <Link href="/blog/car-loan-interest-tax-deduction-2026">car loan interest deduction guide</Link> covers vehicle and financing rules. If you are missing a lender statement, request it through the lender’s secure channel.</p>
      <h2>Reconcile the worksheet with the return</h2>
      <p>Keep the tax return’s income side and its deduction side separate. First verify that the income and withholding records agree with what you received. Then check separately whether each potential deduction is available for your filing status, income and circumstances. A deduction that reduces taxable income can have a different dollar effect from a credit or from withholding you have already paid. Consider state rules separately when preparing a state return.</p>
      <p>The <Link href="/calculators/income-tax">federal income tax calculator</Link> can help you estimate overall federal tax using supported inputs. Check the year and the tool’s assumptions before using the result, and use the final return instructions for Schedule 1-A eligibility, limits and calculation. If a wage or retirement form is missing or incorrect, follow the <Link href="/blog/missing-w2-or-1099-r-2027">2027 W-2 and 1099-R correction checklist</Link> and document the discrepancy. Save the eventual correction with the earlier version so you know which number made it onto the return.</p>
      <h2>Before you submit your 2026 return</h2>
      <ol>
        <li>Confirm that every income document and each potential deduction record is for tax year 2026.</li>
        <li>Identify each eligible amount and keep a note explaining how you reconciled records with overlapping totals.</li>
        <li>Check the final IRS form and instructions for filing status, income limitations and any information the schedule requests.</li>
        <li>Review the completed return before submitting and save the filed version with the documents that support the amounts.</li>
        <li>After you e-file, check the <Link href="/blog/irs-tax-refund-schedule-2027">estimated 2027 IRS refund schedule</Link> to see when a refund should arrive.</li>
      </ol>
      <p>If you use a preparer, share the supporting worksheet along with the documents and flag amounts you could not reconcile. A short note such as “changed jobs in August” or “loan moved to a new servicer in June” can help explain why there are multiple records for one deduction. If you prepare your own return, keep the same notes so you can trace the total later.</p>
      <h3>Use a reconciliation note when totals differ</h3>
      <p>Write down the reported total, the amount you can substantiate and the reason for the difference. For example, suppose a personal tip log shows $2,400 and a separate dashboard also lists $2,400 for the same transactions and dates. The two records document the same $2,400 of receipts. They do not establish $4,800 of tips or establish that every payment qualifies. Keep the transaction list and mark the dashboard total as a cross-check. If one of the records includes a correction or reversal, keep the date and amount of that change next to the affected transaction.</p>
      <p>Review what happened near year-end. A work shift, customer payment, payroll deposit and lender posting can show different dates. Put the actual dates in your notes and use the applicable IRS instructions to decide which year the amount belongs to. Avoid filling a gap by copying last year’s interest or estimating this year’s overtime from a typical week. Use a reminder to follow up with the payer and mark the line as pending until the records agree. This is especially helpful when one spouse gathers records and another prepares the return. Both can see which amounts are ready for review without sending sensitive documents by text or email.</p>
    </StoryPage>
  );
}
