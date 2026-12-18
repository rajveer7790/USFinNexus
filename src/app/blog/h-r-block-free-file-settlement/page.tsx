import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/h-r-block-free-file-settlement';
const url = 'https://usfinnexus.com' + path;
const title = 'Do You Qualify for the H&R Block Free File Settlement?';
const description = 'Check the December 2026 H&R Block settlement criteria, estimated $13.50 payment per eligible transaction and how to verify a notice safely.';
const image = '/images/h-r-block-free-file-settlement.webp';
const alt = 'Unmarked envelope and a tax preparation receipt beside a laptop';
const date = '2026-12-18';
const announcement = 'https://ag.ny.gov/press-release/2026/attorney-general-james-secures-5-million-hr-block-misleading-consumers';
const agreement = 'https://ag.ny.gov/sites/default/files/settlements-agreements/hrb-digital-llc-and-hrb-tax-group-inc-assurance-of-discontinuance-2026_0.pdf';
const pennsylvania = 'https://www.attorneygeneral.gov/taking-action/ag-sunday-announces-5-million-multistate-settlement-with-h-r-block-for-steering-eligible-consumers-away-from-free-tax-filing-services/';
const ftcCase = 'https://www.ftc.gov/legal-library/browse/cases-proceedings/hr-block-matter';
const recoveryScams = 'https://consumer.ftc.gov/articles/refund-and-recovery-scams';
const irsFree = 'https://www.irs.gov/e-file-do-your-taxes-for-free';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: {
    type: 'article', title, description, url, siteName: 'USFinNexus',
    publishedTime: date, modifiedTime: date,
    images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [{ url: 'https://usfinnexus.com' + image, alt }] },
});

const faqs: [string, string][] = [
  ['Do I need to submit an H&R Block settlement claim now?', 'The state attorneys general say the administrator will contact eligible consumers and distribute restitution directly. The published agreement does not require an initial claim form from consumers. Follow any later instructions only after you verify the administrator through an official state source.'],
  ['Is January 10, 2027 the settlement payout date?', 'January 10 is when the agreement takes effect. H&R Block must fund the settlement within 30 days of that date. The oversight committee reviews the timing of consumer payments separately, and the agreement does not specify a date when everyone will be paid.'],
  ['What if I filed jointly or moved since filing?', 'The agreement covers qualifying individual or joint returns. A joint return does not by itself create two transactions. The administrator will use company records and a national change-of-address check. If you cannot access an old address or inbox, watch for verified contact instructions from your attorney general.'],
  ['Can I use the IRS refund tracker to check this payment?', 'No. The payment is restitution for a qualifying tax software transaction. The IRS refund tracker follows your federal tax refund. Use your state attorney general’s official updates for the settlement administrator and payment instructions.'],
];

