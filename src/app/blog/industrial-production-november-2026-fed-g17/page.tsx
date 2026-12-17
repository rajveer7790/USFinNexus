import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/industrial-production-november-2026-fed-g17';
const url = `https://usfinnexus.com${path}`;
const title = 'Industrial Production November 2026: Output Dips 0.1%';
const description = 'US industrial production slipped 0.1% in November 2026 and factory use fell to 76.7%, per the Fed G.17 report. See what fell, what rose and why it matters.';
const image = '/images/industrial-production-november-2026-fed-g17.webp';
const alt = 'Bar chart of the change in US industrial production by group in November 2026, from the Federal Reserve G.17 release';
const g17 = 'https://www.federalreserve.gov/releases/g17/current/default.htm';
const g17Table3 = 'https://www.federalreserve.gov/releases/g17/current/table3.htm';
const g17Dates = 'https://www.federalreserve.gov/releases/g17/release_dates.htm';
const fomcStatement = 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: '2026-12-17', modifiedTime: '2026-12-17', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['What was industrial production in November 2026?', 'The Federal Reserve’s G.17 release, published December 16, 2026, says US industrial production edged down 0.1% in November after a 0.4% drop in October. The index stood at 102.3 (2022 average = 100), which is 1.8% higher than in November 2025. The November number is preliminary and can be revised next month.'],
  ['What is capacity utilization and what was it in November 2026?', 'Capacity utilization is the share of the industrial sector’s estimated full output that is actually being produced. For total industry it was 76.7% in November 2026, down from 76.9% in October and 2.7 percentage points below its 1972–2025 average of 79.4%. Manufacturing ran at 77.1%.'],
  ['Why did utilities output fall in November 2026?', 'The Fed reports that utilities output fell 2.2% in November, with both electric and natural gas utilities declining, after a 4.0% drop in October. The release does not give a cause. Utility output often moves with heating and cooling demand, so it can swing sharply from month to month.'],
  ['When is the next industrial production report?', 'The Federal Reserve’s schedule lists the next G.17 release for January 15, 2027. It will cover December 2026 and may revise the November figures reported here.'],
];

// Federal Reserve Board, G.17 Industrial Production and Capacity Utilization, released December 16, 2026.
// Seasonally adjusted percent change from the summary table. November is preliminary; October is revised.
const groups: { name: string; oct: number; nov: number; year: number }[] = [
  { name: 'Total industry', oct: -0.4, nov: -0.1, year: 1.8 },
  { name: 'Manufacturing', oct: 0.4, nov: -0.2, year: 2.0 },
  { name: 'Mining', oct: -1.5, nov: 2.1, year: 2.5 },
  { name: 'Utilities', oct: -4.0, nov: -2.2, year: -0.2 },
  { name: 'Consumer goods', oct: -0.2, nov: -0.5, year: 0.8 },
  { name: 'Business equipment', oct: 0.3, nov: -1.1, year: 4.2 },
  { name: 'Construction supplies', oct: -0.7, nov: 0.6, year: 2.5 },
  { name: 'Materials', oct: -0.7, nov: 0.3, year: 1.9 },
];
// Capacity utilization, percent of capacity, same release.
const utilization: { name: string; avg: number; oct: number; nov: number }[] = [
  { name: 'Total industry', avg: 79.4, oct: 76.9, nov: 76.7 },
  { name: 'Manufacturing', avg: 78.2, oct: 77.3, nov: 77.1 },
  { name: 'Mining', avg: 85.1, oct: 83.6, nov: 85.2 },
  { name: 'Utilities', avg: 84.1, oct: 69.2, nov: 67.4 },
];
const fmt = (v: number) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(1);
const blue = '#2a78d6';
const orange = '#eb6834';

