import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/fed-dot-plot-december-2026-rate-projections';
const url = `https://usfinnexus.com${path}`;
const title = 'Fed Dot Plot December 2026: 2027 Rate Median Rises to 4.6%';
const description = 'The Fed’s December 2026 dot plot lifts the 2027 median rate to 4.6% from 4.1%. See all 18 dots, the new projections and what they mean for HELOCs and savings.';
const image = '/images/fed-dot-plot-december-2026-rate-projections.webp';
const alt = 'Bar chart comparing September and December 2026 median federal funds rate projections, with the end-2027 median rising from 4.1 to 4.6 percent';
const sepPage = 'https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20261209.htm';
const sepPdf = 'https://www.federalreserve.gov/monetarypolicy/files/fomcprojtabl20261209.pdf';
const statement = 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: '2026-12-10', modifiedTime: '2026-12-10', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['What does the Fed dot plot show for 2027?', 'In the December 9, 2026 Summary of Economic Projections, the median Fed official expects the federal funds rate to end 2027 at 4.6%, the midpoint of a 4.50% to 4.75% range. That is half a point above the current 4.00% to 4.25% range. Nine officials placed their dot at 4.625%, eight at 4.875% and one at 3.625%.'],
  ['Is the dot plot a promise of future rate hikes?', 'No. Each dot is one official’s view of appropriate policy at the time of the meeting. The Fed’s own 70% confidence band for the end-2027 rate runs from 3.3% to 5.9%, which shows how much the path can change as inflation and jobs data arrive.'],
  ['How would two more Fed hikes affect a HELOC?', 'Most HELOCs follow the prime rate, which banks usually set 3 points above the top of the Fed’s range. If the Fed raised rates by another 0.50 point and your lender passed it through in full, a $50,000 HELOC balance would cost about $20.83 more in interest each month. Your agreement sets the index, margin, reset timing and any caps.'],
  ['When is the next Fed dot plot?', 'The Fed publishes a Summary of Economic Projections four times a year. Its tentative 2027 calendar ties projections to the March 16-17, June 8-9, September 14-15 and November 16-17 meetings, so the next dot plot is due March 17, 2027, unless the Committee decides otherwise.'],
];

// Federal Reserve, Summary of Economic Projections, December 9, 2026, Table 1.
// Median projected federal funds rate (midpoint of target range), percent, end of year.
const periods = ['2026', '2027', '2028', '2029', 'Longer run'];
const sep = [4.1, 4.1, 3.9, 3.6, 3.2];
const dec = [4.1, 4.6, 4.1, 3.6, 3.4];
// Figure 2 dot counts for end of 2027 (18 participants).
const dots2027: [string, number][] = [['4.875%', 8], ['4.625%', 9], ['3.625%', 1]];
const blue = '#2a78d6';
const orange = '#eb6834';

function MedianChart() {
  const left = 150;
  const scale = 84;
  const rowH = 70;
  const bar = (y: number, v: number, fill: string, label: string) => {
    const w = v * scale;
    return <path d={`M${left} ${y}H${left + w - 4}q4 0 4 4v12q0 4-4 4H${left}Z`} fill={fill}><title>{label}</title></path>;
  };
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Median projected federal funds rate, September vs December 2026</figcaption>
      <p className="mt-2 flex flex-wrap gap-4 text-sm">
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: orange }} />September 2026</span>
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: blue }} />December 2026</span>
      </p>
      <svg viewBox="0 0 640 400" role="img" aria-label="Median projected federal funds rate at year end. 2026: 4.1 percent in both September and December. 2027: 4.1 in September, 4.6 in December. 2028: 3.9 to 4.1. 2029: 3.6 in both. Longer run: 3.2 to 3.4." className="mt-2 h-auto w-full">
        {[0, 1, 2, 3, 4, 5].map(v => (
          <g key={v}>
            <line x1={left + v * scale} x2={left + v * scale} y1="10" y2="362" stroke={v === 0 ? '#0f172a' : '#e2e8f0'} strokeWidth={v === 0 ? 2 : 1} />
            <text x={left + v * scale} y="390" textAnchor="middle" fontSize="22" fill="#475569">{v}%</text>
          </g>
        ))}
        {periods.map((name, i) => {
          const y = 18 + i * rowH;
          return (
            <g key={name}>
              <text x={left - 10} y={y + 30} textAnchor="end" fontSize="24" fontWeight="600" fill="#0f172a">{name}</text>
              {bar(y, sep[i], orange, `${name}, September 2026 median: ${sep[i].toFixed(1)}%`)}
              {bar(y + 22, dec[i], blue, `${name}, December 2026 median: ${dec[i].toFixed(1)}%`)}
              <text x={left + sep[i] * scale + 8} y={y + 16} fontSize="22" fill="#0f172a">{sep[i].toFixed(1)}</text>
              <text x={left + dec[i] * scale + 8} y={y + 38} fontSize="22" fontWeight="700" fill="#0f172a">{dec[i].toFixed(1)}</text>
            </g>
          );
        })}
      </svg>
      <p className="text-sm text-slate-600">Source: Federal Reserve, Summary of Economic Projections, December 9, 2026 (Table 1). Medians of 18 participants; year-end midpoint of the target range.</p>
    </figure>
  );
}