export default function Page() {
  return (
    <ReviewedGuide
      title={title} description={description} path={path} published="2026-12-18" modified="2026-12-18"
      image={image} alt={alt} faqs={faqs}
      answer={<>If you qualified for H&amp;R Block’s IRS Free File product but were steered into paying for its online software for tax year 2016, 2017 or 2018, you may be covered. State officials estimate about $13.50 per eligible transaction. The administrator is expected to contact eligible customers directly. Start with the <a href={announcement}>December 15 announcement</a> before trusting a payment message.</>}
    >
      <h2>What the December 15 settlement covers</h2>
      <p>The New York attorney general and other participating attorneys general announced a $5 million consumer restitution fund on December 15, 2026. They investigated how H&amp;R Block marketed its online tax-preparation products to people looking for the federal Free File program. A taxpayer could find the company’s commercial software while searching for free filing, enter personal and tax information, then learn that the commercial free version would not handle their return. The settlement provides partial repayment on qualifying software transactions. It does not reopen anyone’s tax return.</p>
      <p>The company’s IRS Free File offering and the company’s own free online product had different eligibility criteria. That distinction explains how a customer could qualify for the first but be told they could not finish for free in the second. The <a href={agreement}>signed state agreement</a> sets the controlling definition of a covered consumer in Section I and the payment process in Section IV. The initial announcements describe expected payments, while the states’ oversight committee approves the distribution plan.</p>

      <h2>Check the tax year, product and payment</h2>
      <p>Begin with the return year printed on the document. For example, a return for 2018 could have been filed during 2019. Then confirm which filing service you used. Before concluding that a receipt qualifies, see whether your records support each of these points from the agreement.</p>
      <ol>
        <li>The return was for tax year 2016, 2017 or 2018.</li>
        <li>You met the applicable criteria for H&amp;R Block’s product in the IRS Free File program for that year.</li>
        <li>You began the return through the company’s own free do-it-yourself online product.</li>
        <li>The software told you that you could not finish in the free product, and you subsequently paid to use the company’s online software.</li>
        <li>You had never used H&amp;R Block’s IRS Free File product in a prior tax year.</li>
      </ol>
      <p>A charge from an H&amp;R Block office or an expense in a newer year does not establish a covered transaction. The same applies to starting in a paid tier of your own choosing. A receipt labeled only with the company name may confirm a charge but still leave the software tier and the upgrade path unclear. Current IRS Free File criteria also cannot tell you whether you met a specific company offer in 2016, 2017 or 2018.</p>

      <h3>Which records are worth checking?</h3>
      <p>Look for the return’s cover page, a software order confirmation, an emailed upgrade prompt, or a paid-product receipt. If you kept a bank or card statement, match the charge to your filing records so you can distinguish a software order from a different service. Create a private note with the tax year, product and email or mailing address you had at the time. Keep the actual return, Social Security numbers and account details out of ordinary email or public posts.</p>
      <p>You may have enough information to recognize a legitimate notice even if you cannot reconstruct every screen in the old filing process. The agreement calls for H&amp;R Block to supply records to the administrator. Treat your own documents as reference material in case you later need to explain a discrepancy through a verified channel. Wait for official instructions before sending anything.</p>

      <h2>How much could the payment be?</h2>
      <p>The <a href={pennsylvania}>Pennsylvania attorney general</a> puts the estimate at about $13.50 per eligible transaction. The table uses that figure to show why the number of qualifying transactions matters more than how much you remember paying. These are illustrations using simple multiplication. They do not confirm that anyone has multiple qualifying transactions.</p>
      <div className="overflow-x-auto">
        <table>
          <caption>Illustrations based on an estimated $13.50 per qualifying transaction</caption>
          <thead><tr><th scope="col">Transactions the administrator confirms</th><th scope="col">Illustrative settlement payment</th></tr></thead>
          <tbody>
            <tr><th scope="row">One</th><td>$13.50</td></tr>
            <tr><th scope="row">Two</th><td>$27.00</td></tr>
            <tr><th scope="row">Three</th><td>$40.50</td></tr>
          </tbody>
        </table>
      </div>
      <p>If a couple filed one joint return, seeing both names on it does not establish two software transactions. Likewise, multiple line items on a receipt may refer to one purchase. The published estimate does not promise the original price back, and the states’ oversight committee has discretion over the distribution. Keep any expected settlement money out of your spending plan until you receive it.</p>

      <h2>When payments start and what to do if you moved</h2>
      <p>The agreement takes effect January 10, 2027. It gives H&amp;R Block 30 days from that date to fund the settlement and 60 days to submit its proposed contract with the administrator for state review. Neither interval is the consumer payment calendar. The agreement describes email outreach, address checks, electronic payment through Venmo and PayPal, and checks for remaining payments. It also requires a settlement website and a way to contact the administrator.</p>
      <p>If you moved, keep track of the old mailing address and email that you used to file. Section IV calls for checking company records against the National Change of Address database and using the newer address, with outreach to both addresses if needed. If you no longer have access to an old inbox, check your state attorney general’s official website for an administrator contact once published. Ask how to verify or update contact details before handing over private records.</p>

      <h3>Verify any payment message before you respond</h3>
      <p>Use a state attorney general’s website you opened independently to verify the sender and the official settlement site. An email may be part of the real process, but its logo, a plausible dollar amount, or a familiar payment-app name cannot authenticate it. Stop if someone asks you to pay a release fee, send money first, or disclose a password or verification code. The <a href={recoveryScams}>FTC’s recovery-scam guidance</a> explains how to handle requests like these. The states’ $5 million settlement also differs from the <a href={ftcCase}>FTC’s separate January 2025 H&amp;R Block order</a>. Verify which case a notice names before acting.</p>

      <h2>Separate your next tax return from the settlement</h2>
      <p>If you’re preparing to file your 2026 federal return in 2027, start with the <a href={irsFree}>official IRS free filing options</a>. Compare the provider’s eligibility criteria, coverage for the forms you actually need and whether state filing adds a fee before creating an account. If you want in-person help, the <Link href="/blog/free-tax-preparation-vita-tce-2027">guide to free VITA and TCE tax preparation</Link> explains how to find a site and confirm whether it can handle your return.</p>
      <p>For budgeting before you file, use the <Link href="/calculators/income-tax">federal income tax calculator</Link> to estimate tax for the appropriate year. Keep that estimate, any filing fee and any settlement payment in separate columns. The tax calculator helps you plan for federal tax liability. Settlement eligibility depends on the old software purchase and the agreement, while a preparer’s fee depends on the service you choose now.</p>
    </ReviewedGuide>
  );
}
