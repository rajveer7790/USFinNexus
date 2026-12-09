import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/ny-fed-consumer-expectations-november-2026';
const url = `https://usfinnexus.com${path}`;
const title = 'NY Fed Consumer Expectations Nov 2026: Inflation at 3.5%';
const description = 'NY Fed November 2026 survey: year-ahead inflation expectations fell to 3.5% and job-loss fears rose to 15.4%. Chart, October comparison and a checklist.';
const image = '/images/ny-fed-consumer-expectations-november-2026.webp';
const alt = 'Bar chart comparing October and November 2026 year-ahead price expectations from the New York Fed survey, with overall inflation falling from 3.9 to 3.5 percent and gas from 4.2 to 2.6 percent';
const novRelease = 'https://www.newyorkfed.org/newsevents/news/research/2026/20261207';
const octRelease = 'https://www.newyorkfed.org/newsevents/news/research/2026/20261109';
const scePage = 'https://www.newyorkfed.org/microeconomics/sce';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: '2026-12-09', modifiedTime: '2026-12-10', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['What did the NY Fed consumer expectations survey show for November 2026?', 'The New York Fed released the November 2026 Survey of Consumer Expectations on December 7, 2026. Median inflation expectations fell to 3.5% one year ahead and 3.2% three years ahead, and held at 3.0% five years ahead. The expected chance of losing a job in the next 12 months rose to 15.4%, the highest since March 2025.'],
  ['Is the NY Fed survey the same as the inflation rate?', 'No. The Survey of Consumer Expectations asks about 1,300 household heads what they expect prices to do. Actual inflation is measured by reports such as the BLS consumer price index and the BEA PCE price index. Expectations can be higher or lower than the inflation that later shows up in those reports.'],
  ['Why does the Federal Reserve watch inflation expectations?', 'Expectations can feed into the prices businesses set and the pay raises workers ask for. The Fed has a 2% inflation goal measured by the PCE price index, so it watches whether people expect inflation to stay well above that level, especially over three- and five-year horizons.'],
  ['When is the next Survey of Consumer Expectations release?', 'The December 2026 survey results should follow in January 2027. The New York Fed posts exact dates on its Center for Microeconomic Data release calendar. Each release covers the survey fielded during the previous calendar month.'],
];

// New York Fed Survey of Consumer Expectations. Median expected year-ahead price change, percent.
// November values: release of Dec 7, 2026. October values: release of Nov 9, 2026.
const items = ['All prices', 'Gas', 'Food', 'Rent', 'College', 'Medical care'];
const oct = [3.9, 4.2, 5.5, 7.7, 7.6, 9.3];
const nov = [3.5, 2.6, 4.9, 7.1, 7.5, 9.5];
const blue = '#2a78d6';
const orange = '#eb6834';

function PriceChart() {
  const left = 172;
  const scale = 41;
  const rowH = 70;
  const bar = (y: number, v: number, fill: string, label: string) => {
    const w = v * scale;
    return <path d={`M${left} ${y}H${left + w - 4}q4 0 4 4v12q0 4-4 4H${left}Z`} fill={fill}><title>{label}</title></path>;
  };
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Median year-ahead price expectations, October vs November 2026</figcaption>
      <p className="mt-2 flex flex-wrap gap-4 text-sm">
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: orange }} />October 2026</span>
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: blue }} />November 2026</span>
      </p>
      <svg viewBox="0 0 640 470" role="img" aria-label="Median year-ahead expected price change from the New York Fed survey. All prices: 3.9 percent in October, 3.5 percent in November. Gas: 4.2 to 2.6. Food: 5.5 to 4.9. Rent: 7.7 to 7.1. College: 7.6 to 7.5. Medical care: 9.3 to 9.5." className="mt-2 h-auto w-full">
        {[0, 2, 4, 6, 8, 10].map(v => (
          <g key={v}>
            <line x1={left + v * scale} x2={left + v * scale} y1="10" y2="430" stroke={v === 0 ? '#0f172a' : '#e2e8f0'} strokeWidth={v === 0 ? 2 : 1} />
            <text x={left + v * scale} y="458" textAnchor="middle" fontSize="22" fill="#475569">{v}%</text>
          </g>
        ))}
        {items.map((name, i) => {
          const y = 18 + i * rowH;
          return (
            <g key={name}>
              <text x={left - 10} y={y + 30} textAnchor="end" fontSize="24" fontWeight="600" fill="#0f172a">{name}</text>
              {bar(y, oct[i], orange, `${name}, October 2026: ${oct[i].toFixed(1)}%`)}
              {bar(y + 22, nov[i], blue, `${name}, November 2026: ${nov[i].toFixed(1)}%`)}
              <text x={left + oct[i] * scale + 8} y={y + 16} fontSize="22" fill="#0f172a">{oct[i].toFixed(1)}</text>
              <text x={left + nov[i] * scale + 8} y={y + 38} fontSize="22" fontWeight="700" fill="#0f172a">{nov[i].toFixed(1)}</text>
            </g>
          );
        })}
      </svg>
      <p className="text-sm text-slate-600">Source: Federal Reserve Bank of New York, Survey of Consumer Expectations, releases of November 9 and December 7, 2026. Medians of what respondents expect over the next 12 months.</p>
    </figure>
  );
}

