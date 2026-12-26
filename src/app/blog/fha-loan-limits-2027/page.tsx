import type { Metadata } from 'next';
import Link from 'next/link';
import LoanLimitCheck from '@/app/calculators/mortgage-calculator/LoanLimitCheck';
import ArticleSchema from '@/components/ArticleSchema';
import EditorialImage from '@/components/EditorialImage';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';

const title = '2027 FHA Loan Limits Calculator: County Limit Check';
const description = 'Compare your FHA base loan with a verified 2027 county limit. See the $556,010 floor, high-cost ceiling, and case-number timing.';
const url = 'https://usfinnexus.com/blog/fha-loan-limits-2027';
const image = '/images/fha-loan-limits-2027.webp';
const alt = 'A bungalow and a duplex on an American residential street';
const faqs = [
  { question: 'What is the FHA loan limit for 2027?', answer: 'The 2027 one-unit forward mortgage floor is $556,010 and the ordinary high-cost ceiling is $1,283,100. Your applicable limit depends on the property location and unit count. Special exception areas use separately adjusted forward limits.' },
  { question: 'When do the 2027 FHA limits take effect?', answer: 'HUD applies the 2027 limits to FHA case numbers assigned on or after January 1, 2027. Ask your lender which assignment date applies to your file if your transaction spans the year-end change.' },
  { question: 'Is the FHA loan limit the most I can pay for a home?', answer: 'The limit applies to the loan amount under the program. A higher purchase price can fit under the limit if your down payment reduces the base loan enough. Lender underwriting and cash requirements still apply.' },
];
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { type: 'article', title, description, url, publishedTime: '2026-12-05', modifiedTime: '2026-12-08', images: [{ url: image, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [{ url: image, alt }] },
};
export default function Page() {
  return <main className="mx-auto max-w-4xl px-4 py-8">
    <ArticleSchema title={title} description={description} url={url} image={`https://usfinnexus.com${image}`} datePublished="2026-12-05" dateModified="2026-12-08" authorName="USFinNexus Editorial Team" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }) }} />
    <article className="prose prose-slate max-w-none">
      <p>Published December 5, 2026 · USFinNexus Editorial Team</p>
      <h1>{title}</h1>
      <p>The 2027 FHA loan limit for a one-unit property starts at $556,010 in floor areas and reaches $1,283,100 at the ordinary high-cost ceiling. The update applies to FHA case numbers assigned on or after January 1, 2027. Check the property’s county and unit count before you use either figure in your purchase budget.</p>
      <p><strong>Still using a 2026 case number?</strong> Start with the <Link href="/blog/fha-loan-limits-2026">2026 FHA county limits guide</Link>. Ask your lender for the actual assignment date if you are closing near January 1.</p>
      <EditorialImage src={image} width={1200} height={630} alt={alt} priority className="h-auto w-full rounded-2xl" />

      <div className="not-prose"><LoanLimitCheck fha /></div>
      <h2>What changed from 2026 to 2027?</h2>
      <p>HUD announced the 2027 limits in early December 2026. The one-unit floor rose from $541,287 to $556,010, a gain of $14,723. The ordinary one-unit high-cost ceiling rose from $1,249,125 to $1,283,100, a gain of $33,975. Those changes describe the national endpoints. Your own county can have a different limit between them. The limits govern FHA-insured forward mortgages, including the type of FHA loan used to buy a home. <a href="https://www.hud.gov/news/hud-no-26-103">HUD’s 2027 announcement</a> · <a href="https://www.hud.gov/news/hud-no-25-145">HUD’s 2026 announcement</a></p>
      <table>
        <caption>2027 FHA forward mortgage limits by unit count, in U.S. dollars</caption>
        <thead><tr><th scope="col">Property</th><th scope="col">Low-cost floor</th><th scope="col">Ordinary high-cost ceiling</th></tr></thead>
        <tbody>
          <tr><th scope="row">One unit</th><td>$556,010</td><td>$1,283,100</td></tr>
          <tr><th scope="row">Two units</th><td>$711,900</td><td>$1,642,875</td></tr>
          <tr><th scope="row">Three units</th><td>$860,525</td><td>$1,985,850</td></tr>
          <tr><th scope="row">Four units</th><td>$1,069,475</td><td>$2,468,025</td></tr>
        </tbody>
      </table>
      <p>Alaska, Hawaii, Guam, and the U.S. Virgin Islands have separately adjusted forward limits. HUD also announced a $1,283,100 maximum claim amount for Home Equity Conversion Mortgages, a type of reverse mortgage. Although that number matches the ordinary one-unit forward ceiling, it serves a different program. A buyer using a forward mortgage should look up the forward limit for the property rather than using the reverse-mortgage amount.</p>

      <h2>How to find the FHA limit for a specific property</h2>
      <p>Use the <Link href="/calculators/fha#loan-limit-check">2027 loan-limit calculator</Link> to compare your loan with a verified county limit. The built-in New York County example is for Manhattan, not New York State as a whole.</p>
      <h3>Start with the property address and legal unit count</h3>
      <p>Open the loan-limit lookup linked from HUD’s announcement and select the year that applies to your FHA case. Use the state and county where the home is located. A search by the nearest big city can point you to a different county, especially if your search crosses municipal boundaries. Save the result and mark the row for the property’s unit count. Compare the actual county number with the amount you plan to borrow before asking a lender to price the loan.</p>
      <p>If the listing includes a converted basement, detached studio, or a space marketed as an in-law apartment, ask the lender how the property will be classified for the FHA file. Avoid entering two units in your worksheet simply because there are two kitchens or two doors. Ask which documents or appraisal findings will resolve the question. If your budget only works with the higher unit-count limit, get that classification clarified before treating the larger amount as available.</p>
      <h3>Worked county lookup: a Queens duplex</h3>
      <p>HUD’s <a href="https://www.hud.gov/sites/default/files/SFH/documents/FHA-2027-Areas-at-Ceiling.pdf">2027 ceiling-area table</a> lists a $1,642,875 two-unit limit for Queens County, New York. For an illustrative $1.40 million purchase with $70,000 down, the $1.33 million base loan is $312,875 below that duplex limit. That same loan is $46,900 above the $1,283,100 one-unit limit in the same county. Ask the lender to confirm the two-unit classification, applicable case year, upfront insurance and actual quoted terms. Passing the loan-limit check is not an approval.</p>
      <h3>Ask for the case assignment date in writing</h3>
      <p>The January 1 cutoff refers to the FHA case number assignment, so a January closing alone does not establish that the 2027 figures apply. Ask the lender whether a case number has been assigned and which set of limits it is using. If the lender is still working from the prior year’s limit, ask what options are available under FHA rules and what changing course would do to the contract deadline. Keep the <Link href="/blog/fha-loan-limits-2026">2026 FHA loan limits guide</Link> available for files still governed by that year’s limits.</p>

      <h2>Three examples near the one-unit floor</h2>
      <p>Suppose each home is a one-unit property in a county using the 2027 floor. In each illustration, subtract the down payment from the purchase price to get the base loan. The principal-and-interest estimates assume a fictional 7.00% fixed note rate for 30 years, with no financed upfront mortgage insurance or fees. These examples isolate the limit test and payment math, so they leave lender approval and actual pricing to the lender.</p>
      <table>
        <caption>Illustrative FHA base loan and monthly principal and interest</caption>
        <thead><tr><th scope="col">Purchase price</th><th scope="col">Down payment</th><th scope="col">Base loan</th><th scope="col">2027 floor test</th><th scope="col">Monthly principal and interest</th></tr></thead>
        <tbody>
          <tr><th scope="row">$571,000</th><td>$21,000</td><td>$550,000</td><td>$6,010 below</td><td>$3,659</td></tr>
          <tr><th scope="row">$576,000</th><td>$21,000</td><td>$555,000</td><td>$1,010 below</td><td>$3,692</td></tr>
          <tr><th scope="row">$590,000</th><td>$30,000</td><td>$560,000</td><td>$3,990 above</td><td>$3,726 before any adjustment</td></tr>
        </tbody>
      </table>
      <p>The first two base loans both exceed the 2026 one-unit floor, yet fit under the 2027 floor. In the third row, a borrower would need $3,990 more down at that same price to bring the illustrated base loan to the new floor. A lower purchase price could also close the gap. Before using cash for either option, check how much remains for closing costs and a reserve, and ask your lender how it handles any financed upfront mortgage insurance.</p>
      <p>To reproduce the principal-and-interest estimate, divide the annual note rate by 12 and apply the standard fixed-payment formula over 360 months. The table rounds to the nearest dollar. Use the <Link href="/calculators/fha">FHA mortgage calculator to estimate a fuller payment</Link>, including FHA mortgage insurance, property taxes and homeowners insurance where applicable. Add HOA dues separately to your household budget when required. Ask the lender for a Loan Estimate and compare its payment breakdown with the calculator before using the numbers to make an offer.</p>

      <h2>Test the FHA base loan, not the financed balance</h2>
      <p>Suppose your one-unit county uses the $556,010 FHA floor and you buy at $575,000 with 3.5% down. Your $20,125 down payment leaves a $554,875 base loan, $1,135 below the limit. If you finance the standard 1.75% upfront premium of $9,710.31, the starting loan balance becomes $564,585.31 before any lender rounding. That larger balance does not put the base loan over the county ceiling.</p>
      <p><a href="https://www.hud.gov/sites/dfiles/OCHCO/documents/40001-hsgh-update15-052024.pdf#page=212">HUD’s handbook</a> excludes upfront mortgage insurance from the area-based limit calculation. Ask your lender to identify the base loan and separately itemize financed premiums; passing the size check is not an approval.</p>
      <h2>What a higher limit changes for your home search</h2>
      <p>The practical benefit goes to buyers whose required FHA base loan was above their prior county limit and fits under the new one. Start with the price you can sustain and the cash you can bring. Then test that loan amount against HUD’s new limit. If a property passes the limit test, compare the full payment and cash to close with an alternative at a lower price. A ceiling describes what the program can insure for that property category. Your lender still evaluates your loan file, and the purchase contract still governs your deadlines.</p>
      <p>When comparing homes across counties, keep a row for each property in your notes. Record the address, unit count, limit year, verified county limit, and the case number assignment status supplied by the lender. Add the monthly estimate and cash to close beside those inputs. Two homes with similar prices can then be compared without losing track of which assumption changed.</p>

      <h3>Check the cost of waiting for the new limits</h3>
      <p>If a seller offers a choice between a December and a January closing, ask for a written comparison before changing the schedule. Ask the lender for the expected case assignment for each option, how long the rate quote holds, and whether the quoted closing costs change. Ask the seller what timing they can agree to. Write down the trade-off in dollars if the later contract date means another month of rent, a different rate lock, or less time to complete repairs. A larger permitted loan can solve a financing constraint while leaving you with a higher monthly payment or less cash after closing.</p>

      <h2>Frequently asked questions</h2>
      {faqs.map(({ question, answer }) => <div key={question}><h3>{question}</h3><p>{answer}</p></div>)}
      <p>This article provides general U.S. mortgage education. Confirm current FHA limits, case-number timing, underwriting, and loan terms with your lender before relying on an estimate.</p>
    </article>
  <ContextualInternalLinks currentSlug="fha-loan-limits-2027" showBlogs showCalculators /></main>;
}
