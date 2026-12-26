import type { Metadata } from 'next';
import Link from 'next/link';
import ArticleSchema from '@/components/ArticleSchema';
import EditorialImage from '@/components/EditorialImage';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';

const title = '2026 Education Tax Credits: New SSN Rules';
const description = 'Check whose Social Security number is required for 2026 education tax credits, what to gather for Form 8863, and how the two credits compare.';
const url = 'https://usfinnexus.com/blog/education-tax-credit-ssn-rules-2026';
const image = '/images/education-tax-credit-ssn-rules-2026.webp';
const alt = 'A college student reviewing tuition paperwork at a kitchen table';
const date = '2026-12-08';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: 'article', title, description, url, siteName: 'USFinNexus', publishedTime: date, modifiedTime: date, images: [{ url: image, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [{ url: image, alt }] },
};

const faqs = [
  { question: 'Do both spouses need a work-valid SSN on a joint return?', answer: 'IRS guidance says one spouse needs a work-valid SSN issued before the return due date, including extensions. The other spouse still needs a taxpayer identification number, and a dependent student covered by the claim also needs a qualifying SSN.' },
  { question: 'Does Form 1098-T establish eligibility?', answer: 'No. Use it with the school ledger, payment records and aid documents. You still need to check identification, dependency, qualified expenses and the other rules for the credit you intend to claim.' },
  { question: 'Can I use the same tuition for both credits?', answer: 'The two credits cannot both be claimed for the same student in the same year. A household with different eligible students may qualify for different credits, subject to the applicable limits.' },
];

