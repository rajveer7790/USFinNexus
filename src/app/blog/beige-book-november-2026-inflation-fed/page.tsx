import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/beige-book-november-2026-inflation-fed';
const url = `https://usfinnexus.com${path}`;
const title = 'Beige Book November 2026: What It Means Before Dec. 9';
const description = 'The Nov. 25 Beige Book and PCE inflation report with a chart: growth, jobs, prices and housing, and what to check before the December 9 Fed decision.';
const image = '/images/beige-book-november-2026-inflation-fed.webp';
const alt = 'Chart graphic of October 2026 PCE inflation at 3.8 percent and core PCE at 3.3 percent';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['What did the November 2026 Beige Book say?', 'Eight of the twelve Federal Reserve Districts reported slight to moderate growth and four reported no change. Prices increased moderately, employment rose slightly and residential real estate activity weakened.'],
  ['What was PCE inflation in October 2026?', 'The Bureau of Economic Analysis reported that the PCE price index rose 3.8% from a year earlier, and 3.3% excluding food and energy. Both were released on November 25, 2026.'],
  ['Is the Beige Book a Fed rate decision?', 'No. It is a summary of anecdotal reports gathered by the twelve Reserve Banks. The rate decision comes from the Federal Open Market Committee.'],
  ['When does the Fed decide next?', 'The Federal Open Market Committee is scheduled to meet December 8 and 9, 2026.'],
];

const months = ['Jul', 'Aug', 'Sep', 'Oct'];
const headline = [3.4, 3.5, 3.7, 3.8];
const core = [3.0, 3.0, 3.1, 3.3];

function InflationChart() {
  const base = 290;
  const scale = 60;
  const bar = (x: number, v: number, fill: string, label: string) => {
    const y = base - v * scale;
    return <path d={`M${x} ${base}V${y + 4}q0-4 4-4h36q4 0 4 4V${base}Z`} fill={fill}><title>{label}</title></path>;
  };
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">PCE inflation, change from a year earlier (2026)</figcaption>
      <p className="mt-2 flex flex-wrap gap-4 text-sm">
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: '#2a78d6' }} />All items</span>
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: '#eb6834' }} />Excluding food and energy (core)</span>
        <span>- - - Fed 2% goal</span>
      </p>
      <svg viewBox="0 0 640 330" role="img" aria-label="Headline PCE inflation rose from 3.4 percent in July to 3.8 percent in October 2026. Core rose from 3.0 to 3.3 percent. Both are above the 2 percent goal." className="mt-2 h-auto w-full">
        {[0, 1, 2, 3, 4].map(v => <g key={v}><line x1="46" x2="630" y1={base - v * scale} y2={base - v * scale} stroke="#e2e8f0" /><text x="38" y={base - v * scale + 5} textAnchor="end" fontSize="15" fill="#475569">{v}%</text></g>)}
        {months.map((m, i) => {
          const x = 80 + i * 142;
          return (
            <g key={m}>
              {bar(x, headline[i], '#2a78d6', `${m} 2026 all items: ${headline[i].toFixed(1)}%`)}
              {bar(x + 46, core[i], '#eb6834', `${m} 2026 core: ${core[i].toFixed(1)}%`)}
              <text x={x + 22} y={base - headline[i] * scale - 8} textAnchor="middle" fontSize="15" fill="#0f172a">{headline[i].toFixed(1)}</text>
              <text x={x + 68} y={base - core[i] * scale - 8} textAnchor="middle" fontSize="15" fill="#0f172a">{core[i].toFixed(1)}</text>
              <text x={x + 45} y="315" textAnchor="middle" fontSize="16" fill="#0f172a">{m}</text>
            </g>
          );
        })}
        <line x1="46" x2="630" y1={base - 2 * scale} y2={base - 2 * scale} stroke="#0f172a" strokeWidth="2" strokeDasharray="7 5" />
      </svg>
      <p className="text-sm text-slate-600">Source: U.S. Bureau of Economic Analysis, released November 25, 2026.</p>
    </figure>
  );
}