const narrowTable = 'text-sm [&_td]:!px-1 [&_th]:!px-1 [&_td]:![overflow-wrap:normal] [&_th]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![word-break:normal]';

export default function Page() {
  return (
    <ReviewedGuide
      title="NY Fed Consumer Expectations, November 2026: What Changed"
      description={description}
      path={path}
      published="2026-12-09"
      modified="2026-12-10"
      image={image}
      alt={alt}
      answer={<>The New York Fed&apos;s <strong>November 2026 Survey of Consumer Expectations</strong>, released December 7, showed median <strong>year-ahead inflation expectations falling to 3.5%</strong> from 3.9% in October. Three-year expectations eased to <strong>3.2%</strong> and five-year expectations held at <strong>3.0%</strong>. Gas price expectations dropped to 2.6%, but the expected chance of <strong>losing a job rose to 15.4%</strong>, the highest since March 2025, and more households said credit is harder to get.</>}
      faqs={faqs}
    >
      <h2>What is the NY Fed Survey of Consumer Expectations?</h2>
      <p>The <strong>Survey of Consumer Expectations (SCE)</strong> is a monthly online survey run by the Federal Reserve Bank of New York&apos;s Center for Microeconomic Data. It asks a rotating panel of about 1,300 household heads what they expect for prices, jobs, income, spending and credit. Each person stays in the panel for up to 12 months, so the bank can follow how the same people change their views over time. The November survey was fielded from November 1 through November 30, 2026.</p>
      <p>A <strong>median inflation expectation</strong> is the middle answer: half of respondents expect more inflation and half expect less. It is a forecast by households, not a measurement of prices. Actual inflation comes from reports such as the BEA&apos;s PCE price index, which our <Link href="/blog/october-2026-pce-inflation-household-budget">October PCE inflation guide</Link> covers.</p>

      <h2>How did inflation expectations change in November 2026?</h2>
      <p>According to the <a href={novRelease}>December 7 New York Fed release</a>, median expectations fell 0.4 percentage point to 3.5% at the one-year horizon and 0.1 point to 3.2% at the three-year horizon. The five-year reading stayed at 3.0%. In the <a href={octRelease}>October survey</a>, the three readings were 3.9%, 3.3% and 3.0%, all unchanged from September. Disagreement among respondents widened at the one-year horizon even as the median fell.</p>
      <p>Every reading is still above the Fed&apos;s 2% inflation goal. The decline matters because the one-year measure had been stuck at 3.9% for two months, and the Fed pays close attention to whether expectations drift up or settle down.</p>

      <h2>Which prices do households expect to rise most?</h2>
      <p>The survey also asks about specific items. Expectations eased for gas, food, rent and college, while medical care edged up to the highest reading in the group.</p>
      <PriceChart />
      <div className="overflow-x-auto">
        <table className={narrowTable}>
          <thead><tr><th scope="col">Expected change</th><th scope="col">Oct</th><th scope="col">Nov</th><th scope="col">Change</th></tr></thead>
          <tbody>{items.map((name, i) => <tr key={name}><th scope="row">{name}</th><td>{oct[i].toFixed(1)}%</td><td>{nov[i].toFixed(1)}%</td><td>{(nov[i] - oct[i] > 0 ? '+' : '') + (nov[i] - oct[i]).toFixed(1)}</td></tr>)}</tbody>
        </table>
      </div>
      <p>The table holds the same medians as the chart; the change column is in percentage points. Gas saw the largest drop, 1.6 points, after a 0.6-point fall in October. Medical care, at 9.5%, and rent, at 7.1%, remain well above the overall 3.5% figure, which is a reminder that the average hides very different price paths across a household budget.</p>

      <h2>What did the survey say about jobs and pay?</h2>
      <p>Labor views were mixed. The mean probability that U.S. unemployment will be higher a year from now fell 3.5 points to 41.8%, after reaching 45.3% in October, its highest since April 2020. At the same time, the mean chance of losing one&apos;s own job in the next 12 months rose 1.5 points to <strong>15.4%</strong>. The chance of finding a new job after a job loss ticked up to 46.6%.</p>
      <p>Median expected earnings growth slipped to 2.5% from 2.6%. Set beside the 3.5% inflation expectation, that implies households, in the middle, expect pay to trail prices by about one percentage point over the next year. That is our simple subtraction of two medians, not a figure the New York Fed published.</p>

      <h2>What changed in household finance and credit?</h2>
      <div className="overflow-x-auto">
        <table className={narrowTable}>
          <thead><tr><th scope="col">Measure</th><th scope="col">Oct</th><th scope="col">Nov</th></tr></thead>
          <tbody>
            <tr><th scope="row">Income growth (median)</th><td>3.0%</td><td>3.0%</td></tr>
            <tr><th scope="row">Spending growth (median)</th><td>5.3%</td><td>5.4%</td></tr>
            <tr><th scope="row">Miss a debt payment (mean)</th><td>13.8%</td><td>12.4%</td></tr>
            <tr><th scope="row">Higher savings rates (mean)</th><td>31.6%</td><td>29.5%</td></tr>
            <tr><th scope="row">Higher stock prices (mean)</th><td>40.0%</td><td>38.4%</td></tr>
          </tbody>
        </table>
      </div>
      <p>The expected chance of missing a minimum debt payment in the next three months fell 1.4 points to 12.4%, below its 12-month average of 12.7%. But more households said credit is <strong>harder to get</strong> than a year ago, and fewer expect it to get easier. Fewer people also expect savings account rates to be higher in a year: that probability fell to 29.5% from 31.6%.</p>
      <p>Expected spending growth of 5.4% is 2.4 points above expected income growth of 3.0%. For example, consider a household that spends $4,000 a month: 5.4% more spending would add about $216 a month, while 3.0% more income on a $4,000 take-home check adds about $120. That leaves a $96 monthly gap before any spending changes. Enter your own take-home pay and recurring expenses in the <Link href="/calculators/budget">monthly budget calculator</Link> and compare your current budget with one using your actual rent, insurance and grocery estimates.</p>

      <h2>How does this connect to the December 9 Fed decision?</h2>
      <p>The survey measures what households expected in November. On December 9, the <a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm">Federal Reserve raised its target range to 4.00%–4.25%</a>. For examples of how a quarter-point change in your account rate could affect borrowing costs, see our <Link href="/blog/fed-december-2026-decision-heloc-cards-cds">December Fed decision guide</Link>.</p>

      <h2>What should your household check now?</h2>
      <ul>
        <li><strong>Budget gap:</strong> compare your expected spending with your expected take-home pay in the <Link href="/calculators/budget">budget calculator</Link>.</li>
        <li><strong>Paycheck:</strong> if a raise is smaller than 3.5%, see the actual take-home change in the <Link href="/calculators/paycheck">paycheck calculator</Link>.</li>
        <li><strong>Job-loss buffer:</strong> size a cash reserve with our <Link href="/blog/emergency-fund-how-much-2026">emergency fund guide</Link>.</li>
        <li><strong>Card balances:</strong> if credit is getting harder to get, plan a payoff instead of relying on new credit, using the <Link href="/calculators/debt-payoff">debt payoff calculator</Link>.</li>
        <li><strong>Savings rate:</strong> check what your current savings or CD rate earns against expected inflation in the <Link href="/calculators/investment">investment calculator</Link>.</li>
      </ul>

      <h2>Where can you read the full data?</h2>
      <p>The New York Fed posts charts and downloadable series on its <a href={scePage}>Survey of Consumer Expectations page</a>, including results by age, income and education. All figures in this article come from the <a href={novRelease}>December 7, 2026 release</a> and the <a href={octRelease}>November 9, 2026 release</a>. This article is general information, not financial advice.</p>
    </ReviewedGuide>
  );
}
