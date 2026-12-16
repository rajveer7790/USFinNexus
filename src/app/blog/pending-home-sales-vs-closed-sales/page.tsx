import Link from 'next/link';
import { StoryPage, storyMetadata, type Story } from '../_components/StoryPage';

const story: Story = {
  slug: 'pending-home-sales-vs-closed-sales',
  title: 'Pending vs. Closed Home Sales: A Buyer’s Guide',
  description: 'Learn what a drop in pending home sales measures, which local figures to check, and how to compare a lower price with a seller credit.',
  category: 'Mortgage',
  alt: 'A prospective buyer and agent reviewing papers on the path to an autumn suburban home',
  faq: [
    ['What is the difference between pending and closed home sales?', 'Pending sales measure signed purchase contracts. Closed sales measure completed transactions. The two measures can reflect different groups of homes in the same month.'],
    ['Does a drop in pending sales mean home prices fell?', 'No. A decline in signed contracts measures activity. Check recent comparable closings and current inventory for evidence about prices and competition in your area.'],
    ['Can a home return to the market after going pending?', 'Yes, a pending transaction can fail to close. The reason and the parties’ options depend on the contract and circumstances. Ask your agent to verify the status before you act.'],
    ['Is a seller credit better than a lower purchase price?', 'A usable credit can reduce cash due at closing. A lower price can reduce the loan balance or down payment. Compare both on written estimates and confirm how much credit the loan allows.'],
  ],
};

export const metadata = storyMetadata(story, '2026-11-30');