function GroupChart() {
  const left = 250;
  const scale = 66;
  const zero = left + 2.4 * scale + 10;
  const rowH = 44;
  const top = 10;
  const height = top + groups.length * rowH + 40;
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Change in industrial production from October to November 2026, by group (%)</figcaption>
      <p className="mt-2 flex flex-wrap gap-4 text-sm">
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: blue }} />Output rose</span>
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: orange }} />Output fell</span>
      </p>
      <svg viewBox={`0 0 640 ${height}`} role="img" aria-label={`Monthly change in seasonally adjusted industrial production, November 2026. ${groups.map(g => `${g.name}: ${fmt(g.nov)} percent`).join('. ')}.`} className="mt-2 h-auto w-full">
        {[-2, -1, 0, 1, 2].map(v => (
          <g key={v}>
            <line x1={zero + v * scale} x2={zero + v * scale} y1={top} y2={height - 32} stroke={v === 0 ? '#0f172a' : '#e2e8f0'} strokeWidth={v === 0 ? 2 : 1} />
            <text x={zero + v * scale} y={height - 8} textAnchor="middle" fontSize="20" fill="#475569">{v > 0 ? `+${v}` : v < 0 ? `−${-v}` : '0'}%</text>
          </g>
        ))}
        {groups.map((g, i) => {
          const v = g.nov;
          const y = top + i * rowH + 9;
          const w = Math.abs(v) * scale;
          const label = `${g.name}: ${fmt(v)}% in November (October ${fmt(g.oct)}%)`;
          const mark = v > 0
            ? <path d={`M${zero} ${y}H${zero + w - 4}q4 0 4 4v16q0 4-4 4H${zero}Z`} fill={blue}><title>{label}</title></path>
            : <path d={`M${zero} ${y}H${zero - w + 4}q-4 0-4 4v16q0 4 4 4H${zero}Z`} fill={orange}><title>{label}</title></path>;
          return (
            <g key={g.name}>
              <text x={left - 10} y={y + 19} textAnchor="end" fontSize="21" fontWeight="600" fill="#0f172a">{g.name}</text>
              {mark}
              <text x={v > 0 ? zero + w + 8 : zero + 8} y={y + 19} fontSize="20" fontWeight="700" fill="#0f172a">{fmt(v)}%</text>
            </g>
          );
        })}
      </svg>
      <p className="text-sm text-slate-600">Source: Federal Reserve Board, G.17 Industrial Production and Capacity Utilization, released December 16, 2026. Seasonally adjusted. November figures are preliminary and may be revised.</p>
    </figure>
  );
}

const narrowTable = 'text-sm [&_td]:!px-1 [&_th]:!px-1 [&_td]:![overflow-wrap:normal] [&_th]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![word-break:normal]';