export default function Page() {
  return <main className="mx-auto max-w-4xl px-4 py-8">
    <ArticleSchema title={title} description={description} url={url} image={`https://usfinnexus.com${image}`} datePublished="2026-12-08" dateModified="2026-12-08" authorName="USFinNexus Editorial Team" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }) }} />
    <article className="prose prose-slate max-w-none">
      <p>Published December 8, 2026 · USFinNexus Editorial Team</p>
      <h1>{title}</h1>
      <p>For tax year 2026, check Social Security numbers before claiming the American Opportunity Tax Credit or Lifetime Learning Credit. IRS guidance requires a work-valid SSN for the taxpayer or one spouse on a joint return and for a dependent student covered by the claim. The number must be issued before the return due date, including extensions.</p>
      <EditorialImage src={image} width={1200} height={630} alt={alt} priority className="h-auto w-full rounded-2xl" />

      <h2>What the IRS reminded taxpayers on December 7</h2>
      <p>The <a href="https://www.irs.gov/newsroom/irs-reminder-get-ready-now-for-2027-filing-season">IRS filing-season reminder</a> calls out identification changes for education credits. It refers to 2026 federal returns, which most taxpayers prepare in 2027. The change comes from <a href="https://www.govinfo.gov/content/pkg/PLAW-119publ21/pdf/PLAW-119publ21.pdf#page=219">section 70606 of Public Law 119-21</a>, enacted in 2025. A school statement reporting tuition does not answer the new identification question. Confirm the person who claims the credit and the student whose expenses support it before estimating an amount.</p>
      <h3>Check the taxpayer, spouse and student in that order</h3>
      <p>Start with the taxpayer who will claim the credit. For a joint return, the <a href="https://www.irs.gov/tax-professionals/eitc-central/new-social-security-number-requirements-for-education-tax-credits">IRS’s detailed identification guidance</a> says the taxpayer or their spouse must have a qualifying SSN. The <a href="https://www.irs.gov/irm/part21/irm_21-006-003r">IRS processing manual</a> explains that the other spouse must still have an identification number, such as an ITIN. Then check the student if the student is claimed as a dependent. A qualifying number on the return for a parent does not fix a missing qualifying number for the dependent student.</p>
      <p>If the card says it is not valid for employment and the person’s immigration status has changed to U.S. citizenship or lawful permanent residence, the IRS directs them to the Social Security Administration to request an unrestricted card. Filing software may accept a number in an input box without knowing whether it meets the credit’s rule. Use the agency that issued the number to resolve a restriction. Store records securely and avoid sending Social Security numbers through ordinary email.</p>

      <h2>Compare the credits before committing to one</h2>
      <p>Use <a href="https://www.irs.gov/forms-pubs/about-form-8863">Form 8863</a> to calculate the credits. The American Opportunity Tax Credit, or AOTC, applies to qualifying students in their first four years of higher education and can be worth up to $2,500 per student before phaseouts. The Lifetime Learning Credit, or LLC, can cover eligible courses taken later, including courses to acquire or improve job skills. Its maximum is $2,000 per return, and it is nonrefundable. Review the <a href="https://www.irs.gov/faqs/childcare-credit-other-credits/education-credits">IRS education-credit FAQs</a> for enrollment and dependency details.</p>
      <p>Check the kind of expense as well as its amount. Required course materials can qualify for AOTC even when purchased outside the school. For LLC, books and supplies generally count only when the school requires payment to the institution as a condition of enrollment or attendance. Keep room and board separate. A card payment for a bookstore purchase can look similar to a tuition payment in your bank history, but the underlying transaction determines how you evaluate it.</p>
      <h3>Three examples show the difference before income limits</h3>
      <p>Assume one student whose net expenses would qualify for either credit, income below the phaseout, and sufficient federal tax liability to use the nonrefundable amount. AOTC equals the first $2,000 of eligible expenses plus 25% of the next $2,000. LLC equals 20% of up to $10,000 of eligible expenses. Each row compares alternatives for a single student.</p>
      <div className="overflow-x-auto"><table>
        <caption>Illustrative federal credits before phaseouts, in U.S. dollars</caption>
        <thead><tr><th scope="col">Net eligible expenses</th><th scope="col">AOTC</th><th scope="col">LLC</th></tr></thead>
        <tbody><tr><th scope="row">$1,500</th><td>$1,500</td><td>$300</td></tr><tr><th scope="row">$3,000</th><td>$2,250</td><td>$600</td></tr><tr><th scope="row">$10,000</th><td>$2,500</td><td>$2,000</td></tr></tbody>
      </table></div>
      <p>For a quick estimate of your federal income tax before applying education credits, use the <Link href="/calculators/income-tax">federal income tax calculator</Link>. Check the income test and use Form 8863 for the credit itself. If you have little or no federal tax liability, compare the nonrefundable limit and verify whether you qualify for any refundable part of AOTC. A credit amount on a worksheet and a cash refund are separate figures.</p>

      <h2>Build a file you can reconcile before submitting</h2>
      <p>Download the tuition statement and a detailed student account ledger. Mark the payment date, academic period, tuition, required fees and any refunds. Include receipts for eligible course materials and proof of payment if it came from another account. Then compare what was paid with each scholarship or grant posted to the account. A tuition balance showing zero tells you the school was paid. You still need to know which funds paid each charge.</p>
      <p>For a student attending two schools in the same year, keep statements for both and combine the documentation before choosing a credit. If you paid a charge in December for classes that start early in the following year, save the school’s term dates and check the IRS timing rules. If a statement looks incomplete, contact the school’s student accounts office and ask for the posting and payment history. Avoid guessing from the date on a statement alone.</p>
      <p>Agree on who will claim the student before anyone submits a return. Compare the student’s planned return and the household’s dependency decision with current IRS guidance. When tax-free aid or a 529 distribution paid part of the bill, identify the expenses tied to each benefit before entering qualified expenses for the credit. For help reviewing the paperwork, see the <Link href="/blog/free-tax-preparation-vita-tce-2027">VITA and TCE tax preparation guide</Link> and ask the site whether your return is in scope.</p>

      <h3>Verify the school’s identifying information</h3>
      <p>Form 8863 asks for school and student information. For AOTC, the law requires the employer identification number of each institution whose qualified expenses you use. Check the school’s identification number on the tuition statement and resolve any mismatch with the school before filing. Keep the statement with your receipts even if the software only asks you to enter a few fields. If no statement arrived, ask the school why and use the IRS instructions to determine whether an exception applies to your case.</p>
      <p>Set up two columns in your worksheet for charges and payments. An invoice can include an amount billed before you actually paid it. A school may also post a scholarship after you first downloaded your statement. Rechecking the account near filing can uncover a credit or adjustment that changes your estimate. Keep the calculation you used and the source of each amount.</p>
      <h3>Review each student separately when the household has more than one</h3>
      <p>Make a separate worksheet for each student. For example, your household might include an undergraduate in a degree program and an adult taking a job-related course. Record each person’s eligibility and net expenses first. Then read the per-student and per-return limits together. If a calculation assumes a separate Lifetime Learning Credit maximum for every student, it overstates what the household can claim.</p>
      <p>Before filing, revisit any assumption you made in December. A financial aid adjustment can change the expenses supported by your receipts. A dependency decision can change who puts the student on a return. If either changes, rerun the worksheet from the original documents and check that your tax software carries the right student and credit to Form 8863. Save that calculation with the return so you can reconstruct why the reported amount differs from the original tuition statement.</p>
      <h2>Frequently asked questions</h2>
      {faqs.map(({ question, answer }) => <section key={question}><h3>{question}</h3><p>{answer}</p></section>)}
      <p>This guide is general educational information. Verify the current Form 8863 instructions, your filing status, and eligibility before filing. Consult a qualified tax professional for questions about identification, dependency or coordinating multiple benefits.</p>
    </article>
  <ContextualInternalLinks currentSlug="education-tax-credit-ssn-rules-2026" showBlogs showCalculators /></main>;
}
