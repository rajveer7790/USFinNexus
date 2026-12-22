import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/credit-card-delinquency-rate-q3-2026-fed';
const url = `https://usfinnexus.com${path}`;
const title = 'Credit Card Delinquency Rate Q3 2026: Down to 2.83%';
const description = 'Fed data show the credit card delinquency rate fell to 2.83% in Q3 2026, but was 6.73% at smaller banks. See charts, charge-offs and late-payment steps.';
const image = '/images/credit-card-delinquency-rate-q3-2026-fed.webp';
const alt = 'Line chart of US bank credit card delinquency and charge-off rates from 2023 to the third quarter of 2026, ending at 2.83 percent and 3.64 percent';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: '2026-12-20', modifiedTime: '2026-12-20', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['What is the credit card delinquency rate right now?', 'The latest Federal Reserve figure is 2.83% of credit card loans at all commercial banks for the third quarter of 2026, seasonally adjusted. The rate was 2.85% in the second quarter and 2.98% a year earlier.'],
  ['What is the credit card charge-off rate?', 'It was 3.64% in the third quarter of 2026, down from 3.82% in the second quarter and 4.17% a year earlier. The rate is annualized and net of money banks recovered.'],
  ['Do you still owe a credit card balance after it is charged off?', 'Yes, unless the bank forgave or cancelled the debt. The Office of the Comptroller of the Currency describes a charge-off as an accounting procedure that does not remove your obligation. The bank can keep collecting or sell the account.'],
  ['When does the Fed publish the next delinquency rates?', 'The Fed says data for each quarter become available about 60 days after the quarter ends. Fourth-quarter 2026 figures should therefore appear around the start of March 2027, though no exact date is given.'],
];

// Federal Reserve Board, all commercial banks, seasonally adjusted, percent. [quarter, delinquency, charge-off]
const trend: [string, number, number][] = [
  ['Q1 2023', 2.47, 2.88], ['Q2 2023', 2.75, 3.26], ['Q3 2023', 2.94, 3.7], ['Q4 2023', 3.1, 4.17],
  ['Q1 2024', 3.17, 4.43], ['Q2 2024', 3.23, 4.58], ['Q3 2024', 3.2, 4.65], ['Q4 2024', 3.08, 4.56],
  ['Q1 2025', 3.05, 4.47], ['Q2 2025', 3.04, 4.19], ['Q3 2025', 2.98, 4.17], ['Q4 2025', 2.94, 4.08],
  ['Q1 2026', 2.91, 3.84], ['Q2 2026', 2.85, 3.82], ['Q3 2026', 2.83, 3.64],
];

// Credit card loans by bank size, Q3 2026. [measure, 100 largest, all other]
const sizes: [string, number, number][] = [['Delinquency rate', 2.71, 6.73], ['Charge-off rate', 3.54, 7.56]];

// Delinquency rates by loan type: Q3 2025, Q2 2026, Q3 2026.
const loans: [string, number, number, number][] = [
  ['Credit cards', 2.98, 2.85, 2.83],
  ['Other consumer loans', 2.33, 2.33, 2.32],
  ['Home loans', 1.79, 1.85, 1.81],
  ['Commercial real estate', 1.57, 1.52, 1.48],
  ['All loans and leases', 1.46, 1.42, 1.39],
];

const BLUE = '#2a78d6';
const ORANGE = '#eb6834';
const pct = (v: number) => `${v.toFixed(2)}%`;
const tableClass = 'text-sm [&_td]:!px-1 [&_th]:!px-1 [&_td]:![overflow-wrap:normal] [&_th]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![word-break:normal]';

function Legend({ items }: { items: [string, string] }) {
  return (
    <p className="mt-2 flex flex-wrap gap-4 text-sm">
      {items.map((t, i) => <span key={t}><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: i ? ORANGE : BLUE }} />{t}</span>)}
    </p>
  );
}

