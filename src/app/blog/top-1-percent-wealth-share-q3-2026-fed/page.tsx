import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/top-1-percent-wealth-share-q3-2026-fed';
const url = `https://usfinnexus.com${path}`;
const title = 'Top 1% Share of US Wealth Q3 2026: 29%, Not a Record';
const description = 'The top 1% held 29.0% of US household wealth in Q3 2026 and the bottom half 2.5%, new Fed data show. See the cutoffs and why the 32.5% record was revised.';
const image = '/images/top-1-percent-wealth-share-q3-2026-fed.webp';
const alt = 'Bar chart comparing each wealth group’s share of US households with its share of household wealth in the third quarter of 2026, from Federal Reserve data';
const dfaPage = 'https://www.federalreserve.gov/releases/z1/dataviz/dfa/index.html';
const dfaNews = 'https://www.federalreserve.gov/releases/z1/dataviz/dfa/announcements/';
const dfaTable = 'https://www.federalreserve.gov/releases/z1/dataviz/dfa/distribute/table/';
const fredTop1 = 'https://fred.stlouisfed.org/series/WFRBST01134';
const alfredTop1 = 'https://alfred.stlouisfed.org/series/downloaddata?seid=WFRBST01134';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: '2026-12-19', modifiedTime: '2026-12-19', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['What share of US wealth does the top 1% own in 2026?', 'The top 1% of households by wealth held 29.0% of US household net worth at the end of September 2026, about $53.9 trillion, according to the Federal Reserve’s Distributional Financial Accounts updated December 18, 2026. That is slightly below the 29.1% share for June 2026.'],
  ['What net worth puts a household in the top 10% or top 1%?', 'The most recent cutoffs in the Fed’s file are for the third quarter of 2025: about $2.8 million for the top 10%, $13.9 million for the top 1% and $52.1 million for the top 0.1%. A household needed about $264,000 to be in the top half. The Fed file has no cutoffs yet for 2026.'],
  ['How much wealth does the bottom 50% of Americans have?', 'The bottom half of households held 2.5% of US household wealth in the third quarter of 2026, about $4.7 trillion in total. Spread over roughly 67 million households, that averages about $69,000 each, with many families well below that and some close to the cutoff.'],
  ['Why did the top 1% share change from 32.5% to 29.1% for the same quarter?', 'The 32.5% figure for the second quarter of 2026 was an estimate extended from the Fed’s 2022 household survey. On December 18, 2026 the Fed added its 2025 survey and recalculated earlier quarters. The same quarter is now estimated at 29.1%. It is a revision of the estimate, not a three-point drop in wealth over the summer.'],
];

// Federal Reserve Board, Distributional Financial Accounts, 2026Q3 release (December 18, 2026).
// dfa-networth-levels.csv and dfa-networth-levels-detail.csv, millions of dollars and household counts.
type Group = { name: string; homes: number; q3: number; q2: number; yearAgo: number; count: number };
const groups: Group[] = [
  { name: 'Top 0.1%', homes: 0.1, q3: 23961593, q2: 24237854, yearAgo: 21395391, count: 136042 },
  { name: 'Next 0.9%', homes: 0.9, q3: 29977452, q2: 30309024, yearAgo: 27037499, count: 1208408 },
  { name: 'Next 9%', homes: 9, q3: 71782871, q2: 72435087, yearAgo: 65245338, count: 12098710 },
  { name: 'Next 40%', homes: 40, q3: 55607690, q2: 55771980, yearAgo: 53027669, count: 53781912 },
  { name: 'Bottom 50%', homes: 50, q3: 4666605, q2: 4575975, yearAgo: 4214785, count: 67261359 },
];
const total = groups.reduce((sum, g) => sum + g.q3, 0);
const share = (g: Group) => (100 * g.q3) / total;

