import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/usda-loan-income-producing-adu';
const url = `https://usfinnexus.com${path}`;
const title = 'USDA Loan With a Rental ADU: Eligibility and Rent Rules';
const description = 'USDA guaranteed loans can now cover eligible homes with rental ADUs. See why ADU rent is excluded from household and repayment income, what to ask your lender, and how to budget for vacancy.';
const image = '/images/usda-loan-income-producing-adu.webp';
const alt = 'Rural American home with a smaller detached dwelling on the same property';
const rule = 'https://www.govinfo.gov/content/pkg/FR-2026-10-29/html/2026-22038.htm';
const implementation = 'https://content.govdelivery.com/accounts/USDARD/bulletins/437ce2f';
const incomeMatrix = 'https://www.rd.usda.gov/media/file/download/usda-rd-income-matrix-hb1-3555-attachment-9-a.pdf#page=2';
const program = 'https://www.rd.usda.gov/programs-services/single-family-housing-programs/single-family-housing-guaranteed-loan-program';

export const metadata: Metadata = completeEditorialMetadata({
  title, description, alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: '2026-12-10', modifiedTime: '2026-12-30', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [{ url: `https://usfinnexus.com${image}`, alt }] },
});

const faqs: [string, string][] = [
  ['Can I buy a home with an income-producing ADU using a USDA loan?', 'Starting December 28, 2026, a property with an income-producing accessory dwelling unit can be eligible under the USDA Single Family Housing Guaranteed Loan Program. An approved lender still has to confirm the property, borrower and transaction meet applicable requirements.'],
  ['Does the USDA rule let me use ADU rent to qualify?', 'USDA’s December 28, 2026 income matrix lists ADU rental income as ineligible for both annual household income and repayment income. Disclose any existing lease to your lender, but plan to qualify without that rent. Rental cash flow can still affect your personal budget.'],
  ['Can the property have more than one ADU?', 'The final rule allows an otherwise qualifying property to contain one or more ADUs. The lender still checks how the property and units are classified, and local approval and site requirements still matter.'],
  ['Does zero down mean zero cash to close?', 'Zero down describes the down payment. Ask your lender for an itemized Loan Estimate showing lender charges, prepaids, escrow deposits and estimated cash to close, then budget separately for repairs and reserves.'],
  ['Does the rule cover the USDA direct loan program?', 'The final rule discussed here amends the Single Family Housing Guaranteed Loan Program. Ask USDA Rural Development separately if you are applying through its direct loan program.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2026-12-10" modified="2026-12-30" image={image} alt={alt} faqs={faqs}
      answer={<>Since December 28, 2026, a USDA guaranteed loan can finance an otherwise eligible single-family home with one or more rental ADUs. The <a href={incomeMatrix}>current USDA income matrix</a> excludes ADU rental income from both annual household income and repayment income. Disclose any existing lease, plan to qualify without the rent, and run your budget with the unit vacant.</>}>
      <p className="text-xs">Original AI-generated editorial illustration.</p>

      <h2>What changed for USDA buyers on December 28?</h2>
      <p>The Rural Housing Service published its <a href={rule}>final rule on October 29, 2026</a>. The rule allows a property with an income-producing accessory dwelling unit, or ADU, to be considered under the Single Family Housing Guaranteed Loan Program. The previous restriction against primarily income-producing property remains in place. The new treatment can help a buyer shopping for a home to occupy that happens to come with a rentable cottage or apartment.</p>
      <p>USDA Rural Development’s <a href={implementation}>December 28 implementation bulletin</a> confirmed the change and announced updates to Handbook 1-3555. If your offer or application predates December 28, ask the lender which guidance applies to your particular file while you still have time to adjust your closing plans. The rule applies to the guaranteed program through approved lenders.</p>

      <h2>Separate the address, the dwelling and your income</h2>
      <h3>Check the property address</h3>
      <p>Start with the address in the <a href={program}>USDA guaranteed loan program resources</a> and confirm rural-area eligibility through your lender. Give them the street address, parcel information and listing, including any floor plan or description of the second dwelling. Read the <Link href="/blog/usda-loans-rural-suburban-financing">USDA rural and suburban financing guide</Link> for the broader program requirements before paying for inspections or assuming a listing qualifies.</p>
      <h3>Find out what the second space actually is</h3>
      <p>A listing might call the structure a guesthouse, garage apartment or in-law suite. Ask the local permitting office for the approved use of the space and request the seller’s permits, plans and inspection history. A photograph of a kitchenette tells you little about whether a unit can be rented legally. The <a href={rule}>federal rule’s living-unit definition</a> calls for separate access and facilities for water, sanitation and cooking, among other conditions. Ask the local permitting or health office whether approvals and septic capacity cover both households. If the cottage shares the main home’s septic system, ask for the permit or capacity record before pricing the unit as rentable.</p>
      <p>Share the property details with the lender before ordering an appraisal. A finished accessory unit can differ from a second principal dwelling, a property used mainly as a rental, or a planned conversion that has yet to be approved. If the lender needs to classify the property, send the site plan, photos and existing lease together so everyone is evaluating the same layout and intended use.</p>
      <h3>Ask the lender to explain the two income questions</h3>
      <p>Property eligibility and income eligibility are separate. In the <a href={rule}>Federal Register explanation</a>, USDA excludes potential ADU rent from repayment ratios. The updated <a href={incomeMatrix}>Handbook HB-1-3555, Attachment 9-A (December 28, 2026, page 9-2)</a> lists ADU rental income as ineligible in both columns: annual household income (used to assess the program income limit) and repayment income (used to assess ability to repay). Ask the lender to calculate both without ADU rent and explain whose other income it must review.</p>
      <p>If a tenant is already in the unit, disclose the lease and share available payment history and building records. <a href="https://uscode.house.gov/us/usc/119-118/t42/s1472/">42 U.S.C. § 1472(h)(4)(C)</a> provides a rule of construction for leases and use of lease income after July 11, 2026, for properties built before that date. It is not an instruction to automatically count a signed lease in an underwriting worksheet. The current handbook matrix still lists ADU rent as ineligible; ask your approved lender to clarify how the statute and current guidance apply to your specific file before relying on any rental income.</p>

      <h2>How much would the home cost if the ADU stayed vacant?</h2>
      <p>Estimate the full scheduled housing payment first. Use the <Link href="/calculators/fha-va-usda">FHA, VA and USDA loan comparison calculator</Link> to see how principal and interest, applicable USDA fees, taxes and insurance contribute to the payment. Replace the illustrative inputs with your lender’s quote and local estimates. Add any applicable association dues and keep separate lines for maintenance and utilities your household will pay.</p>
      <p>Consider a household with an illustrative $2,050 scheduled monthly housing cost before ADU operating expenses. In each scenario below, the owners budget $290 a month for utilities, maintenance and reserves associated with the unit. Rent collected varies. These numbers model the household’s monthly cash exposure. They are neither market rents nor underwriting allowances.</p>
      <div className="overflow-x-auto"><table>
        <caption>Illustrative monthly cash flow for an existing accessory unit, in U.S. dollars</caption>
        <thead><tr><th scope="col">Scenario</th><th scope="col">Rent collected</th><th scope="col">ADU costs and reserves</th><th scope="col">Housing cost after ADU cash flow</th></tr></thead>
        <tbody>
          <tr><th scope="row">Unit vacant</th><td>$0</td><td>$290</td><td>$2,340</td></tr>
          <tr><th scope="row">Lower rent collected</th><td>$700</td><td>$290</td><td>$1,640</td></tr>
          <tr><th scope="row">Full illustrative rent collected</th><td>$1,000</td><td>$290</td><td>$1,340</td></tr>
        </tbody>
      </table></div>
      <figure className="my-6">
        <figcaption className="mb-3 font-semibold">Monthly amount the homeowner covers (USD)</figcaption>
        <div aria-hidden="true" className="space-y-2 text-sm">
          <div>Vacant · $2,340<div className="h-3 rounded bg-blue-700" style={{ width: '100%' }} /></div>
          <div>$700 rent · $1,640<div className="h-3 rounded bg-blue-700" style={{ width: '70.1%' }} /></div>
          <div>$1,000 rent · $1,340<div className="h-3 rounded bg-blue-700" style={{ width: '57.3%' }} /></div>
        </div>
        <p className="mt-2 text-sm">Source: USFinNexus calculations, Dec. 30, 2026. The table above gives the same three values and their assumptions.</p>
      </figure>
      <p>The calculation adds the $290 reserve and expenses to $2,050, then subtracts the rent actually collected. This example keeps the reserve during vacancy and excludes income taxes, major one-time repairs and leasing costs. Three vacant months would cost the household $7,020 under these assumptions. Compare that with your checking balance and the reserves you would have left after closing.</p>

      <h2>What to ask before making an offer</h2>
      <ol>
        <li><strong>Ask the lender which rule applies to this file.</strong> Send the property address, expected closing schedule, listing and photos. Ask which date matters for a loan already in process and what happens if that date slips.</li>
        <li><strong>Ask the seller for the unit’s documents.</strong> Request applicable permits, any lease and a record of who pays utilities. If there is a tenant, ask your closing professionals about deposits, lease transfer and any local obligations.</li>
        <li><strong>Get a property-specific insurance estimate.</strong> Tell the insurer how you expect to use the accessory unit. Ask what is covered when it is rented, vacant or occupied by a family member, and how that changes the premium or deductible.</li>
        <li><strong>Price the unit’s upkeep.</strong> Look beyond cosmetic repairs. Ask the inspector which systems are shared with the main home and whether a repair to one structure could interrupt service to the other.</li>
        <li><strong>Compare a backup financing quote.</strong> Put loan amount, total monthly payment and cash to close side by side. The property may look affordable on one payment estimate and far less comfortable once you add actual insurance and a few months of reserve.</li>
      </ol>
      <p>If the seller has priced the property using an ambitious rent estimate, compare it with other local listings and typical time to find a tenant. A higher asking price stays in the mortgage even if rent disappoints. A conservative offer starts with what you can afford during vacancy and treats verified rental cash flow as upside. Ask the lender to flag any facts about the existing unit that might change its decision before you commit money you cannot recover.</p>
      <p>Ask for the written cash-to-close estimate even if you qualify for zero down. It gives you a starting point for comparing the money you will actually need at settlement with the money you want to keep in reserve after you move in. Keep the same assumptions when comparing a property with a cottage to a home without one. In particular, use the same interest-rate date, reserve standard and estimate of non-housing expenses. A cheaper home without a second unit might leave more monthly cash available than a more expensive property with rent that arrives irregularly. The useful comparison is the effect on your budget in a bad month and a normal month.</p>

      <h2>Primary sources</h2>
      <ul><li><a href={rule}>Federal Register final rule, October 29, 2026</a></li><li><a href={implementation}>USDA Rural Development implementation bulletin, December 28, 2026</a></li><li><a href={incomeMatrix}>USDA HB-1-3555 Attachment 9-A, Income and Documentation Matrix, December 28, 2026</a></li><li><a href={program}>USDA Single Family Housing Guaranteed Loan Program</a></li></ul>
    </ReviewedGuide>
  );
}
