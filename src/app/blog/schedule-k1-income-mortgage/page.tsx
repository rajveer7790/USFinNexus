import type { Metadata } from 'next';
import Link from 'next/link';
import ArticleSchema from '@/components/ArticleSchema';
import EditorialImage from '@/components/EditorialImage';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';

const title = 'Schedule K-1 Income for a Mortgage: Fannie Mae Rules';
const description = 'Using Schedule K-1 income for a mortgage? See Fannie Mae’s December 2 verification change, what to document, and how qualifying income affects DTI.';
const url = 'https://usfinnexus.com/blog/schedule-k1-income-mortgage';
const image = '/images/schedule-k1-income-mortgage.webp';
const alt = 'Business owner reviewing mortgage and tax paperwork with a loan officer';
const faqs = [
  { question: 'Can you use K-1 income for a mortgage?', answer: 'Yes, if the lender can document that the income meets the loan program’s requirements. Under Fannie Mae’s less-than-25% rules, the lender looks for consistent distributions or adequate business liquidity to support the amount used to qualify.' },
  { question: 'How do you calculate K-1 income for a mortgage?', answer: 'Ask the lender what monthly amount it can count after reviewing the returns, income history and documentation of access to earnings. Use that confirmed figure in the denominator of your DTI estimate. The form alone does not establish the amount.' },
  { question: 'Does a rental-only K-1 require employment verification?', answer: 'Fannie Mae does not require this verification when rental income is the only income reported on the Schedule K-1. The lender still reviews the applicable tax documentation and qualifying income.' },
];
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { type: 'article', title, description, url, publishedTime: '2026-12-04', modifiedTime: '2026-12-04', images: [{ url: image, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [{ url: image, alt }] },
};
export default function Page() {
  return <main className="mx-auto max-w-4xl px-4 py-8">
    <ArticleSchema title={title} description={description} url={url} image={`https://usfinnexus.com${image}`} datePublished="2026-12-04" dateModified="2026-12-04" authorName="USFinNexus Editorial Team" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }) }} />
    <article className="prose prose-slate max-w-none">
      <p>Published December 4, 2026 · USFinNexus Editorial Team</p>
      <h1>{title}</h1>
      <p>Fannie Mae now explicitly requires lenders to verify ongoing employment or business activity when a borrower uses Schedule K-1 income from a business they own less than 25% of to qualify. The change applies to applications dated December 2, 2026, or later. A K-1 reporting only rental income is exempt from this verification requirement.</p>
      <EditorialImage src={image} width={1200} height={630} alt={alt} priority className="h-auto w-full rounded-2xl" />

      <h2>What changed on December 2?</h2>
      <p>Fannie Mae announced the change on October 7 in <a href="https://singlefamily.fanniemae.com/media/48216/display">Selling Guide Announcement SEL-2026-09</a>. It specified a late-stage verification requirement for borrowers who rely on K-1 income from a business they own less than 25% of. Separately, the announcement gave lenders immediate flexibility in how they complete employment verification. That flexibility and the December 2 application date are two separate provisions.</p>
      <p>Ask your lender to confirm that it is underwriting your application for delivery to Fannie Mae and which date it has recorded for the application. Other programs use their own guides. The relevant December date is the application date, while the verification windows below are measured against the date on the mortgage note. A preapproval conversation and a closing appointment each serve different purposes.</p>

      <h2>Which verification window applies to you?</h2>
      <h3>You qualify with business income from the K-1</h3>
      <p>The <a href="https://guide-selling.fanniemae.com/sel/b3-3.1-04/verbal-verification-employment">Fannie Mae employment verification section</a> uses a 120-calendar-day window on or before the note date for borrowers qualifying with Schedule K-1 income under 25% ownership or self-employment income. For a business owner or operator, the evidence must confirm that the business exists and support continued engagement in the activity producing the qualifying income. Your lender chooses a reasonable, verifiable method appropriate to the business and income.</p>
      <h3>You also use wages from the same business</h3>
      <p>If you own less than 25% and qualify using both wages and K-1 income from the same business, Fannie Mae directs the lender to the employment-income verification rules. That section generally uses a window of 10 business days before the note date for employment income. The guide also addresses validated employment and verification obtained after closing and before loan delivery, so let your lender set the check date and method. If you also have a job at a different employer, identify the sources separately so the lender can apply the appropriate rules to each.</p>
      <p>Exactly 25% falls on the higher-ownership side of the verification rule. At that point, the less-than-25% treatment described here is no longer the applicable path. If your ownership has changed, bring the dates and supporting records to the lender early. An old tax schedule may show a different ownership share than you hold when you apply.</p>

      <h2>What the lender needs to count the income</h2>
      <p>The <a href="https://selling-guide.fanniemae.com/sel/b3-3.4-19/schedule-k-1-income">Schedule K-1 income section</a> generally requires the most recent two years of signed personal federal income tax returns and Schedule K-1 forms, with a minimum two-year income history. For a rental-only K-1, the documentation provision calls for one year of signed individual federal returns and Schedule K-1. The verification exception addresses the employment check. Ask your lender how it will document the rental income history and what amount it expects to use.</p>
      <p>Income allocated to you for tax reporting and money you can actually draw from the business are separate questions. Fannie Mae looks for evidence that income was distributed to you consistently with what the lender will use, or that the business has enough liquidity to support withdrawing earnings. The lender has discretion over how it confirms liquidity. Ask which records it wants before sending a large batch of statements.</p>
      <p>Make a short record of each business name, your ownership percentage, the income shown for each tax year, actual distributions and any wages you receive from that entity. Mark a change in ownership or compensation next to the year it occurred. If a deposit bundled distributions from different periods, keep the supporting explanation nearby. This lets the lender tie the numbers to records and gives you a way to understand why its qualifying figure may differ from the tax form.</p>

      <h2>How much could qualifying income change your DTI?</h2>
      <p>Start with the same proposed payment and debt in each scenario. Suppose a borrower has $8,000 in monthly qualifying gross wages, a $2,650 proposed housing obligation and $750 in other monthly debt. The $2,650 is an assumed total housing obligation, including principal and interest, property taxes, homeowners insurance and any applicable mortgage insurance or HOA dues. In each row divide $3,400 by the total qualifying monthly income. The amounts are hypothetical.</p>
      <div className="overflow-x-auto"><table>
        <caption>Illustrative monthly debt-to-income comparisons</caption>
        <thead><tr><th scope="col">K-1 income accepted per month</th><th scope="col">Total qualifying income per month</th><th scope="col">Total debt per month</th><th scope="col">Estimated DTI</th></tr></thead>
        <tbody>
          <tr><th scope="row">$0</th><td>$8,000</td><td>$3,400</td><td>42.5%</td></tr>
          <tr><th scope="row">$600</th><td>$8,600</td><td>$3,400</td><td>39.5%</td></tr>
          <tr><th scope="row">$1,200</th><td>$9,200</td><td>$3,400</td><td>37.0%</td></tr>
        </tbody>
      </table></div>
      <p>Use our <Link href="/calculators/dti">debt-to-income calculator to test the payment with and without K-1 income</Link>. First enter income you know the lender has accepted. Then model a lower and higher K-1 amount while keeping the proposed payment and other debts constant. These percentages describe the examples and do not predict approval. Your own spending plan should also reflect cash flow, including the months when distributions arrive and the months when they do not.</p>

      <h2>What to ask during preapproval</h2>
      <p>Ask which income sources your lender has reviewed, what monthly amount it is using from the business, and which documents are still outstanding. If no one has reviewed the K-1 yet, treat the selling price discussed in an initial conversation as provisional. Our <Link href="/blog/mortgage-preapproval-prequalification">mortgage preapproval and prequalification guide</Link> explains the distinction between the early estimate and a lender’s more detailed review.</p>
      <p>Before making an offer, check how the lender will handle verification if the closing date moves. If your role, distributions, wages or ownership changes between application and closing, report the change promptly and ask how it affects the calculation. Send signed tax documents and other sensitive records through the secure channel your lender provides. Keep a copy of your submission list so you can follow up about an outstanding item without resending everything.</p>
      <p>Finally, plan for the mortgage payment during a month when the business keeps cash for expenses. An annual distribution may be usable for underwriting and still arrive on a very different schedule from your mortgage bill. Working through that timing now gives you a better picture of the savings you would need after closing.</p>

      <h3>Keep an income scenario you can afford without a distribution</h3>
      <p>A useful follow-up to the lender’s calculation is to put your own paychecks and business distributions on a monthly calendar. Start with the months when only your regular wages arrive. Subtract the proposed housing payment, required debt payments and ordinary household costs. A month that runs short shows how much you would need from savings or an earlier distribution, even if your full-year income looks comfortable. Then look ahead to months when insurance premiums, tax payments or business expenses come due together.</p>
      <p>If your lender estimates a smaller qualifying distribution than you expected, ask what drove the difference. A missing document, an income-history issue and an ownership change call for different responses. Get the updated monthly amount before running the calculator again. If the amount is still uncertain near an offer deadline, use the wages-only scenario to see how sensitive the deal is to the lender’s decision.</p>

      <h2>Frequently asked questions</h2>
      {faqs.map(({ question, answer }) => <section key={question}><h3>{question}</h3><p>{answer}</p></section>)}
      <p><em>This article is for general education. It does not provide individual mortgage, tax or financial advice. Confirm which program, documentation and underwriting requirements apply to your application with your lender.</em></p>
    </article>
  <ContextualInternalLinks currentSlug="schedule-k1-income-mortgage" showBlogs showCalculators /></main>;
}
