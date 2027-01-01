import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/medicare-negotiated-drug-prices-2027';
const url = `https://usfinnexus.com${path}`;
const title = 'Medicare Negotiated Drug Prices 2027: What Will You Pay?';
const description = 'See the 15 Medicare Part D drugs with new prices in 2027. Learn how deductibles and copays affect your first refill and what to ask your plan.';
const image = '/images/medicare-negotiated-drug-prices-2027.webp';
const alt = 'Customer’s hand beside a blank prescription vial and paper on a pharmacy counter';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: {
    type: 'article', title, description, url, publishedTime: '2027-01-01', modifiedTime: '2027-01-01',
    images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const prices = [
  ['Austedo and Austedo XR', '$4,093'],
  ['Breo Ellipta', '$67'],
  ['Calquence', '$8,600'],
  ['Ibrance', '$7,871'],
  ['Janumet and Janumet XR', '$80'],
  ['Linzess', '$136'],
  ['Ofev', '$6,350'],
  ['Otezla and Otezla XR', '$1,650'],
  ['Ozempic, Rybelsus and Wegovy', '$274'],
  ['Pomalyst', '$8,650'],
  ['Tradjenta', '$78'],
  ['Trelegy Ellipta', '$175'],
  ['Vraylar', '$770'],
  ['Xifaxan', '$1,000'],
  ['Xtandi', '$7,004'],
];

const refillExamples = [
  { stage: 'At least $200 of deductible left', deductible: 200, coinsurance: 0, total: 200 },
  { stage: '$100 of deductible left', deductible: 100, coinsurance: 25, total: 125 },
  { stage: 'Deductible already met', deductible: 0, coinsurance: 50, total: 50 },
];

const faqs: [string, string][] = [
  ['When did the 2027 Medicare negotiated drug prices start?', 'January 1, 2027. That is the effective date for the second round of 15 Part D drug selections. The first round of 10 Part D selections took effect on January 1, 2026.'],
  ['Will I pay $274 for Ozempic at the pharmacy?', 'CMS publishes $274 as the 2027 negotiated price for a 30-day equivalent of the selected semaglutide drug group. Your own charge for a covered fill depends on your plan, exact prescription, pharmacy, deductible and cost sharing. Ask the plan for a quote for your exact strength and quantity.'],
  ['Why might my January refill be more expensive than my December refill?', 'You may have moved back into the deductible phase, changed plans, or started using a pharmacy with different prices under your plan. Your plan may also have changed a tier or coverage requirement. Ask which part of the January price is deductible and confirm the claim ran through your current plan.'],
  ['Does a negotiated price make Wegovy covered for everyone?', 'No. The $274 negotiated semaglutide price is a federal benchmark, not a coverage guarantee or copay. The separate Medicare GLP-1 Bridge offers eligible weight-management fills of certain drugs, including Wegovy, for $50 per month through December 31, 2027. Those fills are outside ordinary Part D, so the deductible does not apply and the copay does not count toward the $2,400 threshold. Ask your prescriber about eligibility and prior authorization.'],
  ['Does the $2,400 limit include Part D premiums?', 'No. The 2027 threshold applies to qualifying out-of-pocket spending on covered Part D drugs. Plan premiums and purchases of noncovered drugs are separate costs.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2027-01-01" modified="2027-01-01" image={image} alt={alt} faqs={faqs}
      answer={<>Medicare&apos;s negotiated prices for a second group of 15 Part D drugs took effect January 1, 2027. Your bill for a covered refill depends on your deductible, your plan&apos;s copay or coinsurance, and the pharmacy you use. Call your plan with the exact medication, strength, quantity and pharmacy before pickup.</>}
    >
      <h2>Which Medicare drug prices changed January 1?</h2>
      <p>In 2027, the new prices apply to the second round of selected drugs in the Medicare Drug Price Negotiation Program. The first round, which included Eliquis, took effect in 2026. The second round includes Trelegy Ellipta, Xifaxan and the selected semaglutide group sold as Ozempic, Rybelsus and Wegovy. The program applies to eligible Medicare claims under Part D, including coverage through Medicare Advantage plans that offer Part D. If you use employer coverage or pay cash, ask which prices apply through that route.</p>
      <p>CMS calls the negotiated amount the <strong>Maximum Fair Price</strong>, or MFP. Its public table shows a 30-day equivalent for each drug selection. The agency also publishes product-level pricing by National Drug Code for specific packages. A pharmacy quote can depend on the exact product and quantity billed. Under the general Part D negotiation rules, the price used in an eligible claim is subject to the applicable MFP plus any dispensing fee. The number you pay is determined by the benefit rules on that claim.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption>Second-round Medicare negotiated prices in U.S. dollars per 30-day equivalent, effective January 1, 2027</caption>
          <thead><tr><th scope="col">Selected drug or group</th><th scope="col">CMS negotiated price</th></tr></thead>
          <tbody>{prices.map(([drug, price]) => <tr key={drug}><th scope="row">{drug}</th><td>{price}</td></tr>)}</tbody>
        </table>
      </div>
      <p>Source: <a href="https://www.cms.gov/files/document/fact-sheet-negotiated-prices-ipay-2027.pdf">CMS 2027 negotiated price fact sheet</a>. For package sizes and updates, use the <a href="https://www.cms.gov/initiatives/medicare-prescription-drug-affordability/overview/medicare-drug-price-negotiation-program/selected-drugs-negotiated-prices">CMS selected drugs and negotiated prices files</a>. The table lists federal price benchmarks. A plan&apos;s pharmacy estimator is the starting point for your own costs.</p>

      <h2>Why the same prescription can cost more in January</h2>
      <p>Look at the deductible before comparing your January charge with your last receipt from December. When the benefit year resets, you may start paying toward a new deductible. The 2027 Medicare Part D deductible can be as high as $700. Some plans charge less or have no deductible, and some waive it on certain drug tiers. After the deductible, your plan may charge a fixed copay or a percentage of the cost called coinsurance. A lower price can reduce a percentage-based charge while a fixed copay may stay the same.</p>
      <p>In 2027 the yearly threshold for qualifying out-of-pocket spending on covered Part D drugs is $2,400. After you reach it, you pay $0 for covered Part D drugs for the rest of the year. Keep your premium and any noncovered purchases on separate lines in your budget. Those amounts do not count toward the Part D threshold. For a side-by-side comparison of premiums, tiers and networks, see our <Link href="/blog/medicare-part-d-costs-2027">2027 Medicare Part D plan costs guide</Link>.</p>

      <h3>Three ways a $200 eligible claim can be billed</h3>
      <p>Assume a hypothetical 30-day covered refill costs $200 on the claim, including any dispensing fee. The drug is subject to the deductible, the plan charges 25% coinsurance in initial coverage, and the enrollee is below the annual out-of-pocket threshold with no additional assistance. These examples compare the same fill at three points in the benefit year. The $200 is a teaching assumption and is separate from the CMS drug prices listed above.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption>Illustrative out-of-pocket amounts per covered 30-day fill, in U.S. dollars</caption>
          <thead><tr><th scope="col">Deductible status</th><th scope="col">To deductible</th><th scope="col">Coinsurance</th><th scope="col">You pay</th></tr></thead>
          <tbody>{refillExamples.map(({ stage, deductible, coinsurance, total }) => (
            <tr key={stage}><th scope="row">{stage}</th><td>${deductible}</td><td>${coinsurance}</td><td>${total}</td></tr>
          ))}</tbody>
        </table>
      </div>
      <figure className="not-prose my-6 rounded-xl border border-slate-300 p-4">
        <figcaption className="font-semibold">Estimated charge for one $200 refill in three deductible situations</figcaption>
        <ul className="mt-3 space-y-3">
          {refillExamples.map(({ stage, total }) => (
            <li key={stage}>
              <div className="flex justify-between gap-4 text-sm"><span>{stage}</span><strong>${total}</strong></div>
              <div className="mt-1 h-2 rounded-full bg-slate-200" aria-hidden="true"><div className="h-full rounded-full bg-blue-700" style={{ width: `${total / 2}%` }} /></div>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs">U.S. dollars per fill. Author calculations, January 1, 2027. Every bar is also labeled with its dollar amount.</p>
      </figure>
      <p>In the middle case, $100 finishes the deductible. Only the other $100 is subject to the 25% share, so the total is $100 plus $25. If your plan uses a fixed copay, excludes the drug from the deductible, or you receive Extra Help, the outcome can differ. Ask the plan to break the price into its parts instead of applying a percentage to the federal price yourself. See <a href="https://www.medicare.gov/health-drug-plans/part-d/basics/costs">Medicare&apos;s explanation of drug costs and coverage stages</a>.</p>

      <h2>What to check before paying for a refill</h2>
      <ol>
        <li><strong>Get the drug details from the prescription.</strong> Have the product name, form, strength, quantity, days&apos; supply and pharmacy ready. The product name alone may give you a quote for a different package.</li>
        <li><strong>Check your current plan and pharmacy.</strong> Compare your 2027 plan documents with <a href="https://www.medicare.gov/plan-compare/">Medicare Plan Finder</a>. If you changed plans, ask the pharmacy to use the current member information. Compare the same prescription at another in-network pharmacy if your plan has preferred locations.</li>
        <li><strong>Ask what you owe and why.</strong> Ask how much goes to the deductible, what the copay or coinsurance is, and whether any of the charge counts toward the annual drug spending threshold. Save the quote and compare it with the receipt and Explanation of Benefits.</li>
        <li><strong>Get the reason if the claim is rejected.</strong> A deductible charge means the plan processed a covered expense with a balance due. A rejection could mean the pharmacy used old plan information or the refill needs authorization. Get the specific reason so you know whether the pharmacy, plan or prescriber needs to act.</li>
      </ol>
      <p>Medicare distinguishes <a href="https://www.medicare.gov/health-drug-plans/part-d/what-drug-plans-cover/plan-rules">drug coverage and restrictions</a> from the price you pay. A plan can require prior authorization, step therapy or a quantity limit. If you and your prescriber believe a drug or exception should be covered, ask the plan about a <a href="https://www.medicare.gov/providers-services/claims-appeals-complaints/appeals/drug-plans">coverage determination or appeal</a>. If you are close to running out, tell your prescriber right away so they can advise on next steps.</p>
      <p>For semaglutide prescriptions, the $274 benchmark in the table is not what every person pays at the pharmacy. Ask how your exact product and prescribed use are covered. Two billing routes may have different costs.</p>

      <h2 id="wegovy-glp1-bridge">Will Medicare cover Wegovy for $50 in 2027?</h2>
      <p>That can be possible through the temporary <a href="https://www.cms.gov/medicare/coverage/prescription-drug-coverage/medicare-glp-1-bridge">Medicare GLP-1 Bridge</a>, which runs through December 31, 2027. It is separate from the negotiated-price program and ordinary Part D benefits.</p>
      <ul>
        <li><strong>Ordinary Part D:</strong> If the plan covers the specific prescription and medical use, your plan&apos;s deductible and cost-sharing rules apply to the eligible claim.</li>
        <li><strong>GLP-1 Bridge:</strong> Eligible weight-management prescriptions for specified products, including Wegovy injections and tablets, have a $50 copay for a one-month supply. For these fills, the Part D deductible does not apply, and the $50 does not count toward the $2,400 Part D spending threshold. Extra Help and the Medicare Prescription Payment Plan do not reduce or spread this separate copay.</li>
      </ul>
      <p>The Bridge has age, drug-coverage, BMI and health-condition requirements. It is not a $50 offer for all semaglutide prescriptions or all Medicare members. Some prescriptions are instead covered under ordinary Part D. Use <a href="https://www.medicare.gov/coverage/weight-loss-drugs">Medicare&apos;s eligibility questions and provider steps</a>, then ask your prescriber about the specific product, coverage route and prior authorization. The prescriber must certify that treatment is part of a diet-and-exercise lifestyle program. Do not change medications or coverage solely based on a headline price.</p>

      <h2>How to plan for a larger January charge</h2>
      <p>Put your monthly premium under fixed costs and your expected covered refills on their own lines. A higher first refill can matter even when your estimated yearly expense fits your income. Try entering the timing and amounts into the <Link href="/calculators/budget">monthly budget calculator</Link> to see how a larger January charge fits alongside bills such as rent, groceries and utilities. Keep separate estimates for Bridge copays and prescriptions the plan won&apos;t cover; neither counts toward the ordinary Part D threshold.</p>
      <p>If you need help with the total cost, check <a href="https://www.medicare.gov/basics/costs/help/drug-costs">Medicare Extra Help</a>. If your main problem is paying a large charge at once, ask about the <a href="https://www.medicare.gov/prescription-payment-plan">Medicare Prescription Payment Plan</a>. It can spread eligible expenses across the remaining months of the calendar year. Your total drug cost stays the same. These options address different problems, so check what you qualify for before choosing.</p>
      <p>Reviewed January 1, 2027. This guide explains how to verify a pharmacy bill and budget for it. Speak with your prescriber about treatment decisions.</p>
    </ReviewedGuide>
  );
}