export default function Page() {
  return (
    <ReviewedGuide
      title="Industrial Production November 2026: What the Fed G.17 Shows"
      description={description}
      path={path}
      published="2026-12-17"
      modified="2026-12-17"
      image={image}
      alt={alt}
      answer={<>US <strong>industrial production edged down 0.1% in November 2026</strong> after falling 0.4% in October, according to the Federal Reserve&apos;s G.17 report released December 16. Output was still <strong>1.8% higher than a year earlier</strong>. Factories cut output 0.2%, utilities fell 2.2% and mining rose 2.1%. <strong>Capacity utilization slipped to 76.7%</strong>, 2.7 percentage points below its long-run average, which means the industrial sector is running with more spare room than usual.</>}
      faqs={faqs}
    >
      <h2>What is the Fed&apos;s industrial production report?</h2>
      <p><strong>Industrial production</strong> is the Federal Reserve&apos;s monthly measure of real output from the US <strong>industrial sector</strong>. It is published in the <strong>G.17 Industrial Production and Capacity Utilization</strong> release from the Federal Reserve Board. The Fed defines that sector as manufacturing, mining (including oil and gas extraction) and electric and gas utilities. Output is shown as an <strong>index</strong> where the 2022 average equals 100, so a reading of 102.3 means production was 2.3% above its 2022 level.</p>
      <p><strong>Capacity utilization</strong> is the share of the sector&apos;s sustainable maximum output that is actually being used, and the same report estimates it each month. A low rate means factories, mines and power plants have idle room; a high rate means they are stretched. The full release, with all tables, is on the <a href={g17}>Federal Reserve G.17 page</a>. The figures below come from the December 16, 2026 release, which covers November.</p>

      <h2>How much did industrial production change in November 2026?</h2>
      <p>Total output <strong>fell 0.1%</strong> in November, a smaller drop than October&apos;s 0.4% decline. The index stood at <strong>102.3</strong>, compared with 102.4 in October and 102.8 in September. Over 12 months, output rose <strong>1.8%</strong>. Revisions this time were small: October&apos;s total was confirmed at a 0.4% decline, while manufacturing for October was revised up from 0.3% to 0.4%.</p>
      <p>Underneath the near-flat total, the three industry groups moved in different directions. <strong>Manufacturing</strong>, the largest of the three, slipped 0.2%. <strong>Mining</strong> jumped 2.1% after a 1.5% fall in October. <strong>Utilities</strong> dropped 2.2%, the second large decline in a row. The chart shows the November change for each industry and market group.</p>
      <GroupChart />
      <div className="overflow-x-auto">
        <table className={narrowTable}>
          <caption>Percent change in industrial production, seasonally adjusted</caption>
          <thead><tr><th scope="col">Group</th><th scope="col">Oct</th><th scope="col">Nov</th><th scope="col">Year</th></tr></thead>
          <tbody>{groups.map(g => <tr key={g.name}><th scope="row">{g.name}</th><td>{fmt(g.oct)}</td><td>{fmt(g.nov)}</td><td>{fmt(g.year)}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="text-sm">&quot;Year&quot; is the change from November 2025 to November 2026. Source: Federal Reserve G.17 summary table, December 16, 2026.</p>

      <h2>Which industries made less in November?</h2>
      <p><strong>Durable goods</strong> are long-lasting items such as cars, computers and furniture, and their manufacturing output fell 0.6%. The Fed lists drops of more than 1% in wood products; computer and electronic products; electrical equipment, appliances and components; motor vehicles and parts; and furniture. <strong>Nondurable</strong> manufacturing, which covers goods such as food, chemicals and paper, rose 0.2%, with gains in most of its groups.</p>
      <p>By market group, most categories declined. Production of <strong>consumer goods fell 0.5%</strong>, with both durable and nondurable items lower. <strong>Business equipment fell 1.1%</strong>, as transit equipment and information processing equipment each dropped 2.1%. Construction supplies (up 0.6%) and materials (up 0.3%) were the main exceptions. Business equipment is still 4.2% above a year earlier, the largest annual gain of the groups in the table.</p>

      <h3>Did US car production fall?</h3>
      <p>Slightly. <a href={g17Table3}>Table 3 of the release</a> shows motor vehicle assemblies at an annual rate of <strong>10.71 million units</strong> in November, down from 10.88 million in October. Cars and light trucks, the vehicles most households buy, were assembled at a 10.42 million rate, down from 10.56 million. Both totals are above the 2025 averages of 10.23 million and 9.97 million. Assembly rates measure production, not dealer inventory or prices, so they are only one input for a car shopper.</p>

      <h2>What does capacity utilization of 76.7% mean?</h2>
      <p>Total capacity utilization fell to <strong>76.7%</strong> from 76.9% in October. That is <strong>2.7 percentage points below</strong> the 1972–2025 average of 79.4%. In plain terms, the industrial sector produced about three quarters of what it could sustainably make, leaving more slack than it usually has.</p>
      <div className="overflow-x-auto">
        <table className={narrowTable}>
          <caption>Capacity utilization, percent of capacity</caption>
          <thead><tr><th scope="col">Sector</th><th scope="col">Avg</th><th scope="col">Oct</th><th scope="col">Nov</th></tr></thead>
          <tbody>{utilization.map(u => <tr key={u.name}><th scope="row">{u.name}</th><td>{u.avg.toFixed(1)}</td><td>{u.oct.toFixed(1)}</td><td>{u.nov.toFixed(1)}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="text-sm">&quot;Avg&quot; is the 1972–2025 average published in the release.</p>
      <p>Manufacturing ran at 77.1%, 1.1 points below its long-run average. Mining rose to 85.2%, just 0.1 point above its average. Utilities fell to 67.4%, far below their long-run 84.1%. Economists watch utilization because a sector running near its limits can find it harder to meet extra demand without raising prices, while a sector with spare room usually faces less of that strain. The report itself does not forecast prices.</p>

      <h2>Why does the Federal Reserve track factory output?</h2>
      <p>The Fed sets interest rates to keep inflation near 2% while supporting maximum employment, so it needs timely reads on how fast the economy is growing. Industrial output is one of the few monthly measures of real production. In its <a href={fomcStatement}>December 9, 2026 statement</a>, the Federal Open Market Committee raised its target range to 4% to 4.25%. It also described capital investment as &quot;robust&quot;. The November drop in business equipment output is one month of data and does not by itself change that picture. For what the rate hike means for your borrowing, see our <Link href="/blog/fed-december-2026-decision-heloc-cards-cds">December 2026 Fed decision guide</Link>; for prices, see the <Link href="/blog/november-2026-cpi-household-budget">November 2026 CPI guide</Link>; for spending, see <Link href="/blog/retail-sales-november-2026-fed-spending">November retail sales</Link>. This article reports published data and does not predict rates or markets.</p>

      <h2>What should your household check after this report?</h2>
      <p>A factory report rarely changes a family budget directly. It is more useful as context for decisions you were already weighing, such as a car purchase, a variable-rate loan or where to keep savings. Work from your own numbers:</p>
      <ul>
        <li><strong>Car purchase:</strong> compare loan terms and total interest in the <Link href="/calculators/auto-loan">auto loan calculator</Link> before visiting a dealer.</li>
        <li><strong>Variable-rate debt:</strong> check how the December rate hike affects your line of credit in the <Link href="/calculators/heloc">HELOC calculator</Link>.</li>
        <li><strong>Card balances:</strong> set a payoff date with the <Link href="/calculators/credit-card">credit card payoff calculator</Link>.</li>
        <li><strong>Savings:</strong> compare fixed-term options in the <Link href="/calculators/cd-ladder">CD ladder calculator</Link>.</li>
        <li><strong>Monthly plan:</strong> rebuild January around actual bills in the <Link href="/calculators/budget">budget calculator</Link>.</li>
        <li><strong>Utility bills:</strong> if your heating costs vary by season, ask your utility about a budget billing plan that spreads payments evenly.</li>
      </ul>

      <h3>Example: comparing two auto loan terms</h3>
      <p>For example, consider a $30,000 car loan at a hypothetical 7% annual rate with no fees. A 48-month term works out to about $718 a month and roughly $4,483 in total interest. A 72-month term lowers the payment to about $511 but raises total interest to roughly $6,826, about $2,343 more. These figures assume a fixed rate and equal monthly payments; your lender&apos;s rate, fees and taxes will differ, so run your own quote through the calculator.</p>

      <h2>Where can you read the full release?</h2>
      <p>All production and utilization figures here come from the Federal Reserve Board&apos;s <a href={g17}>G.17 Industrial Production and Capacity Utilization release</a> dated December 16, 2026, including the summary table and <a href={g17Table3}>Table 3, Motor Vehicle Assemblies</a>. The Fed published its annual revision on November 24, 2026, which moved the index base year to 2022, so index levels quoted before that revision are not directly comparable. The <a href={g17Dates}>release schedule</a> lists the December report for January 15, 2027. The policy quote is from the FOMC statement of December 9, 2026. This article is general information, not financial or investment advice.</p>
    </ReviewedGuide>
  );
}