function TrendChart() {
  const base = 250;
  const x = (i: number) => 34 + i * 21.5;
  const y = (v: number) => base - v * 46;
  const line = (k: 1 | 2) => trend.map((r, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(r[k]).toFixed(1)}`).join('');
  const last = trend.length - 1;
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Credit card delinquency and charge-off rates, all US commercial banks</figcaption>
      <Legend items={['Delinquency rate', 'Charge-off rate']} />
      <svg viewBox="0 0 390 285" role="img" aria-label="The delinquency rate rose from 2.47 percent in the first quarter of 2023 to 3.23 percent in the second quarter of 2024, then fell to 2.83 percent in the third quarter of 2026. The charge-off rate rose from 2.88 percent to a 4.65 percent peak in the third quarter of 2024, then fell to 3.64 percent." className="mt-3 h-auto w-full max-w-xl">
        {[0, 1, 2, 3, 4, 5].map(v => <g key={v}><line x1="34" x2="338" y1={y(v)} y2={y(v)} stroke={v ? '#e2e8f0' : '#475569'} /><text x="28" y={y(v) + 5} textAnchor="end" fontSize="13" fill="#475569">{v}%</text></g>)}
        {[0, 4, 8, 12].map(i => <g key={i}><line x1={x(i)} x2={x(i)} y1={base} y2={base + 5} stroke="#475569" /><text x={x(i)} y={base + 20} textAnchor={i ? 'middle' : 'start'} fontSize="13" fill="#475569">{trend[i][0]}</text></g>)}
        {([1, 2] as const).map(k => (
          <g key={k}>
            <path d={line(k)} fill="none" stroke={k === 1 ? BLUE : ORANGE} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
            {trend.map((r, i) => <circle key={r[0]} cx={x(i)} cy={y(r[k])} r={i === last ? 4.5 : 8} fill={i === last ? (k === 1 ? BLUE : ORANGE) : 'transparent'}><title>{`${r[0]} ${k === 1 ? 'delinquency' : 'charge-off'}: ${pct(r[k])}`}</title></circle>)}
            <text x={x(last) + 9} y={y(trend[last][k]) + 5} fontSize="14" fontWeight="700" fill="#0f172a">{pct(trend[last][k])}</text>
          </g>
        ))}
        <text x={x(6)} y={y(4.65) - 9} textAnchor="middle" fontSize="13" fill="#0f172a">4.65%</text>
        <text x={x(5)} y={y(3.23) + 20} textAnchor="middle" fontSize="13" fill="#0f172a">3.23%</text>
      </svg>
      <p className="mt-2 text-sm text-slate-600">Source: Federal Reserve Board, updated December 1, 2026. Seasonally adjusted. Axis starts at zero.</p>
    </figure>
  );
}

function SizeChart() {
  const bar = (y: number, v: number, fill: string, label: string) => {
    const w = v * 40;
    return (
      <g>
        <path d={`M0 ${y}H${w - 4}q4 0 4 4v12q0 4 -4 4H0Z`} fill={fill}><title>{label}</title></path>
        <text x={w + 7} y={y + 15} fontSize="14" fill="#0f172a">{pct(v)}</text>
      </g>
    );
  };
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Credit card loans by bank size, Q3 2026</figcaption>
      <Legend items={['100 largest banks', 'All other banks']} />
      <svg viewBox="0 0 390 164" role="img" aria-label="At the 100 largest banks the card delinquency rate was 2.71 percent and the charge-off rate 3.54 percent. At all other banks they were 6.73 and 7.56 percent." className="mt-3 h-auto w-full max-w-xl">
        {sizes.map(([name, large, other], i) => (
          <g key={name}>
            <text x="0" y={i * 84 + 14} fontSize="14" fontWeight="700" fill="#0f172a">{name}</text>
            {bar(i * 84 + 22, large, BLUE, `${name}, 100 largest banks: ${pct(large)}`)}
            {bar(i * 84 + 44, other, ORANGE, `${name}, all other banks: ${pct(other)}`)}
          </g>
        ))}
        <line x1="0.5" x2="0.5" y1="20" y2="152" stroke="#475569" />
      </svg>
      <p className="mt-2 text-sm text-slate-600">Source: Federal Reserve Board, updated December 1, 2026. Seasonally adjusted. Bars start at zero.</p>
    </figure>
  );
}

export default function Page() {
  return (
    <ReviewedGuide
      title="Credit Card Delinquency Rate Fell to 2.83% in Q3 2026, Fed Data Show"
      description={description}
      path={path}
      published="2026-12-20"
      modified="2026-12-20"
      image={image}
      alt={alt}
      answer={<>The credit card delinquency rate at US commercial banks was <strong>2.83% in the third quarter of 2026</strong>, down from 2.98% a year earlier and the lowest since the second quarter of 2023, according to the Federal Reserve. The charge-off rate fell to <strong>3.64%</strong>. The average hides a wide gap: <strong>2.71%</strong> at the 100 largest banks and <strong>6.73%</strong> at all others.</>}
      faqs={faqs}
    >
      <p>These figures come from the Federal Reserve Board&apos;s <a href="https://www.federalreserve.gov/releases/chargeoff/default.htm">charge-off and delinquency rates release</a>, last updated December 1, 2026. It is built from the financial reports banks file each quarter, so it counts loans held by banks rather than people surveyed.</p>

      <h2>What is the credit card delinquency rate?</h2>
      <p><strong>The delinquency rate</strong> is the share of credit card loans, by dollar value, that are at least 30 days past due or no longer accruing interest. It is measured at the end of the quarter. At 2.83%, about $2.83 of every $100 in bank card loans was late at the end of September.</p>
      <p><strong>The charge-off rate</strong> is the value of loans banks removed from their books as losses, minus recoveries, as an annualized share of average loans. Delinquency shows who is behind now. Charge-offs show losses already taken.</p>

      <h2>Is credit card delinquency going up or down?</h2>
      <p>It is going down slowly. The delinquency rate has fallen for nine quarters in a row since its recent high of 3.23% in the second quarter of 2024. The charge-off rate has fallen for eight in a row since 4.65% in the third quarter of 2024. The latest delinquency move was small, only 0.02 percentage point.</p>
      <TrendChart />
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Quarter</th><th scope="col">Delinquency</th><th scope="col">Charge-off</th></tr></thead>
          <tbody>{[...trend].reverse().map(r => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{pct(r[1])}</td><td>{pct(r[2])}</td></tr>)}</tbody>
        </table>
      </div>
      <p>Compare that with the last quarter of 2019, before the pandemic. Delinquency was 2.61% then, so today&apos;s rate is still higher. Charge-offs were 3.77%, so today&apos;s rate is slightly lower. The Fed lists every quarter in its <a href="https://www.federalreserve.gov/releases/chargeoff/delallsa.htm">delinquency table</a> and <a href="https://www.federalreserve.gov/releases/chargeoff/chgallsa.htm">charge-off table</a>.</p>

      <h2>Why is the rate so much higher at smaller banks?</h2>
      <p>At banks outside the 100 largest, 6.73% of card loans were delinquent, about two and a half times the large-bank rate. That rate rose from 6.52% in the second quarter, while the large-bank rate slipped from 2.74% to 2.71%.</p>
      <SizeChart />
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Card loans, Q3 2026</th><th scope="col">100 largest</th><th scope="col">All others</th></tr></thead>
          <tbody>{sizes.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{pct(r[1])}</td><td>{pct(r[2])}</td></tr>)}</tbody>
        </table>
      </div>
      <p>The Fed does not give a reason for the gap. Banks differ in the customers they accept and the cards they offer, so the figure does not show that any one small bank is unsafe or that its cards are worse. The all-bank average sits close to the large-bank rate because large banks hold most card balances. See the Fed tables for the <a href="https://www.federalreserve.gov/releases/chargeoff/deltop100sa.htm">100 largest banks</a> and <a href="https://www.federalreserve.gov/releases/chargeoff/delothersa.htm">all other banks</a>.</p>

      <h2>How do cards compare with other loans?</h2>
      <p>Credit cards have the highest delinquency rate in the table below. Home loans are the one type here with a higher rate than a year ago.</p>
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Percent delinquent</th><th scope="col">Q3 2025</th><th scope="col">Q2 2026</th><th scope="col">Q3 2026</th></tr></thead>
          <tbody>{loans.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1].toFixed(2)}</td><td>{r[2].toFixed(2)}</td><td>{r[3].toFixed(2)}</td></tr>)}</tbody>
        </table>
      </div>
      <p>&quot;Home loans&quot; is the Fed&apos;s residential real estate category at banks, which includes home equity lines. A separate Fed release on December 16 put <a href="https://www.federalreserve.gov/releases/dsr/default.htm">household debt payments</a> at 11.07% of after-tax income in the third quarter, up from 10.97% in the second and below 11.17% a year earlier.</p>

      <h2>Why does the New York Fed report a different number?</h2>
      <p>The New York Fed uses credit reports, not bank filings. Its <a href="https://www.newyorkfed.org/newsevents/news/research/2026/20261110">third-quarter report</a> shows 6.87% of card balances, at an annual rate, newly becoming 90 or more days late, down from 7.05% a year earlier. That is a flow over time. The 2.83% figure is a snapshot of bank loans 30 or more days late.</p>
      <p>Charged-off debt is another difference. Banks remove it from their books, but it can stay on credit reports, where the New York Fed counts it as severely derogatory. Both sources show card trouble easing over the year. Our <Link href="/blog/household-debt-q3-2026-new-york-fed">New York Fed household debt guide</Link> covers that report in full.</p>

      <h2>What happens when a card payment is late?</h2>
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Days late</th><th scope="col">What can happen</th></tr></thead>
          <tbody>
            <tr><th scope="row">30</th><td>The bank counts the loan as delinquent in this Fed data</td></tr>
            <tr><th scope="row">60</th><td>The issuer may raise the APR on your existing balance, after giving notice</td></tr>
            <tr><th scope="row">180</th><td>Bank regulators&apos; policy calls for the card balance to be charged off</td></tr>
          </tbody>
        </table>
      </div>
      <p>The 60-day rule is in <a href="https://www.consumerfinance.gov/rules-policy/regulations/1026/55/">Regulation Z</a>. The increase must end if the issuer then receives six required minimum payments in a row on time, counting from the first one due after the increase. The 180-day mark comes from the <a href="https://www.federalregister.gov/documents/2000/06/12/00-14704/uniform-retail-credit-classification-and-account-management-policy">regulators&apos; retail credit policy</a>.</p>
      <p>A charge-off is not forgiveness. The <a href="https://www.helpwithmybank.gov/help-topics/personal-auto-loans/personal-loans/loan-charge-off.html">Office of the Comptroller of the Currency</a> says you still owe the loan unless the bank forgave or cancelled it. Credit bureaus can generally report most negative information for <a href="https://www.consumerfinance.gov/ask-cfpb/how-long-does-information-stay-on-my-credit-report-en-323/">seven years</a>.</p>

      <h3>What does carrying a balance cost?</h3>
      <p>For example, consider a $5,000 balance at 22.36%, the average third-quarter rate on accounts charged interest in the <a href="https://www.federalreserve.gov/releases/g19/current/default.htm">Fed&apos;s G.19 report</a>. One month of interest is about $93, using balance times rate divided by 12. A minimum payment near that amount would barely reduce the debt.</p>

      <h2>What should you do if you might miss a payment?</h2>
      <ul>
        <li><strong>Call first:</strong> contact the issuer before the due date. The <a href="https://www.consumerfinance.gov/ask-cfpb/what-should-i-do-if-i-cant-pay-my-credit-card-bills-en-1697/">CFPB suggests</a> explaining why you cannot pay, what you can afford and when normal payments could restart.</li>
        <li><strong>Find the money:</strong> list income and required bills in the <Link href="/calculators/budget">budget calculator</Link>.</li>
        <li><strong>See the payoff date:</strong> enter your balance and APR in the <Link href="/calculators/credit-card">credit card calculator</Link>.</li>
        <li><strong>Rank several debts:</strong> compare payoff orders in the <Link href="/calculators/debt-payoff">debt payoff calculator</Link>.</li>
        <li><strong>Check your load:</strong> measure payments against income with the <Link href="/calculators/dti">debt-to-income calculator</Link>.</li>
        <li><strong>Avoid upfront fees:</strong> a debt settlement company may not collect its fee before it settles your debt, the CFPB says.</li>
        <li><strong>Check the record:</strong> if a late mark is wrong, follow our <Link href="/blog/dispute-credit-report-errors">credit report dispute guide</Link>.</li>
      </ul>

      <h2>What does this data not tell you?</h2>
      <p>It ends in September 2026, before the Fed <a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm">raised its target range to 4% to 4.25%</a> on December 9. Many card rates move with the prime rate, so the effect on payments would appear in later data. Read <Link href="/blog/fed-december-2026-decision-heloc-cards-cds">what the December increase means for cards, HELOCs and CDs</Link>. For how banks changed card approvals by credit score, see our <Link href="/blog/senior-loan-officer-survey-october-2026-credit-cards">October 2026 loan officer survey guide</Link>. Past rates are also revised: the Fed now shows 2.98% for the third quarter of 2025, compared with 2.99% in the <a href="https://alfred.stlouisfed.org/series?seid=DRCCLACBS">St. Louis Fed archive</a> before this update.</p>
    </ReviewedGuide>
  );
}
