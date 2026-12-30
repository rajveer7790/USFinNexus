import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import { PMMS } from '@/lib/market-data';

const path = '/blog/fed-december-2026-decision-heloc-cards-cds';
const url = `https://usfinnexus.com${path}`;
const title = 'December 2026 Fed Decision: Rate Hike to 4%-4.25%';
const description = 'The Fed raised rates to 4%–4.25% on December 9. See what the December 30 minutes added and when your HELOC, credit card APR or mortgage payment could change.';
const image = '/images/fed-december-2026-decision-heloc-cards-cds.webp';
const alt = 'Graphic showing the December 9, 2026 Fed rate hike to 4% to 4.25% and the added monthly interest on 25,000, 50,000 and 100,000 dollar balances';
const dates = { published: '2026-11-29', modified: '2026-12-30' };

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: dates.published, modifiedTime: dates.modified, images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['What did the Fed decide on December 9, 2026?', 'The Federal Open Market Committee voted 12–0 to raise the target range by 0.25 percentage point to 4.00%–4.25%.'],
  ['Did the December 30 Fed minutes raise rates again?', 'No. The minutes describe the December 8–9 meeting. The rate increase came from the December 9 vote. For a variable-rate loan, check your agreement and statement for the index, reset date and current APR.'],
  ['Will my HELOC payment go up after the December 2026 rate hike?', 'Probably, if your HELOC follows the prime rate. Banks usually set prime 3 points above the top of the Fed range, which would take it from 7% to 7.25%. Your agreement says when the new rate starts and whether a cap applies. On a $50,000 balance, 0.25 point adds about $10.42 a month in interest.'],
  ['Will my fixed-rate mortgage payment change after the Fed hike?', 'No. The interest rate on an existing fixed-rate mortgage is set in your note, so principal and interest stay the same. Your total payment can still change if property taxes or homeowners insurance in your escrow account change.'],
  ['Do mortgage rates rise by the same amount as the Fed rate?', 'Not necessarily. Fixed mortgage rates respond to longer-term bond markets and expectations, so they can move before a meeting or in the opposite direction.'],
];

