import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import { PMMS } from '@/lib/market-data';

const path = '/blog/fed-december-2026-decision-heloc-cards-cds';
const url = `https://usfinnexus.com${path}`;
const title = 'December 2026 Fed Decision: What Changes for You';
const description = 'The Fed meets December 8-9, 2026. See how a hold or hike could affect HELOC payments, card APRs, CD yields and mortgages, with examples.';
const image = '/images/fed-december-2026-decision-heloc-cards-cds.webp';
const alt = 'Graphic showing the December 8 to 9, 2026 Federal Reserve meeting and added monthly interest from a quarter point rise';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: '2026-11-29', modifiedTime: '2026-12-08', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['When is the December 2026 Fed meeting?', 'The Federal Open Market Committee is scheduled to meet December 8 and 9, 2026.'],
  ['What is the federal funds target range before the meeting?', 'The target range is 3.75% to 4%. The Committee held it there on October 28, 2026.'],
  ['Will my HELOC payment rise if the Fed raises rates?', 'It can. Many HELOCs are tied to the prime rate, which tends to move with Fed decisions. Your agreement states the index, margin, adjustment timing and caps.'],
  ['Do mortgage rates rise by the same amount as the Fed rate?', 'Not necessarily. Fixed mortgage rates respond to longer-term bond markets and expectations, so they can move before a meeting or in the opposite direction.'],
];