// FRED/ALFRED series WFRBST01134, percent of aggregate: values published before and on December 18, 2026.
const revision: [string, number | null, number][] = [
  ['Q3 2022', 29.3, 29.0], ['Q4 2022', 29.7, 29.1], ['Q1 2023', 30.0, 29.0], ['Q2 2023', 30.0, 28.7],
  ['Q3 2023', 29.8, 28.3], ['Q4 2023', 30.2, 28.5], ['Q1 2024', 30.4, 28.4], ['Q2 2024', 30.4, 28.2],
  ['Q3 2024', 30.7, 28.3], ['Q4 2024', 30.9, 28.3], ['Q1 2025', 30.8, 28.0], ['Q2 2025', 31.1, 28.1],
  ['Q3 2025', 31.5, 28.3], ['Q4 2025', 31.8, 28.5], ['Q1 2026', 31.7, 28.4], ['Q2 2026', 32.5, 29.1],
  ['Q3 2026', null, 29.0],
];
const blue = '#2a78d6';
const orange = '#eb6834';
const signed = (v: number, digits: number) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(digits);

function ShareChart() {
  const left = 140;
  const scale = 8.4;
  const rowH = 68;
  const bar = (y: number, v: number, fill: string, label: string) => {
    const w = v * scale;
    const r = Math.min(4, w / 2);
    return <path d={`M${left} ${y}H${left + w - r}q${r} 0 ${r} ${r}v${20 - 2 * r}q0 ${r} ${-r} ${r}H${left}Z`} fill={fill}><title>{label}</title></path>;
  };
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Share of US households vs share of household wealth, Q3 2026 (%)</figcaption>
      <p className="mt-2 flex flex-wrap gap-4 text-sm">
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: orange }} />Share of households</span>
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: blue }} />Share of wealth</span>
      </p>
      <svg viewBox="0 0 640 390" role="img" aria-label={`Share of households and share of wealth by group. ${groups.map(g => `${g.name}: ${g.homes} percent of households, ${share(g).toFixed(1)} percent of wealth`).join('. ')}.`} className="mt-2 h-auto w-full">
        {[0, 10, 20, 30, 40, 50].map(v => (
          <g key={v}>
            <line x1={left + v * scale} x2={left + v * scale} y1="8" y2="350" stroke={v === 0 ? '#0f172a' : '#e2e8f0'} strokeWidth={v === 0 ? 2 : 1} />
            <text x={left + v * scale} y="378" textAnchor="middle" fontSize="20" fill="#475569">{v}%</text>
          </g>
        ))}
        {groups.map((g, i) => {
          const y = 16 + i * rowH;
          const s = share(g);
          return (
            <g key={g.name}>
              <text x={left - 10} y={y + 28} textAnchor="end" fontSize="22" fontWeight="600" fill="#0f172a">{g.name}</text>
              {bar(y, g.homes, orange, `${g.name}: ${g.homes}% of households`)}
              {bar(y + 22, s, blue, `${g.name}: ${s.toFixed(1)}% of household wealth`)}
              <text x={left + g.homes * scale + 8} y={y + 17} fontSize="20" fill="#0f172a">{g.homes}</text>
              <text x={left + s * scale + 8} y={y + 40} fontSize="20" fontWeight="700" fill="#0f172a">{s.toFixed(1)}</text>
            </g>
          );
        })}
      </svg>
      <p className="text-sm text-slate-600">Source: Federal Reserve Board, Distributional Financial Accounts, updated December 18, 2026. Groups are ranked by household net worth; wealth shares are calculated from the Fed&apos;s dollar levels.</p>
    </figure>
  );
}

