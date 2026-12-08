import Link from 'next/link';
import { StoryPage, storyMetadata, type Story } from '../_components/StoryPage';

const story: Story = {
  slug: '1099-k-personal-items-sold-at-loss',
  title: '1099-K for Personal Items Sold at a Loss: 2026 Tax Guide',
  description: 'Sold used items online in 2026? Reconcile Form 1099-K to your records, separate gains from personal losses, and prepare your 2027 federal return.',
  category: 'Taxes',
  alt: 'A used camera, folded denim, receipts and a phone on a worktable',
  faq: [
    ['Do I owe federal tax if I sold a personal item for less than I paid?', 'A personal item sold for less than its basis generally produces no taxable gain. The personal loss is generally nondeductible. If the proceeds appear on Form 1099-K, follow the federal instructions for reporting the proceeds from personal items sold at a loss.'],
    ['Can I subtract a loss on one personal item from a gain on another?', 'Generally no. Calculate the outcome separately for each personal item. Report taxable gains on Form 8949 and Schedule D and follow the separate IRS reporting instructions for proceeds from personal items sold at a loss.'],
    ['What if Form 1099-K includes money from friends or family?', 'Reconcile the amount to the underlying payments. A genuine gift or shared-expense reimbursement generally is not income. If incorrectly included, ask the issuer for a corrected form and keep records of your request and the payments.'],
  ],
};

export const metadata = storyMetadata(story, '2026-12-09');

