import type { Metadata } from 'next';
import Link from 'next/link';
import ArticleSchema from '@/components/ArticleSchema';
import Breadcrumbs from '@/components/Breadcrumbs';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';

const path = '/blog/missing-w2-or-1099-r-2027';
const url = `https://usfinnexus.com${path}`;
const title = 'Missing or Incorrect W-2 or 1099-R? A 2027 Filing Guide';
const description = 'Missing a 2026 W-2 or 1099-R, or received a wrong one? Learn who to call, when to use IRS Form 4852 and what to do if a correction arrives later.';
const published = '2026-12-06';
const image = 'https://usfinnexus.com/images/2026-schedule-1a-filing-checklist.webp';

export const metadata: Metadata = completeEditorialMetadata({
  title, description, alternates: { canonical: url },
  openGraph: { type: 'article', locale: 'en_US', title, description, url, siteName: 'USFinNexus', publishedTime: published, modifiedTime: published, images: [{ url: image, width: 1200, height: 630, alt: 'Tax documents, a paper checklist and a calculator' }] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
});

export default function Page() {
  return <div className="max-w-4xl mx-auto py-7 sm:py-9">
    <ArticleSchema title={title} description={description} url={url} image={image} datePublished="2026-12-06" dateModified="2026-12-06" authorName="USFinNexus Editorial Team" />
    <Breadcrumbs items={[{ name: 'Blog', item: '/blog' }, { name: title, item: path }]} />
    <article className="prose prose-slate max-w-none">
      <header className="fn-article-head">
        <span className="fn-article-kicker">Taxes</span>
        <h1>{title}</h1>
        <p className="fn-article-deck">{description}</p>
        <div className="fn-article-byline"><span>By USFinNexus Editorial Team</span><time dateTime={published}>December 6, 2026</time></div>
      </header>
      <p><strong>Quick answer:</strong> For a missing or incorrect 2026 W-2 or 1099-R, check your IRS online account if the form is unavailable by February 1, 2027 or is incorrect. If the form or correction is not there, contact the employer or retirement payer. If you still do not have the form or correction by the end of February 2027, the <a href="https://www.irs.gov/taxtopics/tc154">IRS says you may call 800-829-1040</a>. If the document does not arrive in time to file, Form 4852 may substitute for it. That substitute does not establish your qualified overtime or tips deduction.</p>

      <h2>1. Check your IRS account, then ask the issuer</h2>
      <p>Check the tax year and your mailing address. If the form is unavailable by February 1, 2027 or appears incorrect, look for the form or correction in your <a href="https://www.irs.gov/payments/online-account-for-individuals">IRS Online Account</a>. If it is not there, contact the issuer. Use a verified contact for payroll or for the retirement plan, IRA custodian or other payer. If you already have the form, name the exact box you think is wrong and explain why. Ask for a corrected Form W-2c or corrected Form 1099-R as appropriate. Record when you called, whom you spoke with and how they said the correction would arrive.</p>
      <div className="overflow-x-auto"><table>
        <caption>Which records to gather for the missing or disputed 2026 form</caption>
        <thead><tr><th scope="col">Form</th><th scope="col">Contact</th><th scope="col">Keep for reconciliation</th></tr></thead>
        <tbody>
          <tr><th scope="row">W-2 or W-2c</th><td>Employer or payroll department</td><td>Final pay stub with 2026 year-to-date totals, original form if available and the correction request</td></tr>
          <tr><th scope="row">1099-R</th><td>Retirement plan, custodian or other payer</td><td>2026 distribution and withholding statements, rollover records if relevant and the original form if available</td></tr>
        </tbody>
      </table></div>
      <p>A bank deposit is not a substitute for an annual wage or distribution statement. For example, a pension payer may send you $9,500 after withholding $500 on a $10,000 gross distribution. The deposit alone will not tell you the gross distribution, the tax withheld or the taxable amount. Ask the payer to clarify a disputed distribution code or rollover classification rather than guessing from the deposit. The <Link href="/blog/retirement-income-taxes-2026">retirement income tax guide</Link> explains why the source of a payment matters.</p>

      <h2>2. Contact the IRS if February ends without a fix</h2>
      <p>Have your identifying information and the employer or payer’s name, address and phone number ready. For a missing W-2, also have your work dates and any relevant wage and withholding records. The IRS can ask the employer or payer to send the missing or corrected document and provide Form 4852 instructions. The <a href="https://www.irs.gov/filing/if-you-dont-get-a-w-2-or-your-w-2-is-wrong">IRS W-2 help page</a> describes additional ways to contact the agency.</p>

      <h2>3. Use Form 4852 only for the forms it covers</h2>
      <p><a href="https://www.irs.gov/forms-pubs/about-form-4852">Form 4852</a> can substitute for a missing or incorrect W-2, W-2c or 1099-R. It is not a general substitute for Forms 1099-NEC, 1099-K or other information returns. If a covered form is not available in time to file, use your records to estimate the relevant wages or distributions and withholding. Keep the records that support the estimates and document what you did to obtain the correct form. Follow the return and software instructions for attaching or submitting the substitute.</p>
      <p><strong>Special rule for 2026 tips and overtime:</strong> IRS Topic 154 says Form 4852 cannot be used to determine deductible qualified tips or overtime. Do not claim a Schedule 1-A amount solely from your Form 4852 wage estimate. Qualified tips that were not reported to your employer and are properly reported on <a href="https://www.irs.gov/forms-pubs/about-form-4137">Form 4137</a> can be used in figuring the qualified tips deduction. Check the separate reporting rules and ask payroll to clarify or correct the information. See the <Link href="/blog/2026-schedule-1a-filing-checklist">2026 Schedule 1-A records checklist</Link> for the next step.</p>

      <h2>4. Compare the correction with what you filed</h2>
      <p>Once you have reliable gross income and withholding records, use the <Link href="/calculators/income-tax">federal income tax calculator</Link> to plan for a possible balance due. Keep the estimate separate from the documents and figures you use to file your return.</p>
      <p>If the final form arrives before you submit, reconcile it first. If it arrives after you file and differs from your estimates, the IRS instructs you to file <a href="https://www.irs.gov/forms-pubs/about-form-1040x">Form 1040-X</a>. Keep the substitute, the corrected form and the evidence you used together, and check separately whether you need to amend a state return. If you need in-person help, see the <Link href="/blog/free-tax-preparation-vita-tce-2027">VITA and TCE tax preparation guide</Link> for eligibility and services.</p>
      <p><strong>Scope:</strong> This guide covers 2026 U.S. federal individual returns generally filed in 2027. It is educational information, not individualized tax advice.</p>
    </article>
  <ContextualInternalLinks currentSlug="missing-w2-or-1099-r-2027" showBlogs showCalculators /></div>;
}