function RevisionChart() {
  const x = (i: number) => 56 + i * 30;
  const y = (v: number) => 20 + (33 - v) * 46;
  const line = (points: [number, number][]) => points.map(([i, v], n) => `${n ? 'L' : 'M'}${x(i)} ${y(v).toFixed(1)}`).join('');
  const before = revision.flatMap(([, v], i): [number, number][] => (v === null ? [] : [[i, v]]));
  const after = revision.map(([, , v], i): [number, number] => [i, v]);
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Top 1% share of household wealth, before and after the revision (%)</figcaption>
      <p className="mt-2 flex flex-wrap gap-4 text-sm">
        <span><span aria-hidden="true" className="mr-1 inline-block h-1 w-5 align-middle" style={{ background: orange }} />Before December 18, 2026</span>
        <span><span aria-hidden="true" className="mr-1 inline-block h-1 w-5 align-middle" style={{ background: blue }} />Revised</span>
      </p>
      <svg viewBox="0 0 640 310" role="img" aria-label="Line chart. The earlier estimate of the top 1 percent share rose from 29.3 percent in Q3 2022 to 32.5 percent in Q2 2026. The revised estimate went from 29.0 percent in Q3 2022 to 28.0 percent in Q1 2025 and 29.0 percent in Q3 2026." className="mt-2 h-auto w-full">
        {[28, 29, 30, 31, 32, 33].map(v => (
          <g key={v}>
            <line x1="48" x2="548" y1={y(v)} y2={y(v)} stroke="#e2e8f0" />
            <text x="42" y={y(v) + 7} textAnchor="end" fontSize="20" fill="#475569">{v}</text>
          </g>
        ))}
        <path d={line(before)} fill="none" stroke={orange} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d={line(after)} fill="none" stroke={blue} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        {before.map(([i, v]) => <circle key={i} cx={x(i)} cy={y(v)} r="10" fill="transparent"><title>{`${revision[i][0]}, earlier estimate: ${v.toFixed(1)}%`}</title></circle>)}
        {after.map(([i, v]) => <circle key={i} cx={x(i)} cy={y(v)} r="10" fill="transparent"><title>{`${revision[i][0]}, revised: ${v.toFixed(1)}%`}</title></circle>)}
        <circle cx={x(15)} cy={y(32.5)} r="6" fill={orange} stroke="#fff" strokeWidth="2" />
        <circle cx={x(16)} cy={y(29)} r="6" fill={blue} stroke="#fff" strokeWidth="2" />
        <text x={x(15) + 14} y={y(32.5) + 7} fontSize="20" fontWeight="700" fill="#0f172a">32.5%</text>
        <text x={x(16) + 14} y={y(29) + 7} fontSize="20" fontWeight="700" fill="#0f172a">29.0%</text>
        <text x={x(0)} y="290" textAnchor="start" fontSize="20" fill="#475569">Q3 2022</text>
        <text x={x(8)} y="290" textAnchor="middle" fontSize="20" fill="#475569">Q3 2024</text>
        <text x={x(16)} y="290" textAnchor="middle" fontSize="20" fill="#475569">Q3 2026</text>
      </svg>
      <p className="text-sm text-slate-600">Source: Federal Reserve Board via FRED and ALFRED, series WFRBST01134. The vertical axis starts at 28%, not zero, to make the gap readable.</p>
    </figure>
  );
}

const narrowTable = 'text-sm [&_td]:!px-1 [&_th]:!px-1 [&_td]:![overflow-wrap:normal] [&_th]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![word-break:normal]';