export default function Page() {
  return (
    <StoryPage story={story} datePublished="2026-12-09">
      <p>If you sold your own used belongings for less than you paid, you generally owe no federal income tax on those sales. A Form 1099-K can still show the proceeds. Separate each personal loss from any taxable gains, reconcile the gross amount to your records, and use the IRS reporting instructions for the return you file in 2027.</p>

      <h2>What the December IRS reminder means for online sellers</h2>
      <p>On December 7, 2026, the IRS reminded people preparing their 2026 returns to keep records that distinguish sales and services from personal transfers. If you used the same marketplace or payment app to sell old belongings and receive payments for work, the form’s gross amount is a starting point. Your records show how each payment should be handled. Read the <a href="https://www.irs.gov/newsroom/irs-reminder-get-ready-now-for-2027-filing-season">December 7 IRS filing-season reminder</a> alongside the <a href="https://www.irs.gov/businesses/what-to-do-with-form-1099-k">IRS instructions for using Form 1099-K</a>.</p>
      <p>The December reminder restates the applicable reporting threshold for third-party settlement organizations. They generally must issue Form 1099-K when payments for goods or services exceed $20,000 and the number of transactions exceeds 200 for the year. A payment card processor has different reporting rules, and a form can still arrive below the federal threshold. The threshold governs reporting by the issuer. Taxable gains and business income can still need to be reported when no form arrives.</p>
      <p>This guide covers ordinary belongings bought for personal use. A camera you used for family photos fits that description. A camera you bought to resell for profit, or equipment you depreciated for business, raises different questions. Classify the sale based on the item’s purpose and history before you calculate the result. If you used it for both work and personal purposes, retain the purchase and use records and get help with the classification.</p>

      <h2>Reconcile the form one transaction at a time</h2>
      <h3>Start with gross payments, then account for the difference</h3>
      <p>Download the platform’s yearly activity and payout history. Compare the gross payments in the activity file with Box 1a on Form 1099-K. A bank statement tells you what landed in your account after the platform’s deductions. Keep it next to the activity report, where you can see how refunds, charges and fees affected the payout. If a single payout bundles several orders, trace each order separately.</p>
      <p>For each sale, record the item, date acquired, date sold, original purchase cost, gross proceeds and documented fees. Keep the original invoice or order confirmation with the marketplace sale record. If a receipt is missing, check old emails, retailer histories and card statements. A card entry can support a purchase, but may need an itemized record if it covers several products. Keep assumptions or unresolved amounts separate from evidence.</p>
      <h3>Mark a personal loss, a personal gain or another payment type</h3>
      <p>Work out each item’s proceeds and basis, using documented adjustments where applicable. Make separate groups for personal losses, personal gains, business transactions and amounts you believe were reported in error. A shared dinner reimbursement belongs in a different group from proceeds from selling used furniture. Maintain the records that show what the payment represented, especially if its description in the app was vague.</p>

      <h2>Three sales on the same Form 1099-K</h2>
      <p>Suppose one marketplace reports all three of the following sales. Assume each item was bought for personal use, you have receipts, the purchase price is the basis, and there are no fees, shipping adjustments or refunds. Subtract the basis from proceeds for each row before adding amounts for any reporting group.</p>
      <div className="overflow-x-auto">
        <table>
          <caption>Illustrative federal reporting worksheet for 2026 personal sales</caption>
          <thead><tr><th scope="col">Item</th><th scope="col">Gross proceeds</th><th scope="col">Basis</th><th scope="col">Result</th><th scope="col">Reporting group</th></tr></thead>
          <tbody>
            <tr><th scope="row">Used camera</th><td>$230</td><td>$600</td><td>−$370</td><td>Personal loss</td></tr>
            <tr><th scope="row">Used instrument</th><td>$420</td><td>$300</td><td>$120</td><td>Personal gain</td></tr>
            <tr><th scope="row">Used desk</th><td>$180</td><td>$500</td><td>−$320</td><td>Personal loss</td></tr>
          </tbody>
        </table>
      </div>
      <p>The platform’s reported gross total is $830. Proceeds from the two loss sales are $410, and those two losses generally provide no deduction. The instrument has a $120 gain. Subtracting the total purchase cost from the $830 would hide that gain. Keep the $420 instrument proceeds and $300 basis together when you prepare the capital-gain forms. Put the $410 in your separate worksheet for personal-loss proceeds.</p>
      <p>If you use the <Link href="/calculators/income-tax">federal income tax calculator</Link> for a broad estimate before filing, keep this worksheet separate. The calculator estimates tax from the inputs you supply. It does not classify marketplace transactions or report them on your forms. If one item produced a gain, use the <Link href="/blog/capital-gains-tax-rates-2026">2026 federal capital gains guide</Link> to understand why holding period can affect the rate.</p>

      <h3>Handle a bundle or an incomplete receipt</h3>
      <p>A single order can include several items with different purchase histories. For instance, a buyer might pay one price for a camera and a lens you acquired separately. Start with the marketplace listing and any item prices you agreed on with the buyer. If those records do not establish the split, document how you arrived at any allocation and keep the material that supports it. The tax result can depend on the allocation when some items gained value and others lost value.</p>
      <p>Use the same care when an original purchase included a bundle. Record which items you still own so that you do not reuse the entire purchase cost when another item sells later. If the amount is significant and you cannot substantiate the basis, ask a tax professional how to handle the missing documentation before filing.</p>

      <h2>Where the amounts go on the federal return</h2>
      <p>For personal items sold at a loss that appear on Form 1099-K, current IRS guidance directs taxpayers to the entry at the top of Form 1040 Schedule 1 for such proceeds and amounts reported in error. That entry uses the relevant proceeds amount, such as $410 in the example. Entering the $690 combined losses as a deduction would misstate the result. For taxable gains, the IRS directs taxpayers to Form 8949 and Schedule D. Check the final tax-year 2026 instructions and your software’s interview when you file.</p>
      <p>The <a href="https://www.taxpayeradvocate.irs.gov/get-help/filing-returns/i-received-a-form-1099-k/">Taxpayer Advocate Service guide to Form 1099-K</a> also explains the distinction between the two sets of instructions. If your sales report includes a selling fee, keep the fee detail. Reconcile the reported amount first and then apply the documented fee once when figuring the result, following the IRS instructions. Recording the fee twice, once through a lower payout and once through another adjustment, can distort the gain.</p>

      <h2>What to do if the issuer made a mistake</h2>
      <p>Ask the issuer for a correction if the form lists the wrong taxpayer, duplicates transactions or includes payments it should have excluded. Keep the original form, any corrected version and a copy of your request. If a platform reports two forms for the same account, compare the issuer and the transaction list before assuming that the second form is a duplicate. Two distinct processors can legitimately report different receipts.</p>
      <p>If you cannot obtain a correction, use the <a href="https://www.irs.gov/businesses/what-to-do-with-form-1099-k">IRS guidance for an incorrect Form 1099-K</a> to handle the incorrectly reported amount. If one form mixes an error with legitimate sale proceeds, document which amount is wrong and handle the valid proceeds by transaction type. Keep a copy of the completed reconciliation with your return so you can explain the difference between the issuer’s total and the income you reported.</p>
      <p>Before filing, review the matching tax year on each form and save the basis records, order confirmations and platform export together. If you are missing other filing documents, our <Link href="/blog/missing-w2-or-1099-r-2027">missing tax forms guide</Link> explains the separate steps for wage and retirement forms. Review the return for any repeated entries if your software imported transactions from a marketplace and you also entered them manually.</p>
    </StoryPage>
  );
}