export default function Page() {
  return (
    <ReviewedGuide
      title="December 2026 Fed Decision: What the Rate Hike Means for HELOCs, Cards, CDs and Mortgages"
      description={description}
      path={path}
      published={dates.published}
      modified={dates.modified}
      image={image}
      alt={alt}
      answer={<>On December 9, 2026, the Fed raised its target range by 0.25 percentage point to <strong>4.00%–4.25%</strong>. If your lender passes through the full increase, a steady $50,000 variable-rate balance would accrue about <strong>$10.42 more interest per month</strong>. Check your agreement for the reset date and rate caps.</>}
      faqs={faqs}
    >
      <h2 id="current-fed-funds-rate">Current federal funds rate: December 2026</h2>
      <p>The federal funds target range is <strong>4.00% to 4.25%</strong> after the Federal Reserve raised it by 0.25 percentage point on December 9, 2026, by a 12-0 vote. The next scheduled FOMC meeting is <strong>January 26-27, 2027</strong>, and the rate stays in this range at least until then unless the Fed acts between meetings. Sources: <a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm">FOMC statement, December 9, 2026</a> and the <a href="https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm">Fed&apos;s 2027 meeting calendar</a>.</p>
      <h2>What changed on December 9?</h2>
      <p>At 2 p.m. ET on December 9, the Federal Open Market Committee <a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm">raised the federal funds target range by 0.25 percentage point to 4% to 4.25%</a> in a 12-0 vote. The <a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a1.htm">implementation note</a> sets the new rates effective December 10, including 4.15% interest on reserve balances and a 4.25% discount rate. The statement says inflation &quot;remains elevated&quot; and that the increase will help return inflation to the 2% goal. It gives no explicit signal about the next meeting. The <Link href="/blog/fed-dot-plot-december-2026-rate-projections">December 2026 dot plot</Link> released the same day puts the median end-2027 rate at 4.6%.</p>
      <p>The move followed the October 28 meeting, when the Committee <a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm">held the range at 3.75% to 4%</a> in a 10-2 vote, with both dissenters preferring an increase. The <a href="https://www.federalreserve.gov/monetarypolicy/fomcminutes20261028.htm">October minutes</a> said almost all participants expected further increases would likely be appropriate.</p>

      <h2>What the December 30 Fed minutes tell borrowers</h2>
      <p>The Federal Reserve&apos;s <a href="https://www.federalreserve.gov/monetarypolicy/fomcminutes20261209.htm">December 30 release of the December 8–9 meeting minutes</a> explains why participants backed the December increase and how they were thinking about future moves. Almost all participants thought further increases would likely be appropriate under their baseline outlooks. A couple said increases larger than a quarter point could become appropriate if inflation failed to make convincing progress toward 2%. Future decisions depend on incoming data and the outlook.</p>
      <p>The policy change took effect December 10. If a HELOC or credit card statement issued after December 30 shows a higher APR, compare the rate&apos;s effective date with the reset schedule in your agreement. A change that appears on a later statement may reflect the earlier move in the account&apos;s index. If you&apos;re shopping for a new fixed-rate mortgage, ask when the lender&apos;s quote expires and whether the rate is locked.</p>

      <h2>What did the December 10 inflation report show?</h2>
      <p>The <a href="https://www.bls.gov/news.release/archives/cpi_12102026.htm">BLS November CPI release</a> came out one day after the Fed decision. Headline CPI fell 0.1% from October after seasonal adjustment, but was still 3.7% higher than a year earlier before seasonal adjustment. Core CPI, which excludes food and energy, rose 0.2% for the month and 2.9% over 12 months. A monthly decline does not mean prices fell over the year, and these numbers do not tell you when your lender will reset your APR.</p>

      <h2>What did the December 8 labor-cost report show?</h2>
      <p>The <a href="https://www.bls.gov/news.release/prod2.nr0.htm">December 8 Bureau of Labor Statistics revision</a> put third-quarter nonfarm business productivity growth at 4.9% annualized, up from the preliminary 3.6%. Unit labor costs fell 2.0% annualized after the preliminary estimate showed a 0.7% decline. Over the four quarters through the third quarter, unit labor costs rose 1.8%.</p>
      <p>Unit labor costs measure compensation per unit of output. They can fall even when hourly compensation rises if output per hour grows faster. That was the case in this revision. The report describes costs across nonfarm businesses, so it cannot tell you how much your paycheck, credit card APR or mortgage quote will change. For the separate employment and pay measures, see the <Link href="/blog/november-2026-jobs-report-fed-december">November jobs report breakdown</Link>.</p>
      <p>If you carry a variable-rate balance, compare scenarios using the current APR on your statement and the index terms in your agreement. The <Link href="/calculators/credit-card">credit card payoff calculator</Link> lets you see how repayment changes under different APRs and monthly payments while you wait for an actual rate update.</p>

      <h2>How much would a variable-rate balance cost?</h2>
      <div className="overflow-x-auto">
        <table>
          <thead><tr><th scope="col">Balance</th><th scope="col">No APR change</th><th scope="col">+0.25 point</th><th scope="col">+0.50 point</th></tr></thead>
          <tbody>
            <tr><th scope="row">$5,000</th><td>No change</td><td>+$1.04 a month</td><td>+$2.08 a month</td></tr>
            <tr><th scope="row">$25,000</th><td>No change</td><td>+$5.21 a month</td><td>+$10.42 a month</td></tr>
            <tr><th scope="row">$50,000</th><td>No change</td><td>+$10.42 a month</td><td>+$20.83 a month</td></tr>
            <tr><th scope="row">$100,000</th><td>No change</td><td>+$20.83 a month</td><td>+$41.67 a month</td></tr>
          </tbody>
        </table>
      </div>
      <p>Calculation: balance multiplied by the rate change, divided by 12. It assumes the full change passes through, the balance stays the same and interest only. The columns show changes to your account APR. Your lender may apply a different change or reset on a later date.</p>

      <p>For the latest data behind the debate, see the <Link href="/blog/beige-book-november-2026-inflation-fed">November Beige Book and inflation report</Link>. For hiring, quits and layoffs, see the <Link href="/blog/jolts-report-october-2026-job-openings">October 2026 JOLTS job openings report</Link>.</p>

      <h2>What may change for a variable-rate HELOC?</h2>
      <p>Most HELOCs charge the prime rate plus a margin. Large banks usually set prime 3 percentage points above the top of the Fed&apos;s range, so a 4.25% top would put prime at 7.25%, up from 7%. Check your bank&apos;s posted prime rate rather than assuming it moved. Then look at three parts of your agreement:</p>
      <ul>
        <li><strong>Index and margin:</strong> a line priced at prime plus 1 would move from 8% to 8.25% if prime rises a quarter point.</li>
        <li><strong>Adjustment timing:</strong> some lines change on the first day of the next billing cycle, others monthly or quarterly. Your next statement shows the new APR and the date it took effect.</li>
        <li><strong>Caps and floors:</strong> a periodic or lifetime cap can limit the increase. A floor can stop the rate from falling later.</li>
      </ul>
      <p>In the draw period, an interest-only payment rises by about the table amount above: roughly $10.42 a month on a $50,000 balance. In the repayment period, the payment covers principal too, so recalculate it with the <Link href="/calculators/heloc">HELOC calculator</Link>. Some lenders let you lock part of the balance at a fixed rate. Ask for the fee and the fixed rate in writing before deciding.</p>

      <h2>What about credit cards?</h2>
      <p>Most card agreements describe how a variable APR follows an index. The extra cost per month is small next to the interest already charged on a carried balance, so a payoff plan matters more than one meeting. Use the <Link href="/calculators/credit-card">credit card calculator</Link> to compare payments.</p>

      <h3>What the December 7 consumer-credit report tells cardholders</h3>
      <p>The <a href="https://www.federalreserve.gov/releases/g19/20261207/">Federal Reserve’s December 7 G.19 report</a> estimated that October revolving consumer credit fell at a seasonally adjusted annual rate of 2.6%, following a revised 13.4% rise in September. Total consumer credit rose at a 1.4% annual rate in October, down from a revised 6.0% in September. Nonrevolving credit rose at a 2.8% annual rate in October. The October readings are preliminary. Our <Link href="/blog/consumer-credit-october-2026-fed-g19">October consumer credit breakdown</Link> adds the balances and bank card rates from the same report.</p>
      <p>These are changes in outstanding borrowing expressed at annual rates. They do not measure changes in card APRs, and the October data predate both holiday spending and the December rate decision. For your next statement, use the APR and balance shown by your issuer. If you have multiple cards, compare how an extra payment changes your payoff date in the <Link href="/blog/credit-card-payoff-calculator-strategies">credit card payoff strategies guide</Link>.</p>

      <h2>Should you open or break a CD?</h2>
      <p>Banks set CD yields themselves and may price in expected moves early. An existing fixed-rate CD does not change. Before breaking one for a higher yield, compare the penalty with the extra interest in our <Link href="/blog/cd-early-withdrawal-break-even">CD break-even guide</Link>.</p>

      <h2>Will mortgage rates change?</h2>
      <p>Freddie Mac&apos;s weekly average for {PMMS.label} was {PMMS.thirtyYear.toFixed(2)}% for a 30-year fixed loan and {PMMS.fifteenYear.toFixed(2)}% for a 15-year fixed loan. A new fixed-rate quote depends on bond markets, your profile and the lock period, not only the Fed. See <Link href="/mortgage-rates">current mortgage rate averages</Link>.</p>
      <h3>Why your fixed-rate mortgage payment stays the same</h3>
      <p>The rate on an existing fixed-rate mortgage is written into your promissory note for the life of the loan. A Fed decision cannot change it, so your monthly principal and interest stay exactly the same. What can still change is the escrow part of the payment: property taxes and insurance. See <Link href="/blog/how-does-mortgage-escrow-work">how mortgage escrow works</Link>. An adjustable-rate mortgage is different. It resets on the dates in your note, based on its index, which is usually SOFR rather than the federal funds rate.</p>

      <h2>What should you check after the rate hike?</h2>
      <ul>
        <li>List every variable-rate balance and its current APR.</li>
        <li>Run the table above with your own balance.</li>
        <li>Ask your lender about rate-lock or fixed-rate conversion terms, including fees.</li>
        <li>Keep cash for the next payment before moving savings into a term account.</li>
      </ul>
    </ReviewedGuide>
  );
}