export default function Page() {
  return <StoryPage story={story} datePublished="2026-11-30">
    <p>Pending home sales count signed purchase contracts. Closed sales count completed deals. A national decline in contracts can alert buyers to softer activity, but one neighborhood may still have few suitable listings. Before changing your offer, compare recent local closings, current alternatives and two written estimates showing your monthly payment and cash to close.</p>

    <h2>What the October 2026 report tells you</h2>
    <p>The National Association of REALTORS reported a 4.7% monthly decline in pending home sales for October 2026 in its November 18 release. Its <a href="https://www.nar.realtor/newsroom/pending-home-sales-decreased-4-7-percent-october-2026">November 18 report</a> describes an index that tracks contracts for existing single-family homes, condos and co-ops. The index generally leads the existing-home sales series by a month or two because there is a gap between contract and settlement. The time lag describes the series as a whole. It gives you no closing date for an individual transaction.</p>
    <p>The report measures transactions at one stage of the process. An October signing can become a November closing, a December closing or a deal that falls through altogether. October closings include contracts signed earlier. This timing is one reason a pending index and a closing report can move in different directions in the same month. Use the release to frame questions for your local market and keep the two dates separate in your notes.</p>

    <h2>Three local checks before changing your offer</h2>
    <h3>Compare the homes you could actually buy</h3>
    <p>Ask your agent for active listings within the area, property type and price range you would consider. Include the required commute, usable space and condition. If your search returns many listings but only one satisfies your criteria, the broader count may exaggerate your options. Save a shortlist and check whether those particular homes stay available, drop their asking prices or go under contract.</p>
    <h3>Use recent closed comparable sales as a price check</h3>
    <p>Compare recent sales involving similar property types, condition and location. An asking price shows how a seller is marketing the property. A closing tells you a deal completed at a particular recorded price. Ask whether a reported comparable had concessions, needed repairs or involved a different unit mix. Those details can affect how useful the closing is for your offer. Put a date next to each comparable so changes in market conditions are visible.</p>
    <h3>Ask about a specific seller’s priorities</h3>
    <p>A seller might value a predictable settlement, a decision before an upcoming move or a higher net price. Discuss which terms you can realistically deliver. Before offering a quick close, check the lender’s appraisal and underwriting timelines. If a seller asks you to change contract protections, read the terms with your agent or attorney. Our <Link href="/blog/appraisal-contingency-low-appraisal">guide to appraisal contingencies</Link> explains what a low appraisal may mean for a financed offer.</p>

    <h2>Compare a price cut with a closing-cost credit</h2>
    <p>Suppose a home is listed at $400,000 and the buyer can put 20% down. The examples assume a fixed 30-year loan with an illustrative 6.5% note rate, $12,000 in other closing costs and prepaid items, and no deposit already paid. The credit example assumes the lender permits the full $5,000 and the buyer has enough eligible costs to use it. These are budgeting examples.</p>
    <div className="overflow-x-auto"><table>
      <caption>Illustrative purchase offers with the same rate and loan term</caption>
      <thead><tr><th scope="col">Offer</th><th scope="col">Base loan</th><th scope="col">Monthly principal and interest</th><th scope="col">Estimated cash to close</th></tr></thead>
      <tbody>
        <tr><th scope="row">$400,000 price</th><td>$320,000</td><td>$2,022.62</td><td>$92,000</td></tr>
        <tr><th scope="row">$390,000 price</th><td>$312,000</td><td>$1,972.05</td><td>$90,000</td></tr>
        <tr><th scope="row">$400,000 price with $5,000 credit</th><td>$320,000</td><td>$2,022.62</td><td>$87,000</td></tr>
      </tbody>
    </table></div>
    <p>The reduced-price example lowers principal and interest by $50.57 per month and estimated cash to close by $2,000. The credit example reduces estimated cash to close by $5,000 at the original price. The loan amount and principal-and-interest payment remain the same as in the first row. The two concessions have different dollar amounts, so the table compares their effects on the buyer’s budget rather than assuming equal value to the seller.</p>
    <p>Use the <Link href="/calculators/mortgage-calculator">mortgage payment calculator</Link> with the loan amount implied by your down payment. Add your actual property tax and homeowners insurance estimates to see a principal, interest, taxes and insurance payment. Include any applicable mortgage insurance and HOA dues separately as needed. Ask your lender about the credit limit, how it can be used, and whether the alternative price changes any fees. Compare the resulting figures using our <Link href="/blog/loan-estimate-comparison-checklist-2026">Loan Estimate comparison checklist</Link>.</p>

    <h2>What can change between signing and closing?</h2>
    <p>Look at the contract as a calendar. Record when the deposit is due, when inspections end, when financing or appraisal conditions need to be addressed and when the parties expect settlement. Make a note of who can request changes and how those changes must be documented. Contract terms and local law govern the effect of missing a deadline. Ask your agent or attorney to explain the terms before signing.</p>
    <p>Then make a separate cash calendar. List the money you expect to have available, when it is accessible and what bills arrive near settlement. Your cash requirement may move if insurance or prepaid costs change. Ask for an updated estimate before relying on a seller credit. Review the total payment amount alongside your reserve for moving and near-term maintenance, especially if the home needs work soon.</p>
    <p>The <a href="https://www.consumerfinance.gov/owning-a-home/loan-estimate/">CFPB’s Loan Estimate guide</a> explains the sections you can use to compare projected payments and closing costs. Put the two estimates side by side and check the rate, points, credit, estimated taxes and insurance. If the quotes were prepared on different days or assume different down payments, ask for a comparison that holds the inputs constant where possible.</p>

    <h3>Set a price and cash limit before negotiating</h3>
    <p>Put your assumptions on a single sheet. Start with the cash you expect to have available on closing day, subtract your target reserve and compare the remainder with the cash-to-close estimate. Then compare your estimated monthly housing cost with your monthly budget. If an offer clears one test and fails the other, ask which term could help. A credit could address an upfront gap if you can use it. A lower price could address a monthly payment gap, although a small reduction in price may produce a smaller monthly change than you expect.</p>
    <p>Write down what would change your mind. For example, you might reopen the comparison if a competing home closes below the asking price or if the insurer revises its quote. Keep the reason specific to the property and your budget. The national report can inform that checklist without dictating an offer.</p>
    <h2>When to revisit the decision</h2>
    <p>Recheck your local shortlist when a comparable sale closes, when your preferred property changes price or when your financing quote changes materially. If homes in your range are sitting longer, ask whether a property-specific price reduction or credit could improve the offer. If suitable listings are scarce, keep a maximum monthly budget and a minimum cash reserve so urgency does not decide the number for you.</p>
    <p>If you are tracking a pending listing, have your agent verify its current status and ask whether the seller accepts backup offers. Follow the terms of any agreement you already signed and avoid counting on a pending deal to fail. These examples are educational and do not determine eligibility, lender approval or the right offer for your circumstances.</p>
  </StoryPage>;
}