export default function Page() {
  return (
    <ReviewedGuide
      title="Fed Beige Book and 3.8% Inflation: What They Mean for Your Money"
      description={description}
      path={path}
      published="2026-11-30"
      modified="2026-11-30"
      image={image}
      alt={alt}
      answer={<>Two reports released on <strong>November 25, 2026</strong> set the scene for the December 8-9 Fed meeting. The Beige Book showed <strong>slight to moderate growth in 8 of 12 Districts</strong> and moderate price increases. PCE inflation was <strong>3.8%</strong> over a year, or <strong>3.3%</strong> excluding food and energy, both above the Fed&apos;s 2% goal.</>}
      faqs={faqs}
    >
      <h2>How high is inflation now?</h2>
      <p>The <strong>PCE price index</strong> is the Bureau of Economic Analysis measure of prices paid for goods and services by or for people in the United States. <strong>Core PCE</strong> is the same index without food and energy.</p>
      <InflationChart />
      <div className="overflow-x-auto">
        <table>
          <thead><tr><th scope="col">Month, 2026</th><th scope="col">PCE, all items</th><th scope="col">Core PCE</th></tr></thead>
          <tbody>{months.map((m, i) => <tr key={m}><th scope="row">{m}</th><td>{headline[i].toFixed(1)}%</td><td>{core[i].toFixed(1)}%</td></tr>)}</tbody>
        </table>
      </div>
      <p>From July to October, the all-items rate rose 0.4 percentage point and the core rate rose 0.3 point. October stood 1.8 points and 1.3 points above 2%. See the <a href="https://www.bea.gov/data/personal-consumption-expenditures-price-index">BEA PCE price index</a> and <a href="https://www.bea.gov/data/personal-consumption-expenditures-price-index-excluding-food-and-energy">core PCE index</a>. The next release is scheduled for December 23, after the Fed meeting.</p>

      <h3>What does 3.8% mean in dollars?</h3>
      <p>As an illustration, if a mix of purchases cost $1,000 a month in October 2025 and rose exactly in line with the index, it would cost about $1,038 in October 2026, or $456 more over 12 months at that price level. At the 3.3% core rate, a $1,000 mix would cost about $1,033. Your own spending mix will differ.</p>
      <h2>What did the Beige Book find?</h2>
      <p>The <strong>Beige Book</strong> is a Federal Reserve summary of what businesses and community contacts report across the twelve Districts. The <a href="https://www.federalreserve.gov/monetarypolicy/beigebook202611-summary.htm">November 2026 Beige Book</a> describes conditions in words rather than model forecasts.</p>
      <div className="overflow-x-auto">
        <table>
          <thead><tr><th scope="col">Area</th><th scope="col">National summary</th></tr></thead>
          <tbody>
            <tr><th scope="row">Overall activity</th><td>Slight to moderate growth in 8 Districts, no change in 4</td></tr>
            <tr><th scope="row">Consumer spending</th><td>Little changed; households price sensitive and selective</td></tr>
            <tr><th scope="row">Auto sales</th><td>Softened, attributed to fuel prices and higher interest rates</td></tr>
            <tr><th scope="row">Homes</th><td>Residential activity weakened as affordability suppressed demand</td></tr>
            <tr><th scope="row">Jobs</th><td>Employment up slightly; many firms hiring mainly to replace leavers</td></tr>
            <tr><th scope="row">Wages</th><td>Wages and benefits rose moderately, up from modest</td></tr>
            <tr><th scope="row">Prices</th><td>Moderate increases; input costs generally outpaced selling prices</td></tr>
            <tr><th scope="row">Outlook</th><td>Most Districts expected slight to moderate growth</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Why do these two reports matter before December 9?</h2>
      <p>The Fed <a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm">held its target range at 3.75% to 4%</a> on October 28, with two members preferring an increase. Inflation above the goal and continuing cost pressure are the kind of evidence the Committee weighs against signs of softer spending and housing. Neither report decides the outcome, and more data arrives before the vote, including the November jobs report on December 4.</p>
      <p>For payment examples under a hold or an increase, read our <Link href="/blog/fed-december-2026-decision-heloc-cards-cds">December 9 Fed decision guide</Link>.</p>

      <h2>What should your household check this week?</h2>
      <ul>
        <li><strong>Budget:</strong> compare this month&apos;s fuel, insurance and health costs with last year&apos;s in the <Link href="/calculators/budget">budget calculator</Link>.</li>
        <li><strong>Car purchase:</strong> test the rate and term before visiting a dealer with the <Link href="/calculators/auto-loan">auto loan calculator</Link>.</li>
        <li><strong>Home purchase:</strong> rerun the payment you can carry in the <Link href="/calculators/affordability">affordability calculator</Link>.</li>
        <li><strong>Variable debt:</strong> note the current APR on cards and any HELOC, then compare it with the next statement.</li>
        <li><strong>Savings:</strong> check what your bank pays now against the inflation figures above.</li>
      </ul>

      <h2>What is coming next?</h2>
      <div className="overflow-x-auto">
        <table>
          <thead><tr><th scope="col">Date</th><th scope="col">Event</th></tr></thead>
          <tbody>
            <tr><th scope="row">December 4</th><td>November jobs report</td></tr>
            <tr><th scope="row">December 8-9</th><td>Fed policy meeting</td></tr>
            <tr><th scope="row">December 10</th><td>November consumer price index</td></tr>
            <tr><th scope="row">December 23</th><td>November PCE report</td></tr>
          </tbody>
        </table>
      </div>
      <p>Dates come from the <a href="https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm">Fed meeting calendar</a>, the <a href="https://www.bls.gov/schedule/2026/12_sched_list.htm">BLS December schedule</a> and BEA. Agencies can change release dates.</p>
    </ReviewedGuide>
  );
}
