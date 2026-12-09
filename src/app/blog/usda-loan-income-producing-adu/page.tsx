import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/usda-loan-income-producing-adu';
const url = `https://usfinnexus.com${path}`;
const title = 'USDA Loan With a Rental ADU: What Changes December 28';
const description = 'USDA’s December 28 rule opens guaranteed loans to eligible homes with rental ADUs. Check property eligibility, ask about rental income and stress-test the payment.';
const image = '/images/usda-loan-income-producing-adu.webp';
const alt = 'Rural American home with a smaller detached dwelling on the same property';
const rule = 'https://www.govinfo.gov/content/pkg/FR-2026-10-29/html/2026-22038.htm';
const notice = 'https://content.govdelivery.com/accounts/USDARD/bulletins/4315a65';
const program = 'https://www.rd.usda.gov/programs-services/single-family-housing-programs/single-family-housing-guaranteed-loan-program';

export const metadata: Metadata = completeEditorialMetadata({
  title, description, alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: '2026-12-10', modifiedTime: '2026-12-10', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [{ url: `https://usfinnexus.com${image}`, alt }] },
});

const faqs: [string, string][] = [
  ['Can I buy a home with an income-producing ADU using a USDA loan?', 'Starting December 28, 2026, a property with an income-producing accessory dwelling unit can be eligible under the USDA Single Family Housing Guaranteed Loan Program. An approved lender still has to confirm the property, borrower and transaction meet applicable requirements.'],
  ['Does the USDA rule let me use future ADU rent to qualify?', 'The final rule changes property eligibility. Ask your lender how the applicable handbook treats any proposed rental income for repayment and household income eligibility. Run your purchase budget with zero rent while you wait for that answer.'],
  ['Does the rule apply before December 28?', 'The final rule and related handbook revisions take effect December 28, 2026. If your transaction spans that date, ask the lender which milestone determines the policy applied to your file.'],
  ['Does the rule cover the USDA direct loan program?', 'The final rule discussed here amends the Single Family Housing Guaranteed Loan Program. Ask USDA Rural Development separately if you are applying through its direct loan program.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2026-12-10" modified="2026-12-10" image={image} alt={alt} faqs={faqs}
      answer={<>Starting December 28, 2026, eligible single-family homes with income-producing accessory dwelling units can qualify for USDA guaranteed financing. Before budgeting around rent, ask your lender how it will classify the property and underwrite income. Run the numbers with the unit vacant so you know what the house would cost on your own income.</>}>
      <p className="text-xs">Original AI-generated editorial illustration.</p>

      <h2>What changes for USDA buyers on December 28?</h2>
      <p>The Rural Housing Service published its <a href={rule}>final rule on October 29, 2026</a>. The rule allows a property with an income-producing accessory dwelling unit, or ADU, to be considered under the Single Family Housing Guaranteed Loan Program. The previous restriction against primarily income-producing property remains in place. The new treatment can help a buyer shopping for a home to occupy that happens to come with a rentable cottage or apartment.</p>
      <p>In its <a href={notice}>November 2 lender bulletin</a>, USDA confirmed that the final rule and related handbook revisions take effect December 28. That is the policy effective date. If you made an offer before then, ask your lender what date or processing milestone it will use for your particular file. Get the answer while you still have room to adjust your financing and closing schedule.</p>

      <h2>Separate the address, the dwelling and your income</h2>
      <h3>Check the property address</h3>
      <p>Start with the address in the <a href={program}>USDA guaranteed loan program resources</a> and confirm rural-area eligibility through your lender. Give them the street address, parcel information and listing, including any floor plan or description of the second dwelling. Read the <Link href="/blog/usda-loans-rural-suburban-financing">USDA rural and suburban financing guide</Link> for the broader program requirements before paying for inspections or assuming a listing qualifies.</p>
      <h3>Find out what the second space actually is</h3>
      <p>A listing might call the structure a guesthouse, garage apartment or in-law suite. Ask the local permitting office for the approved use of the space and request the seller’s permits, plans and inspection history. A photograph of a kitchenette will tell you little about whether a unit can be rented legally. Ask if the property has separate utilities, who maintains access, and whether a septic or other local restriction affects occupancy.</p>
      <p>Share the property details with the lender before ordering an appraisal. A finished accessory unit can differ from a second principal dwelling, a property used mainly as a rental, or a planned conversion that has yet to be approved. If the lender needs to classify the property, send the site plan, photos and existing lease together so everyone is evaluating the same layout and intended use.</p>
      <h3>Ask the lender to explain the two income questions</h3>
      <p>Ask what income it will use to determine program eligibility and what income it will use to evaluate your ability to repay. Give the loan officer the exact situation: for example, an empty permitted cottage with no lease, a space occupied by a paying tenant, or a unit you plan to keep available for family. Ask for the applicable handbook provision and the documents required for that scenario.</p>
      <p>The final rule addresses the type of property the program can finance. From a buyer’s standpoint, assuming the full advertised rent will be available at closing or counted in underwriting can put a purchase at risk. Keep your cash-flow estimate separate from any figure your lender has approved. A seller’s estimate, an appraisal opinion and lease payments also represent different kinds of evidence.</p>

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
      <p>Keep the same assumptions when comparing a property with a cottage to a home without one. In particular, use the same interest-rate date, reserve standard and estimate of non-housing expenses. A cheaper home without a second unit might leave more monthly cash available than a more expensive property with rent that arrives irregularly. The useful comparison is the effect on your budget in a bad month and a normal month.</p>

      <h2>Primary sources</h2>
      <ul><li><a href={rule}>Federal Register final rule, October 29, 2026</a></li><li><a href={notice}>USDA Rural Development lender bulletin, November 2, 2026</a></li><li><a href={program}>USDA Single Family Housing Guaranteed Loan Program</a></li></ul>
    </ReviewedGuide>
  );
}
