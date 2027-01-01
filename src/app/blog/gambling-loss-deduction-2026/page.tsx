import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/gambling-loss-deduction-2026';
const url = `https://usfinnexus.com${path}`;
const title = 'Gambling Loss Deduction 2026: The 90% Rule and Itemizing';
const description = 'See how the 90% gambling loss limit works on your 2026 federal return. Compare itemizing with the standard deduction and check which records you need.';
const image = '/images/gambling-loss-deduction-2026.webp';
const alt = 'Calculator, pencil and receipts beside blank tax paperwork on a wood desk';

export const metadata: Metadata = completeEditorialMetadata({
  title, description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: {
    type: 'article', title, description, url, publishedTime: '2027-01-01', modifiedTime: '2027-01-01',
    images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const scenarios = [
  { label: 'A. Standard deduction still higher', other: '$7,000', total: '$11,500', choice: 'Standard', before: '$43,900', after: '$48,900', rise: 5000 },
  { label: 'B. Loss deduction tips the choice', other: '$12,500', total: '$17,000', choice: 'Itemized', before: '$43,900', after: '$48,000', rise: 4100 },
  { label: 'C. Already itemizing', other: '$18,000', total: '$22,500', choice: 'Itemized', before: '$42,000', after: '$42,500', rise: 500 },
];

const faqs: [string, string][] = [
  ['What is the 90% rule for gambling losses in 2026?', 'If you itemize on a 2026 federal return, the gambling loss deduction is the smaller of 90% of documented qualifying losses or your reportable gambling winnings for the same year. Report winnings separately from the deduction.'],
  ['Can I deduct gambling losses with the standard deduction?', 'A casual filer who takes the federal standard deduction cannot add a gambling loss deduction. Report your gambling winnings either way, then compare the standard deduction with all eligible itemized deductions.'],
  ['Can I owe federal tax if I broke even?', 'Yes. An even cash result can still increase taxable income because you report the winnings and the deduction is limited. The effect on your return also depends on whether itemizing beats your standard deduction.'],
  ['Do I report winnings if I did not receive a W-2G?', 'Yes. Report taxable gambling winnings even if the payer did not issue Form W-2G. Use your records to account for all reportable winnings and make sure you do not count a form and the same underlying payout twice.'],
  ['Does the 90% rule apply to the return I file in 2027?', 'Yes, for a calendar-year 2026 federal return, which most individuals file in 2027. Select tax year 2026 in your filing software and use the forms and instructions for that year.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2027-01-01" modified="2027-01-01" image={image} alt={alt} faqs={faqs}
      answer={<>For your 2026 federal return, report your gambling winnings even if you take the standard deduction. If you itemize, the loss deduction is the smaller of 90% of your documented qualifying losses or your winnings. Then compare your full Schedule A total with your standard deduction. The allowed loss deduction alone cannot tell you which choice leaves less taxable income.</>}
    >
      <h2>What changed on the federal return you file in 2027?</h2>
      <p>For most individual filers, the tax return you prepare in early 2027 covers January through December 2026. The limit changed for tax years beginning after December 31, 2025. Before the change, qualifying losses could generally be deducted up to winnings when you itemized. Now federal law first reduces qualifying losses to 90% of their amount, then caps that number at winnings. The <a href="https://uscode.house.gov/us/usc/t26/s165/">statute, 26 U.S.C. §165(d)</a>, and <a href="https://www.irs.gov/publications/p529">IRS Publication 529</a> explain the two limits.</p>
      <p>On a casual filer&apos;s federal return, you generally report the full amount of gambling winnings on Schedule 1 and claim any allowable loss deduction separately on Schedule A. If you take the standard deduction, the loss deduction is zero. The standard deduction itself still reduces taxable income in the usual way. Treat your income entry and the deduction choice as two separate steps in the software.</p>

      <h2>Apply the smaller of two numbers</h2>
      <ol>
        <li><strong>Identify reportable winnings for the year.</strong> Reconcile your tax forms with actual records and include taxable winnings that did not generate a form.</li>
        <li><strong>Multiply qualifying, documented losses by 90%.</strong> If the records show $5,000 of qualifying losses, start with $4,500.</li>
        <li><strong>Compare that figure with winnings.</strong> If winnings are also $5,000, an itemizer may claim $4,500. If winnings are $5,000 and qualifying losses are $6,000, 90% of losses is $5,400, so the deduction is capped at $5,000.</li>
      </ol>
      <p>These figures assume your winnings and losses are already determined under the applicable rules. A balance change in an app or a total transferred out of a bank account is a different number. It could include deposits, withdrawals and other adjustments. If your report groups activity into sessions or includes complex transactions, get help interpreting it before entering a total. The year-end cash result alone is insufficient to fill out either schedule.</p>

      <h2>Should you itemize or take the standard deduction?</h2>
      <p>Add the allowed loss deduction to the other deductions you actually qualify to claim on Schedule A. Compare that full total with the standard deduction you qualify for. The IRS lists a <a href="https://www.irs.gov/newsroom/working-families-tax-cuts-individuals-and-workers">2026 base standard deduction</a> of $16,100 for single filers, $24,150 for heads of household and $32,200 for married couples filing jointly. Age, blindness, dependency and some married-filing-separately situations can change the amount or whether you can use it. Check the <Link href="/blog/2026-federal-tax-brackets-standard-deduction">2026 federal tax brackets and standard deduction guide</Link> for the correct year.</p>
      <p>For a single person using the $16,100 base amount and eligible for a $4,500 loss deduction, the other allowed itemized deductions must exceed $11,600 for the combined total to beat the standard deduction. At exactly $11,600, the two deduction amounts are equal in this simplified comparison. The calculation helps you decide which figures to review in your tax software before filing.</p>

      <h3>Same gambling records, three different outcomes</h3>
      <p>Each example is a hypothetical single filer under 65, not blind or a dependent, with $60,000 of adjusted gross income before gambling and $5,000 each of reportable winnings and qualifying losses. The allowed loss amount for an itemizer is $4,500 in all three examples. Other itemized amounts shown are already eligible after their own limits. The examples omit other deductions outside Schedule A, credits, state taxes and any effects of higher AGI. All amounts are in U.S. dollars for tax year 2026.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption>Federal taxable income with and without the same $5,000 of winnings and losses</caption>
          <thead><tr><th scope="col">Record</th><th scope="col">Other Schedule A</th><th scope="col">Schedule A with losses</th><th scope="col">Larger deduction with losses</th><th scope="col">Taxable income without gambling</th><th scope="col">Taxable income with gambling</th></tr></thead>
          <tbody>{scenarios.map(r => <tr key={r.label}><th scope="row">{r.label}</th><td>{r.other}</td><td>{r.total}</td><td>{r.choice}</td><td>{r.before}</td><td>{r.after}</td></tr>)}</tbody>
        </table>
      </div>
      <figure className="not-prose my-6 rounded-xl border border-slate-300 p-4">
        <figcaption className="font-semibold">Increase in federal taxable income in the three hypothetical records</figcaption>
        <ul className="mt-3 space-y-3">
          {scenarios.map(r => (
            <li key={r.label}>
              <div className="flex justify-between gap-4 text-sm"><span>{r.label}</span><strong>${r.rise.toLocaleString('en-US')}</strong></div>
              <div aria-hidden="true" className="mt-1 h-2 rounded-full bg-slate-200"><div className="h-full rounded-full bg-blue-700" style={{ width: `${r.rise / 50}%` }} /></div>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs">U.S. dollars of taxable income, tax year 2026. Author calculations, January 1, 2027. Same assumptions as the table.</p>
      </figure>
      <p>In A, the $11,500 itemized total still falls below $16,100, so all $5,000 of winnings increases taxable income. In B, the filer switches to $17,000 of itemized deductions. That is only $900 more than the standard deduction the filer could have used without gambling, leaving taxable income $4,100 higher. In C, the filer already itemizes. Adding the loss deduction reduces the $5,000 increase to $500. Those are changes in taxable income. Your final tax also depends on tax rates, credits and the rest of the return.</p>
      <p>Winnings can increase adjusted gross income even when Schedule A reduces taxable income. That distinction can matter for income-based benefits or tax provisions. Use our <Link href="/calculators/income-tax">federal income tax calculator</Link> for bracket and standard deduction context, then compare the complete return versions in filing software if you need an itemized estimate.</p>

      <h2>What to collect before you file</h2>
      <p>Download the detailed records behind any year-end statement from each operator. Save Form W-2G where one was issued, and reconcile it with the corresponding entry in your log so the same payout does not count twice. Include <a href="https://www.irs.gov/taxtopics/tc419">taxable winnings</a> that are documented in your own records even if you did not get a form. If federal tax was withheld, enter the withholding from the form in the correct field. Withholding is a payment against tax and does not reduce the amount of winnings you report.</p>
      <p><a href="https://www.irs.gov/publications/p529">IRS Publication 529</a> calls for a diary or similar record with dates, the type and location of activity, winnings and losses, and relevant supporting documentation. Keep usable records such as receipts, tickets, payment statements or transaction detail. A one-line annual statement showing a net loss can help you check the year&apos;s activity, but you still need to reconstruct the separate figures the federal return calls for. If a form looks wrong, request clarification or a correction from the issuer.</p>
      <p>Before filing, confirm you chose 2026 as the tax year, review Schedule 1 for the income entry, and check Schedule A if you itemize. Use the <a href="https://www.irs.gov/forms-pubs/about-schedule-a-form-1040">IRS Schedule A page</a> for the current instructions for your tax year. This article covers casual filers and federal income tax. If gambling is a trade or business, or your state calculates income and losses differently, get guidance for those rules before relying on these examples.</p>
    </ReviewedGuide>
  );
}