const narrowTable = 'text-sm [&_td]:!px-1 [&_th]:!px-1 [&_td]:![overflow-wrap:normal] [&_th]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![word-break:normal]';

export default function Page() {
  return (
    <ReviewedGuide
      title="Fed Dot Plot, December 2026: What the New Rate Projections Mean for You"
      description={description}
      path={path}
      published="2026-12-10"
      modified="2026-12-10"
      image={image}
      alt={alt}
      answer={<>The Fed&apos;s <strong>December 2026 dot plot</strong>, released December 9 with a quarter-point hike to 4.00%–4.25%, puts the <strong>median end-2027 federal funds rate at 4.6%</strong>, up from 4.1% in September. That implies about <strong>two more quarter-point increases</strong> in 2027 for the median official. Seventeen of 18 officials see a higher rate at the end of 2027 than today, and the median then falls to 4.1% in 2028 and 3.6% in 2029. These are projections, not commitments.</>}
      faqs={faqs}
    >
      <h2>What is the Fed dot plot?</h2>
      <p>The <strong>dot plot</strong> is a chart inside the Fed&apos;s <strong>Summary of Economic Projections (SEP)</strong>. Four times a year, each Federal Open Market Committee participant, Board governors and Reserve Bank presidents, writes down the federal funds rate they think will be appropriate at the end of each year and over the longer run. Each anonymous answer becomes one dot. The December projections came from 18 participants, and one of them did not submit 2028 and 2029 figures, according to the <a href={sepPage}>Fed&apos;s December 9 projection tables</a>.</p>
      <p>The <strong>median</strong> is the middle dot when all are ranked from lowest to highest. News reports usually quote the median, but the spread of dots tells you how much officials disagree. The <strong>federal funds rate</strong> itself is the overnight rate banks charge each other, and it feeds into the prime rate, savings yields and many variable-rate loans.</p>

      <h2>How did the rate projections change from September?</h2>
      <p>The December 9 <a href={statement}>FOMC statement</a> raised the target range by 1/4 point to 4 to 4-1/4 percent in a 12-0 vote and said inflation &quot;remains elevated.&quot; The projections show where officials think policy goes next. The biggest change is 2027: the median moved from 4.1% to 4.6%. The 2028 median rose to 4.1% from 3.9%, and the longer-run rate, a rough guide to where officials see a neutral rate, rose to 3.4% from 3.2%.</p>
      <MedianChart />
      <div className="overflow-x-auto">
        <table className={narrowTable}>
          <thead><tr><th scope="col">Year end</th><th scope="col">Sept</th><th scope="col">Dec</th><th scope="col">Change</th></tr></thead>
          <tbody>{periods.map((p, i) => <tr key={p}><th scope="row">{p}</th><td>{sep[i].toFixed(1)}%</td><td>{dec[i].toFixed(1)}%</td><td>{(dec[i] - sep[i] > 0 ? '+' : '') + (dec[i] - sep[i]).toFixed(1)}</td></tr>)}</tbody>
        </table>
      </div>
      <p>The table holds the same medians as the chart; the change column is in percentage points. The median for 2026 matches the new range because every one of the 18 dots sits at 4.125%, the midpoint of 4.00%–4.25%.</p>

      <h2>Where are the 18 dots for 2027?</h2>
      <p>The spread for 2027 is narrow at the top and has one clear outlier. According to Figure 2 of the <a href={sepPdf}>projections PDF</a>, the dots fall at three levels:</p>
      <div className="overflow-x-auto">
        <table className={narrowTable}>
          <thead><tr><th scope="col">End-2027 rate</th><th scope="col">Officials</th><th scope="col">Vs today</th></tr></thead>
          <tbody>{dots2027.map(([lvl, n]) => {
            const diff = (parseFloat(lvl) - 4.125) / 0.25;
            return <tr key={lvl}><th scope="row">{lvl}</th><td>{n}</td><td>{diff > 0 ? `${diff} hikes` : `${-diff} cuts`}</td></tr>;
          })}</tbody>
        </table>
      </div>
      <p>&quot;Vs today&quot; counts quarter-point moves from the current 4.125% midpoint. So 9 officials see two more hikes, 8 see three, and 1 sees two cuts. Nobody placed a dot at the current level or one hike higher.</p>

      <h2>What do officials expect for inflation, jobs and growth?</h2>
      <div className="overflow-x-auto">
        <table className={narrowTable}>
          <thead><tr><th scope="col">Median</th><th scope="col">2026</th><th scope="col">2027</th><th scope="col">2028</th></tr></thead>
          <tbody>
            <tr><th scope="row">PCE inflation</th><td>3.7%</td><td>2.4%</td><td>2.2%</td></tr>
            <tr><th scope="row">Core PCE</th><td>3.3%</td><td>2.7%</td><td>2.3%</td></tr>
            <tr><th scope="row">Unemployment</th><td>4.1%</td><td>4.2%</td><td>4.2%</td></tr>
            <tr><th scope="row">Real GDP growth</th><td>2.9%</td><td>2.5%</td><td>2.2%</td></tr>
          </tbody>
        </table>
      </div>
      <p>Compared with September, growth for 2026 was revised up sharply, to 2.9% from 2.3%, and 2027 core PCE inflation rose to 2.7% from 2.5%. Officials still see inflation above the 2% goal through 2028. On risks, 17 of 18 said risks to headline PCE inflation are weighted to the upside, and 16 said uncertainty about inflation is higher than usual. For the latest actual inflation reading, see our <Link href="/blog/october-2026-pce-inflation-household-budget">October PCE inflation guide</Link>.</p>

      <h2>How uncertain is the 2027 rate path?</h2>
      <p>Very. The SEP includes a <strong>70% confidence interval</strong> built from past forecast errors. For the end-2027 federal funds rate, it runs from <strong>3.3% to 5.9%</strong> around the 4.6% median. In plain terms, history suggests a wide range of outcomes is possible even if officials are sincere about their view today. Market prices and private forecasts are separate from these projections, and none of them is a guarantee.</p>

      <h2>What would two more hikes mean for your money?</h2>
      <p>The numbers below are examples, not forecasts. They assume the Fed raises rates by another 0.50 point, as the median dot suggests, and that your lender passes the change through in full. For example, banks usually set the <strong>prime rate</strong> 3 points above the top of the Fed&apos;s range, which today points to about 7.25%; two more hikes would point to about 7.75%.</p>
      <div className="overflow-x-auto">
        <table className={narrowTable}>
          <thead><tr><th scope="col">Balance</th><th scope="col">+0.25</th><th scope="col">+0.50</th><th scope="col">+0.75</th></tr></thead>
          <tbody>
            <tr><th scope="row">$6,000 card, a month</th><td>$1.25</td><td>$2.50</td><td>$3.75</td></tr>
            <tr><th scope="row">$50,000 HELOC, a month</th><td>$10.42</td><td>$20.83</td><td>$31.25</td></tr>
            <tr><th scope="row">$20,000 savings, a year</th><td>$50</td><td>$100</td><td>$150</td></tr>
          </tbody>
        </table>
      </div>
      <p>Column headings are percentage-point rate increases. Card and HELOC rows show extra interest cost; the savings row shows extra interest earned. Figures are simple monthly or yearly interest on a steady balance, before compounding. Savings yields often lag Fed moves and may not rise at all. An existing <strong>fixed-rate mortgage</strong> does not change with the Fed; new mortgage quotes follow longer-term bond yields, which our <Link href="/blog/fed-vs-mortgage-rates-10-year-treasury-2026">Fed vs mortgage rates guide</Link> explains. For the decision itself and the reset rules on HELOCs and cards, read our <Link href="/blog/fed-december-2026-decision-heloc-cards-cds">December 2026 Fed decision guide</Link>.</p>

      <h2>What should your household check now?</h2>
      <ul>
        <li><strong>HELOC:</strong> find your index, margin and rate cap, then test a 0.50-point rise in the <Link href="/calculators/heloc">HELOC calculator</Link>.</li>
        <li><strong>Credit cards:</strong> see how a higher APR changes your payoff date in the <Link href="/calculators/credit-card">credit card payoff calculator</Link>.</li>
        <li><strong>Several debts:</strong> rank balances by APR with the <Link href="/calculators/debt-payoff">debt payoff calculator</Link>.</li>
        <li><strong>Adjustable-rate mortgage:</strong> check your next reset date and index with the <Link href="/calculators/arm">ARM calculator</Link>.</li>
        <li><strong>Savings:</strong> compare your current savings or CD yield with what you could earn in the <Link href="/calculators/investment">investment calculator</Link>.</li>
        <li><strong>Budget:</strong> plan for a higher variable-rate payment in the <Link href="/calculators/budget">budget calculator</Link>.</li>
      </ul>

      <h2>Where can you read the full projections?</h2>
      <p>All figures in this article come from the Federal Reserve&apos;s <a href={sepPage}>December 9, 2026 projection materials</a> (also available as a <a href={sepPdf}>PDF</a>) and the <a href={statement}>December 9 FOMC statement</a>. The minutes of the December 8–9 meeting, due about three weeks after the meeting, should add detail on how officials discussed the outlook. This article is general information, not financial or investment advice.</p>
    </ReviewedGuide>
  );
}
