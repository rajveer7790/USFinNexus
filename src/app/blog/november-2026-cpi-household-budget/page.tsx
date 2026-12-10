import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/november-2026-cpi-household-budget';
const url = `https://usfinnexus.com${path}`;
const title = 'November 2026 CPI: What Cheaper Gas Means for Your Budget';
const description = 'November CPI fell 0.1% as gasoline dropped 8.6%. Groceries and shelter rose. Compare three household budgets and see what to check on your own bills.';
const image = '/images/november-2026-cpi-household-budget.webp';
const alt = 'Groceries, receipts and a calculator on a kitchen table with a car visible outside';
const release = 'https://www.bls.gov/news.release/archives/cpi_12102026.htm';
const october = 'https://www.bls.gov/news.release/archives/cpi_11102026.htm';

export const metadata: Metadata = completeEditorialMetadata({
  title, description, alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: '2026-12-10', modifiedTime: '2026-12-10', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [{ url: `https://usfinnexus.com${image}`, alt }] },
});

const faqs: [string, string][] = [
  ['What was U.S. inflation in November 2026?', 'The CPI-U rose 3.7% over the 12 months ending in November 2026, before seasonal adjustment. It fell 0.1% from October to November on a seasonally adjusted basis, according to the December 10 BLS release.'],
  ['How does inflation affect household budgets?', 'Inflation changes how much the same basket of goods and services costs. Your household can see a different change from the national index because your spending mix, location, lease and shopping habits differ. Compare actual bills and comparable purchases in dollars.'],
  ['Why did monthly CPI fall when groceries rose?', 'Gasoline fell 8.6% on a seasonally adjusted monthly basis and was the largest contributor to the overall decline. Food at home rose 0.6% and shelter rose 0.4% in the same month. The headline index combines many categories with different weights.'],
  ['Should I raise every budget category by 3.7%?', 'Start with actual bills, renewal notices and the prices you pay for comparable purchases. The 3.7% figure is a national 12-month change. Applying it across your spending categories can hide important differences, particularly for fixed bills and volatile items.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2026-12-10" modified="2026-12-10" image={image} alt={alt} faqs={faqs}
      answer={<>U.S. consumer prices fell 0.1% from October to November on a seasonally adjusted basis and were 3.7% above November 2025. Lower gasoline prices drove the monthly decline while groceries and shelter rose. Compare what you spend in each category before treating the headline as a change in your own cost of living.</>}>
      <p className="text-xs">Original AI-generated editorial illustration.</p>
      <h2>What the December 10 CPI report says</h2>
      <p>The <a href={release}>Bureau of Labor Statistics’ November CPI release</a> showed a monthly decline of 0.1% after a 0.4% increase in October. Gasoline fell 8.6% in November after rising 1.0% in October. Food at home rose 0.6% after rising 0.4%, and shelter rose 0.4% after rising 0.3%. Core CPI, which excludes food and energy, rose 0.2% in November after increasing 0.3% in October.</p>
      <div className="overflow-x-auto"><table>
        <caption>U.S. CPI-U category changes from the December 10 BLS report, seasonally adjusted</caption>
        <thead><tr><th scope="col">Index</th><th scope="col">October monthly change</th><th scope="col">November monthly change</th></tr></thead>
        <tbody>
          <tr><th scope="row">All items</th><td>+0.4%</td><td>−0.1%</td></tr>
          <tr><th scope="row">Gasoline</th><td>+1.0%</td><td>−8.6%</td></tr>
          <tr><th scope="row">Food at home</th><td>+0.4%</td><td>+0.6%</td></tr>
          <tr><th scope="row">Shelter</th><td>+0.3%</td><td>+0.4%</td></tr>
          <tr><th scope="row">All items excluding food and energy</th><td>+0.3%</td><td>+0.2%</td></tr>
        </tbody>
      </table></div>
      <p>Use the monthly column to understand the latest change in direction. Use the separate 3.7% annual reading to compare the overall index with November 2025. The annual figure and monthly figure use different time windows and seasonal treatment. The <a href={october}>October release</a> explains the data gap affecting its year-over-year comparisons. For another measure of national inflation and a separate budget example, see our <Link href="/blog/october-2026-pce-inflation-household-budget">October PCE inflation guide</Link>.</p>

      <h2>How inflation affects a household budget in dollars</h2>
      <p>A change in an index becomes more useful when you multiply it by the amount you actually spend in that category. For example, 0.6% on $650 of groceries is $3.90. A fall of 8.6% on $100 of gasoline is $8.60 in this simple example. The same change applied to $300 of gasoline is $25.80. Both examples assume the household buys the same quantity and that its prices move by the national percentage.</p>
      <p>The scenarios below apply the three November category changes to three different starting budgets. Shelter is included as a sensitivity for comparison. If your rent is fixed for the current month or you already have a written renewal price, enter the actual change instead. The arithmetic adds the dollar movements across the three categories and leaves all other spending outside the calculation.</p>
      <div className="overflow-x-auto"><table>
        <caption>Illustrative monthly spending scenarios in U.S. dollars, holding quantities constant</caption>
        <thead><tr><th scope="col">Scenario</th><th scope="col">Starting groceries, gas, shelter</th><th scope="col">Grocery change</th><th scope="col">Gas change</th><th scope="col">Shelter change</th><th scope="col">Combined change</th></tr></thead>
        <tbody>
          <tr><th scope="row">Low gasoline spending</th><td>$650, $100, $1,700</td><td>+$3.90</td><td>−$8.60</td><td>+$6.80</td><td>+$2.10</td></tr>
          <tr><th scope="row">Higher gasoline spending</th><td>$650, $300, $1,700</td><td>+$3.90</td><td>−$25.80</td><td>+$6.80</td><td>−$15.10</td></tr>
          <tr><th scope="row">Higher grocery and shelter spending</th><td>$950, $100, $2,400</td><td>+$5.70</td><td>−$8.60</td><td>+$9.60</td><td>+$6.70</td></tr>
        </tbody>
      </table></div>
      <p>Households one and two have the same assumed grocery and shelter costs. Changing only the starting gasoline budget flips the direction of the result. Household three spends the same on gas as household one, but its grocery and shelter changes are larger in dollars. If the third household’s shelter payment were fixed, replacing the $9.60 increase with zero would turn its $6.70 increase into a $2.90 decrease across these categories.</p>
      <p>Enter your actual take-home pay and expenses in the <Link href="/calculators/budget">monthly budget calculator</Link>. Make one version using bills already due and a second using confirmed renewal amounts. That keeps recurring costs visible when a cheaper trip to the gas station creates some room in this month’s budget. Use current prices to make a decision about next month’s spending.</p>

      <h2>What to check on your next statement</h2>
      <h3>Groceries and gasoline</h3>
      <p>Compare two or three goods you buy routinely by unit price. Where a package has changed size, price per ounce or pound gives you a comparable number. A smaller bill can also reflect fewer items or a change in where you shop. For gasoline, compare price per gallon separately from how much you drive. If your mileage increased during holiday travel, the total expense can rise even if each gallon is cheaper.</p>
      <h3>Rent, mortgage and other housing costs</h3>
      <p>Use your current lease, written renewal quote or mortgage statement. The shelter index does not set your rent or mortgage payment. For a scheduled increase, record the effective month and how much it adds to your recurring budget. A fixed principal-and-interest payment can coexist with changes in property taxes or homeowners insurance. Check those components separately before estimating next year’s housing cost.</p>
      <h3>Wages and debt payments</h3>
      <p>Compare your expected take-home pay with confirmed recurring expenses. If your pay varies with shifts or commissions, test the budget using a lower but plausible month before committing to a recurring cost. If a card issuer changes your annual percentage rate, check the rate, balance and payment on the statement. CPI measures consumer prices and cannot tell you when your account terms change. Our <Link href="/blog/fed-december-2026-decision-heloc-cards-cds">December Fed decision guide</Link> explains how to read the rate decision alongside a lender’s reset terms.</p>

      <h2>How to compare your budget with last November</h2>
      <p>Start with the same categories in both months and compare the same number of days. If you bought gas five times this November and three times last November, check gallons and unit prices before attributing the difference to inflation. When a large bill arrives every six months, assign the same share of the bill to each comparison month so its due date does not dominate the result.</p>
      <p>Write the change next to each category in dollars, then divide the combined change by the earlier total if you want a percentage. Keep debt payments and savings transfers separate when your goal is to isolate price changes. Include them again when you calculate how much money remains in checking. Those two views answer different questions about your household finances.</p>

      <h2>A short checklist for the next pay period</h2>
      <ol>
        <li>Write down the amount and due date of each major bill through your next payday. Put confirmed renewals on the calendar when they actually begin.</li>
        <li>Separate any one-time purchase from your recurring totals. A holiday meal or long road trip can distort a month-to-month comparison.</li>
        <li>If a cheaper category frees cash, compare that amount with other upcoming increases. Decide whether the extra money is available to use now or belongs in a reserve for another bill.</li>
        <li>Keep your numbers alongside the dates on your statements. When you check the next national release, compare only the categories that matter to decisions you can still change.</li>
      </ol>
    </ReviewedGuide>
  );
}
