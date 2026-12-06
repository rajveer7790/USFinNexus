import Link from 'next/link';
import { StoryPage, storyMetadata, type Story } from '../_components/StoryPage';

const story: Story = {
  slug: 'cd-early-withdrawal-break-even',
  title: 'Should You Break a CD Early? Calculate Your Break-Even APY',
  description: 'Compare a bank CD early withdrawal penalty with the interest a replacement CD could earn by the same date. Includes three worked examples.',
  category: 'Banking',
  alt: 'Bank paperwork envelopes, a calculator and a desk clock on a wooden desk',
  faq: [
    ['How do I know if a higher CD rate offsets my penalty?', 'Compare what you would receive at the existing CD maturity with what the net withdrawal proceeds could grow to by the same date. The switch breaks even when the two amounts match.'],
    ['Where can I find my exact early withdrawal penalty?', 'Start with your account agreement, then ask the institution for a dated quote showing the penalty and net proceeds for your intended withdrawal.'],
    ['What if the new CD matures later?', 'At the old maturity date your money may still be locked in the new CD. Compare accessible proceeds by a common date or explicitly model the longer holding period and any reinvestment assumptions.'],
  ],
};

export const metadata = storyMetadata(story, '2026-11-29');

export default function Page() {
  return (
    <StoryPage story={story} datePublished="2026-11-29">
      <p><strong>Quick answer.</strong> A higher annual percentage yield is worth switching to only if the amount you can reinvest after the penalty grows to more than the current CD would pay by the same date. Get the bank’s written withdrawal quote, compare both balances on your current maturity date, and check whether you could actually access the replacement CD proceeds then.</p>
      <h2>Get two numbers from the bank you already use</h2>
      <p>Ask what you would receive if you left the certificate alone until maturity. Then ask what would be paid to you if you closed it on your planned withdrawal date. The second figure should reflect any early withdrawal penalty and the institution’s handling of accrued interest. Ask for a fresh quote if the transfer date changes. Getting both figures from the same institution reduces the chance of applying interest twice or subtracting the penalty from the wrong starting amount.</p>
      <p>Read the original agreement and the current account disclosure. The <a href="https://www.consumerfinance.gov/rules-policy/regulations/1030/4/">CFPB’s Regulation DD account-disclosure rule</a> addresses disclosures about time-account early withdrawal penalties. An institution can calculate the amount according to the agreement, so do not substitute another bank’s policy for your own. For example, the <a href="https://www.chase.com/content/dam/chase-ux/documents/personal/checking/deposit-account-agreement.pdf">Chase deposit agreement</a> describes terms and exceptions by account type and term. Treat that as an example of why the agreement matters.</p>
      <h3>Start with redeemable dollars rather than the opening deposit</h3>
      <p>If you opened a CD months ago, the initial deposit may differ from what you would receive today. Interest may already have been credited, paid out to another account, or accounted for in a way the bank can clarify. A quote gives you the cash available for the next investment after closing the first account. If you plan a partial withdrawal, ask whether the bank permits it, whether the remaining CD keeps its terms and what happens to interest on the amount you leave behind.</p>
      <h2>Compare both options on one date</h2>
      <p>The original maturity date usually gives you a useful comparison point. If the new CD also matures on that date, compare its projected proceeds with the existing maturity value. For a simple estimate with annual percentage yield expressed as a decimal, multiply the net reinvestable proceeds by one plus the APY raised to the holding period in years. Actual disclosures and dates determine the paid amount. Use a quote for the projected value when the bank can supply one.</p>
      <p>Suppose a CD is worth $10,000 today, has six months left and has a 3% APY. In this illustration, holding it produces about $10,148.89. Closing it costs $100, which leaves $9,900 to reinvest. We assume a new six-month CD at the displayed APY, immediate reinvestment, accrued interest retained, and no other fees or taxes. These rates and balances are hypothetical. The <Link href="/calculators/investment">investment growth calculator</Link> can help you compare growth using two starting balances, provided you match the period and assumptions.</p>
      <div className="overflow-x-auto"><table><caption>Illustrative six-month switch after a $100 early withdrawal penalty</caption>
        <thead><tr><th scope="col">Replacement APY</th><th scope="col">Estimated proceeds</th><th scope="col">Compared with holding</th></tr></thead>
        <tbody><tr><td>4.00%</td><td>$10,096.06</td><td>−$52.83</td></tr><tr><td>5.00%</td><td>$10,144.48</td><td>−$4.41</td></tr><tr><td>6.00%</td><td>$10,192.67</td><td>+$43.78</td></tr></tbody>
      </table></div>
      <h3>Work backward to find the rate you need</h3>
      <p>Divide the projected old maturity value by the net proceeds available for the replacement. Raise the ratio to one divided by the remaining time in years, then subtract one. For six months, that means squaring the ratio. Using the unrounded values above, the break-even APY is approximately 5.09%. At 5.00%, the higher advertised yield still falls a few dollars short because it applies to a smaller balance. The closer the result is to zero, the more a transfer delay or fee can matter.</p>
      <p><strong>Short remaining term:</strong> If the bank quotes $9,900 on withdrawal today but $10,100 at maturity 90 days from now, the replacement must grow $9,900 to at least $10,100 in those same 90 days: about 2.02% for that period, or about 8.45% annualized on a 365-day compounding basis. A comparison at a later maturity date would add a different reinvestment assumption.</p>
      <h2>Check what you can access if the terms differ</h2>
      <p>A new one-year CD could show a higher balance after a full year and still leave you with an access problem six months from now. If you need the cash on the old maturity date, ask what withdrawing from the new CD then would cost. If the new CD matures sooner, decide what you will assume the money earns for the gap. Show that reinvestment assumption explicitly. A known deposit rate for the first part of the period cannot settle the rate available for the second part.</p>
      <p>If maturity is close, check the renewal instructions and the deadline for acting. Our <Link href="/blog/cd-maturity-grace-period-auto-renewal-2026">CD maturity and grace-period guide</Link> explains what to look for on the maturity notice. If you are considering a brokered product, see the <Link href="/blog/brokered-cd-vs-bank-cd">brokered CD and bank CD comparison</Link>. Getting out of a brokered CD may involve a sale price, which makes the bank-penalty calculation above an imperfect fit.</p>
      <h2>Build a worksheet you can reconcile after the transfer</h2>
      <ol>
        <li>Record the current maturity date, projected maturity proceeds and the date the old bank gave you its quote.</li>
        <li>Record the proposed withdrawal date, estimated penalty, and net cash you expect to receive.</li>
        <li>Ask the replacement bank when the rate locks, what deposit minimum applies and when the new account starts earning.</li>
        <li>Compare both balances at the same date and note any assumption about money in transit or reinvestment after one CD matures.</li>
        <li>Keep the new maturity date and early withdrawal terms next to the projected dollar improvement.</li>
      </ol>
      <p>Before closing anything, read the actual offer for funding requirements. If you need to add cash to meet a minimum, put that extra money on both sides of your worksheet. Otherwise you may mistake the additional deposit for a yield advantage. Also check whether opening the replacement starts a longer lockup than you planned. A modest dollar improvement can be acceptable for some households, while others may value an earlier access date more highly.</p>
      <p>After an approved withdrawal, compare the quoted and actual proceeds. If they differ, identify whether timing, a fee or a change in accrued interest explains the gap. Save the closing and opening confirmations, especially if the transfer happens near a maturity deadline. If the offers are nearly tied, consider leaving the existing account in place until maturity and shopping again with the actual proceeds. That decision gives you a known date to revisit the available options.</p>
      <p>For money you might need before that date, compare the estimated dollar gain with the flexibility of a liquid account. The <Link href="/blog/high-yield-savings-vs-cd-2026">high-yield savings versus CD guide</Link> explains the difference between a variable savings yield and locking money for a stated term. Keep the money’s purpose visible on the worksheet so a higher number on the rate table does not obscure a near-term spending need.</p>
      <h3>Run the comparison again if the money sits in transit</h3>
      <p>Write down the day the old CD stops earning and the day the new CD starts earning. If the dates differ, reduce the period used in the replacement calculation. That matters even if the old institution sends the full quoted amount and the new institution honors the displayed APY. When the advantage is only a few dollars, ask the receiving bank for the enrollment and funding cutoff before requesting a withdrawal. You can compare a same-day funding estimate with a delayed funding estimate to see whether the choice changes.</p>
      <p>Keep the output in dollars alongside the APY. The 6% scenario above has an advantage of about $44 under the stated assumptions. That is the amount to weigh against the work of opening a new account, the possible loss of access and the remaining uncertainty in the quote. If the funds are intended for a specific purchase, also compare the date you need the money with the dates on both agreements. An otherwise attractive rate can create a cash gap if you need the balance before it becomes available.</p>
    </StoryPage>
  );
}