export default function Page() {
  return (
    <ReviewedGuide
      title="Top 1% Share of US Wealth in Q3 2026: What New Fed Data Show"
      description={description}
      path={path}
      published="2026-12-19"
      modified="2026-12-19"
      image={image}
      alt={alt}
      answer={<>The <strong>top 1% of US households held 29.0% of household wealth</strong> at the end of September 2026, about $53.9 trillion, according to <strong>Federal Reserve</strong> data updated December 18, 2026. The <strong>bottom 50% held 2.5%</strong>, about $4.7 trillion. The &quot;record&quot; share of 32.5% reported for June no longer stands: after adding its 2025 household survey, the Fed now puts that same quarter at <strong>29.1%</strong>.</>}
      faqs={faqs}
    >
      <h2>Who owns US household wealth in Q3 2026?</h2>
      <p>The top 10% of households own about two thirds of it. The Fed splits households into five groups by <strong>net worth</strong>, meaning everything a household owns minus everything it owes. The chart sets each group&apos;s share of households beside its share of wealth.</p>
      <ShareChart />
      <div className="overflow-x-auto">
        <table className={narrowTable}>
          <thead><tr><th scope="col">Wealth group</th><th scope="col">Group size (%)</th><th scope="col">Wealth share (%)</th><th scope="col">Total ($T)</th></tr></thead>
          <tbody>{groups.map(g => <tr key={g.name}><th scope="row">{g.name}</th><td>{g.homes}</td><td>{share(g).toFixed(1)}</td><td>{(g.q3 / 1e6).toFixed(1)}</td></tr>)}</tbody>
        </table>
      </div>
      <p>&quot;Next 0.9%&quot; is the rest of the top 1% after the richest 0.1%. Add the first two rows and you get the top 1%: 29.0% of wealth. All five groups together held about $186.0 trillion. The Fed&apos;s better-known $196.3 trillion figure also counts nonprofit organizations, as our <Link href="/blog/household-net-worth-q3-2026-fed-z1">Q3 household net worth guide</Link> explains.</p>

      <h2>Is the top 1% share of wealth at a record high?</h2>
      <p>No, not in the revised data. The share was 29.0% in the third quarter of 2026. The highest reading since the series began in 1989 is now 30.7%, in the third quarter of 2016, according to the <a href={fredTop1}>St. Louis Fed&apos;s FRED series</a>. The share was 22.8% at the start, so it is still well above where it stood in 1989.</p>
      <p>Some articles from this fall say otherwise, because the earlier version of the data showed a record 32.5% for the second quarter of 2026. That was the Fed&apos;s published estimate at the time. It has since been replaced.</p>
      <RevisionChart />
      <h3>Why did the Fed revise the numbers?</h3>
      <p>The <strong>Distributional Financial Accounts (DFA)</strong> are quarterly Federal Reserve estimates that divide national household wealth among groups. They combine two sources: national totals, updated every quarter, and the <strong>Survey of Consumer Finances</strong>, a detailed household survey run every three years. Between surveys, the Fed has to project how wealth is spread.</p>
      <p>Until this month, every quarter after the third quarter of 2022 was a projection from the 2022 survey. The <a href={dfaNews}>Fed&apos;s December 18 notice</a> says the new release adds the 2025 survey. Quarters between the two surveys are now filled in from both ends, and only quarters after the third quarter of 2025 are projected. The old projection had the top 1% pulling steadily away. The new survey did not bear that out.</p>
      <details className="not-prose my-4 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
        <summary className="cursor-pointer font-semibold">See every quarter in the chart (top 1% share, %)</summary>
        <table className="mt-3 w-full text-left text-sm">
          <thead><tr><th scope="col" className="py-1">Quarter</th><th scope="col" className="py-1">Before</th><th scope="col" className="py-1">Revised</th></tr></thead>
          <tbody>{revision.map(([q, a, b]) => <tr key={q} className="border-t border-slate-200"><th scope="row" className="py-1 font-medium">{q}</th><td className="py-1">{a === null ? '–' : a.toFixed(1)}</td><td className="py-1">{b.toFixed(1)}</td></tr>)}</tbody>
        </table>
      </details>
      <p>The earlier values come from <a href={alfredTop1}>ALFRED</a>, the St. Louis Fed&apos;s archive of data as first published. The lesson is practical: when you see a wealth share quoted, check whether it was published before or after December 18, 2026.</p>

      <h2>What net worth puts you in the top 10% or top 1%?</h2>
      <p>You needed about <strong>$2.8 million</strong> to be in the top 10% and about <strong>$13.9 million</strong> to be in the top 1%. A <strong>wealth cutoff</strong> is the lowest net worth a household can have and still be counted in a group. The Fed&apos;s file gives cutoffs only for quarters that line up with a survey, so the latest are for the third quarter of 2025.</p>
      <div className="overflow-x-auto">
        <table className={narrowTable}>
          <thead><tr><th scope="col">To be in the</th><th scope="col">Net worth needed, Q3 2025</th></tr></thead>
          <tbody>
            <tr><th scope="row">Top 50%</th><td>$264,465</td></tr>
            <tr><th scope="row">Top 10%</th><td>$2,788,423</td></tr>
            <tr><th scope="row">Top 1%</th><td>$13,887,521</td></tr>
            <tr><th scope="row">Top 0.1%</th><td>$52,140,083</td></tr>
          </tbody>
        </table>
      </div>
      <p>The $264,465 midpoint is higher than the <strong>$215,900 median</strong> in the Fed&apos;s 2025 Survey of Consumer Finances because the two measure wealth differently. The DFA counts accrued traditional pension benefits and household goods, and it is scaled to match national totals. Our <Link href="/blog/fed-survey-consumer-finances-2025-late-payments">survey guide</Link> covers the median and how many families fell behind on loans.</p>
      <p>Averages show the distance between groups. Dividing each group&apos;s total by its household count for the third quarter of 2026 gives about $69,000 per household in the bottom half, $1.0 million in the next 40%, $5.9 million in the next 9% and $40 million in the top 1%. These are our calculations from Fed figures, and an average is not a typical family.</p>

      <h2>Which groups gained or lost wealth in the third quarter?</h2>
      <p>Four of the five groups lost ground between June and September, and the bottom half gained about $91 billion. Over a full year, every group gained.</p>
      <div className="overflow-x-auto">
        <table className={narrowTable}>
          <thead><tr><th scope="col">Wealth group</th><th scope="col">From Q2 ($B)</th><th scope="col">From Q2 (%)</th><th scope="col">In a year (%)</th></tr></thead>
          <tbody>{groups.map(g => <tr key={g.name}><th scope="row">{g.name}</th><td>{signed((g.q3 - g.q2) / 1000, 0)}</td><td>{signed(100 * (g.q3 / g.q2 - 1), 1)}</td><td>{signed(100 * (g.q3 / g.yearAgo - 1), 1)}</td></tr>)}</tbody>
        </table>
      </div>
      <p>The split follows what each group owns. Stock values fell in the quarter, and stocks and stock funds make up 59% of the assets of the top 0.1% but under 3% of the assets of the bottom half. For the bottom half, the value of real estate rose by about $124 billion while debts rose by $72 billion. Quarters after the 2025 survey are still projections, so small moves like these can be revised.</p>

      <h3>Who owns the stocks, and who owes the debt?</h3>
      <ul>
        <li><strong>Stocks:</strong> the top 10% held about 88% of stocks and mutual funds owned outside retirement plans; the bottom half held 0.4%.</li>
        <li><strong>Homes:</strong> ownership is more even. The middle group, the next 40%, held 48.1% of home values and the bottom half 11.7%.</li>
        <li><strong>Consumer debt:</strong> the bottom half owed 51.0% of consumer credit, which covers credit cards, car loans and student loans.</li>
        <li><strong>Generations:</strong> baby boomers held 51.9% of household wealth, Generation X 27.4% and millennials and younger adults 11.1%.</li>
      </ul>

      <h2>What does this mean for your own finances?</h2>
      <p>These figures describe the country, not your household, and your age matters a great deal when you compare. For example, consider a couple with a $350,000 home, a $240,000 mortgage, $95,000 in retirement accounts and $15,000 in car loans. Their net worth is $190,000. That is below the Fed&apos;s $264,465 midpoint, yet it may be perfectly on track for people in their thirties.</p>
      <p>A few checks are more useful than a national ranking:</p>
      <ul>
        <li><strong>Work out your net worth:</strong> list what you own, subtract what you owe, and repeat it on the same date each year.</li>
        <li><strong>Cut high-rate balances:</strong> compare payoff plans in the <Link href="/calculators/debt-payoff">debt payoff calculator</Link>.</li>
        <li><strong>See what your mortgage builds:</strong> the <Link href="/calculators/amortization">amortization calculator</Link> shows how much of each payment becomes equity.</li>
        <li><strong>Test retirement saving:</strong> try different contributions in the <Link href="/calculators/retirement">retirement calculator</Link>.</li>
        <li><strong>Look at long-run growth:</strong> the <Link href="/calculators/investment">investment calculator</Link> shows how time and return assumptions change a balance.</li>
        <li><strong>Find room to save:</strong> set a monthly amount with the <Link href="/calculators/budget">budget calculator</Link>.</li>
      </ul>

      <h2>Where do these figures come from?</h2>
      <p>All group figures come from the Federal Reserve Board&apos;s <a href={dfaPage}>Distributional Financial Accounts</a>, last updated December 18, 2026, and you can view them by group in the <a href={dfaTable}>Fed&apos;s interactive table</a>. Shares, averages and percentage changes are calculated from its published dollar levels. They are estimates, not a count of every household. The next quarterly update will cover the end of 2026; in the past two years the year-end figures came out in the second half of March. This article reports past data and is general information, not financial or investment advice.</p>
    </ReviewedGuide>
  );
}