export default function Page() {
  return (
    <ReviewedGuide
      title="December 9 Fed Decision: HELOC, Card, CD and Mortgage Math"
      description={description}
      path={path}
      published="2026-11-29"
      modified="2026-12-08"
      image={image}
      alt={alt}
      answer={<>The Fed meets <strong>December 8-9, 2026</strong>, with the target range at <strong>3.75% to 4%</strong>. This preview was written before the decision. If variable rates rise by 0.25 percentage point, interest on a $50,000 balance would increase by about <strong>$10.42 a month</strong>.</>}
      faqs={faqs}
    >
      <h2>What has the Fed said so far?</h2>
      <p>On October 28 the Committee <a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm">held the range at 3.75% to 4%</a> in a 10-2 vote. Both dissenting members preferred a 0.25 percentage point increase. The <a href="https://www.federalreserve.gov/monetarypolicy/fomcminutes20261028.htm">meeting minutes</a> say almost all participants judged that further increases would likely be appropriate under their baseline outlooks. A signal is not a decision. The <a href="https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm">Fed calendar</a> lists the December meeting. The November consumer price report is <a href="https://www.bls.gov/schedule/news_release/cpi.htm">scheduled for December 10</a>, after the decision.</p>

      <h2>What did the December 8 labor-cost report show?</h2>
      <p>The <a href="https://www.bls.gov/news.release/prod2.nr0.htm">December 8 Bureau of Labor Statistics revision</a> put third-quarter nonfarm business productivity growth at 4.9% annualized, up from the preliminary 3.6%. Unit labor costs fell 2.0% annualized after the preliminary estimate showed a 0.7% decline. Over the four quarters through the third quarter, unit labor costs rose 1.8%.</p>
      <p>Unit labor costs measure compensation per unit of output. They can fall even when hourly compensation rises if output per hour grows faster. That was the case in this revision. The report describes costs across nonfarm businesses, so it cannot tell you how much your paycheck, credit card APR or mortgage quote will change. For the separate employment and pay measures, see the <Link href="/blog/november-2026-jobs-report-fed-december">November jobs report breakdown</Link>.</p>
      <p>If you carry a variable-rate balance, compare scenarios using the current APR on your statement and the index terms in your agreement. The <Link href="/calculators/credit-card">credit card payoff calculator</Link> lets you see how repayment changes under different APRs and monthly payments while you wait for an actual rate update.</p>

      <h2>How much would a variable-rate balance cost?</h2>
      <div className="overflow-x-auto">
        <table>
          <thead><tr><th scope="col">Balance</th><th scope="col">Hold</th><th scope="col">+0.25 point</th><th scope="col">+0.50 point</th></tr></thead>
          <tbody>
            <tr><th scope="row">$5,000</th><td>No change</td><td>+$1.04 a month</td><td>+$2.08 a month</td></tr>
            <tr><th scope="row">$25,000</th><td>No change</td><td>+$5.21 a month</td><td>+$10.42 a month</td></tr>
            <tr><th scope="row">$50,000</th><td>No change</td><td>+$10.42 a month</td><td>+$20.83 a month</td></tr>
            <tr><th scope="row">$100,000</th><td>No change</td><td>+$20.83 a month</td><td>+$41.67 a month</td></tr>
          </tbody>
        </table>
      </div>
      <p>Calculation: balance multiplied by the rate change, divided by 12. It assumes the full change passes through, the balance stays the same and interest only. &quot;Hold&quot; means no change from the Fed; your rate can still move for other reasons.</p>

      <p>For the latest data behind the debate, see the <Link href="/blog/beige-book-november-2026-inflation-fed">November Beige Book and inflation report</Link>. For hiring, quits and layoffs, see the <Link href="/blog/jolts-report-october-2026-job-openings">October 2026 JOLTS job openings report</Link>.</p>

      <h2>What happens to a HELOC?</h2>
      <p>Find the index and margin in your agreement, then check when the lender applies index changes and what caps exist. A line in its draw period may show the increase as a higher interest-only payment. A repayment-period line also includes principal. Test your balance in the <Link href="/calculators/heloc">HELOC calculator</Link>.</p>

      <h2>What about credit cards?</h2>
      <p>Most card agreements describe how a variable APR follows an index. The extra cost per month is small next to the interest already charged on a carried balance, so a payoff plan matters more than one meeting. Use the <Link href="/calculators/credit-card">credit card calculator</Link> to compare payments.</p>

      <h3>What the December 7 consumer-credit report tells cardholders</h3>
      <p>The <a href="https://www.federalreserve.gov/releases/g19/20261207/">Federal Reserve’s December 7 G.19 report</a> estimated that October revolving consumer credit fell at a seasonally adjusted annual rate of 2.6%, following a revised 13.4% rise in September. Total consumer credit rose at a 1.4% annual rate in October, down from a revised 6.0% in September. Nonrevolving credit rose at a 2.8% annual rate in October. The October readings are preliminary. Our <Link href="/blog/consumer-credit-october-2026-fed-g19">October consumer credit breakdown</Link> adds the balances and bank card rates from the same report.</p>
      <p>These are changes in outstanding borrowing expressed at annual rates. They do not measure changes in card APRs, and the October data predate both holiday spending and the December rate decision. For your next statement, use the APR and balance shown by your issuer. If you have multiple cards, compare how an extra payment changes your payoff date in the <Link href="/blog/credit-card-payoff-calculator-strategies">credit card payoff strategies guide</Link>.</p>

      <h2>Should you open or break a CD?</h2>
      <p>Banks set CD yields themselves and may price in expected moves early. An existing fixed-rate CD does not change. Before breaking one for a higher yield, compare the penalty with the extra interest in our <Link href="/blog/cd-early-withdrawal-break-even">CD break-even guide</Link>.</p>

      <h2>Will mortgage rates change?</h2>
      <p>Freddie Mac&apos;s weekly average for {PMMS.label} was {PMMS.thirtyYear.toFixed(2)}% for a 30-year fixed loan and {PMMS.fifteenYear.toFixed(2)}% for a 15-year fixed loan. A new fixed-rate quote depends on bond markets, your profile and the lock period, not only the Fed. An existing fixed-rate mortgage does not change. See <Link href="/mortgage-rates">current mortgage rate averages</Link>.</p>

      <h2>What can you do before December 9?</h2>
      <ul>
        <li>List every variable-rate balance and its current APR.</li>
        <li>Run the table above with your own balance.</li>
        <li>Ask your lender about rate-lock or fixed-rate conversion terms, including fees.</li>
        <li>Keep cash for the next payment before moving savings into a term account.</li>
      </ul>
    </ReviewedGuide>
  );
}
