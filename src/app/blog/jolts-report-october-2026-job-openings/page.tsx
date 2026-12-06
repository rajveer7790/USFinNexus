import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/jolts-report-october-2026-job-openings';
const url = `https://usfinnexus.com${path}`;
const title = 'JOLTS October 2026: 7.7 Million Job Openings Explained';
const description = 'October 2026 JOLTS report: 7.7 million job openings, 3.3 million quits and fewer layoffs than a year ago. See charts and what to check before Dec. 9.';
const image = '/images/jolts-report-october-2026-job-openings.webp';
const alt = 'Bar chart comparing U.S. job openings, hires, quits and layoffs in October 2025 and October 2026';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: '2026-12-01', modifiedTime: "2026-12-06", images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['How many job openings were there in October 2026?', 'The Bureau of Labor Statistics estimated 7.7 million job openings on the last business day of October 2026, a rate of 4.6%. BLS called that little changed from September. The level was 569,000 higher than in October 2025.'],
  ['What was the quits rate in October 2026?', 'The quits rate was 2.1% and about 3.3 million people quit. The rate was 2.2% in September 2026 and 1.9% in October 2025.'],
  ['Does the October JOLTS report decide the December Fed rate?', 'No. One report does not set the rate. The Federal Open Market Committee meets December 8 and 9, 2026, and weighs employment, inflation and financial data together.'],
  ['When is the next JOLTS report?', 'The report covering November 2026 is scheduled for Tuesday, January 5, 2027, at 10:00 a.m. Eastern Time.'],
];

type Row = { name: string; first: number; second: number };

// BLS JOLTS Table A, seasonally adjusted, millions. October 2026 is preliminary.
const yearly: Row[] = [
  { name: 'Job openings', first: 7.17, second: 7.74 },
  { name: 'Hires', first: 5.18, second: 5.37 },
  { name: 'Quits', first: 2.98, second: 3.3 },
  { name: 'Layoffs and discharges', first: 1.89, second: 1.57 },
];

// BLS series JTS...JOL, HIL, QUL and LDL, seasonally adjusted, millions: month, openings, hires, quits, layoffs.
const monthly: [string, number, number, number, number][] = [
  ['Oct 25', 7.17, 5.18, 2.98, 1.89],
  ['Nov 25', 6.85, 5.02, 3.12, 1.66],
  ['Dec 25', 6.55, 5.27, 3.23, 1.67],
  ['Jan 26', 7.24, 5.35, 3.13, 1.66],
  ['Feb 26', 6.92, 4.9, 3.05, 1.71],
  ['Mar 26', 6.89, 5.54, 3.16, 1.88],
  ['Apr 26', 7.59, 5.22, 3.04, 1.67],
  ['May 26', 7.54, 5.25, 3.15, 1.76],
  ['Jun 26', 7.18, 5.33, 3.21, 1.79],
  ['Jul 26', 7.34, 5.15, 3.09, 1.7],
  ['Aug 26', 7.19, 5.27, 3.04, 1.77],
  ['Sep 26', 7.53, 5.47, 3.43, 1.66],
  ['Oct 26', 7.74, 5.37, 3.3, 1.57],
];

// BLS Table A, job openings by industry, thousands: October 2025 and October 2026.
const industries: [string, number, number][] = [
  ['Financial activities', 307, 527],
  ['Private education and health', 1476, 1694],
  ['Professional and business', 1268, 1441],
  ['Manufacturing', 426, 543],
  ['Government', 786, 864],
  ['Construction', 196, 259],
  ['Trade, transport and utilities', 1257, 1292],
  ['Other services', 239, 264],
  ['Mining and logging', 19, 29],
  ['Information', 117, 81],
  ['Leisure and hospitality', 1081, 746],
];

const two = (v: number) => v.toFixed(2);
const change = (v: number) => `${v > 0 ? '+' : '−'}${Math.abs(v)}`;
const tableClass = 'text-sm [&_td]:!px-1 [&_th]:!px-1 [&_td]:![overflow-wrap:normal] [&_th]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![word-break:normal]';

function barPath(y: number, w: number, h: number) {
  const r = Math.min(4, w);
  return `M0 ${y}H${w - r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}H0Z`;
}

function YearChart() {
  const max = 7.74;
  const step = 66;
  const bar = (y: number, v: number, fill: string, label: string) => {
    const w = (v / max) * 318;
    return (
      <g>
        <path d={barPath(y, w, 16)} fill={fill}><title>{label}</title></path>
        <text x={w + 6} y={y + 13} fontSize="14" fill="#0f172a">{two(v)}M</text>
      </g>
    );
  };
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">U.S. job openings and turnover, millions</figcaption>
      <p className="mt-2 flex flex-wrap gap-4 text-sm">
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: '#2a78d6' }} />October 2025</span>
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: '#eb6834' }} />October 2026 (preliminary)</span>
      </p>
      <svg viewBox={`0 0 390 ${yearly.length * step}`} role="img" aria-label="October 2025 and October 2026, in millions: job openings 7.17 and 7.74; hires 5.18 and 5.37; quits 2.98 and 3.30; layoffs and discharges 1.89 and 1.57." className="mt-3 h-auto w-full max-w-md">
        {yearly.map((row, i) => (
          <g key={row.name}>
            <text x="0" y={i * step + 15} fontSize="14" fontWeight="700" fill="#0f172a">{row.name}</text>
            {bar(i * step + 23, row.first, '#2a78d6', `${row.name}, October 2025: ${two(row.first)} million`)}
            {bar(i * step + 41, row.second, '#eb6834', `${row.name}, October 2026: ${two(row.second)} million`)}
          </g>
        ))}
        <line x1="0.5" x2="0.5" y1="20" y2={yearly.length * step - 6} stroke="#475569" />
      </svg>
      <p className="mt-2 text-sm text-slate-600">Source: U.S. Bureau of Labor Statistics, December 1, 2026. Seasonally adjusted. Bars start at zero.</p>
    </figure>
  );
}

function TrendChart() {
  const max = 7.74;
  const step = 24;
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Job openings by month, October 2025 to October 2026, millions</figcaption>
      <svg viewBox={`0 0 390 ${monthly.length * step}`} role="img" aria-label={`Monthly job openings in millions: ${monthly.map(m => `${m[0]} ${two(m[1])}`).join(', ')}.`} className="mt-3 h-auto w-full max-w-md">
        {monthly.map(([month, openings], i) => {
          const w = (openings / max) * 278;
          return (
            <g key={month}>
              <text x="0" y={i * step + 16} fontSize="13" fill="#0f172a">{month}</text>
              <g transform="translate(56 0)">
                <path d={barPath(i * step + 4, w, 16)} fill="#2a78d6"><title>{`${month}: ${two(openings)} million job openings`}</title></path>
                <text x={w + 6} y={i * step + 17} fontSize="13" fill="#0f172a">{two(openings)}</text>
              </g>
            </g>
          );
        })}
        <line x1="56.5" x2="56.5" y1="0" y2={monthly.length * step} stroke="#475569" />
      </svg>
      <p className="mt-2 text-sm text-slate-600">Source: U.S. Bureau of Labor Statistics. Month labels show month and two-digit year. October 2026 is preliminary. Bars start at zero.</p>
    </figure>
  );
}

export default function Page() {
  return (
    <ReviewedGuide
      title="October 2026 JOLTS Report: 7.7 Million Job Openings Before the Dec. 9 Fed Decision"
      description={description}
      path={path}
      published="2026-12-01"
      modified="2026-12-06"
      image={image}
      alt={alt}
      answer={<>U.S. employers had <strong>7.7 million job openings</strong> at the end of October 2026, the Bureau of Labor Statistics reported on December 1. That was little changed from September but <strong>569,000 more</strong> than a year earlier. <strong>3.3 million people quit</strong> and <strong>1.6 million were laid off</strong> or discharged. The Fed&apos;s next rate decision is due December 9.</>}
      faqs={faqs}
    >
      <p><strong>JOLTS</strong> is the Job Openings and Labor Turnover Survey, a monthly BLS count of open jobs, hiring and departures. The Federal Reserve watches jobs data because maximum employment is one half of its two-part mandate. Stable prices are the other half. The figures here come from the <a href="https://www.bls.gov/news.release/jolts.nr0.htm">October 2026 JOLTS release</a> and its <a href="https://www.bls.gov/news.release/jolts.a.htm">industry summary table</a>.</p>

      <h2>What changed in the October 2026 JOLTS report?</h2>
      <p>Compared with October 2025, openings and quits were higher and <strong>layoffs were 324,000 lower</strong>. Hires were about 185,000 higher by our calculation. From September to October, BLS described openings, hires, quits and layoffs as little changed.</p>
      <YearChart />
      <p>A <strong>job opening</strong> is a position open on the last business day of the month that could start within 30 days and that the employer is actively trying to fill from outside. <strong>Hires</strong> are all additions to payrolls during the month. A <strong>quit</strong> is a voluntary departure other than retirement or transfer. <strong>Layoffs and discharges</strong> are departures started by the employer, including firings.</p>

      <p><strong>Compare the time windows first:</strong> The <a href="https://www.bls.gov/jlt/jltfaq.htm">BLS JOLTS methodology</a> measures openings on the last business day of the month, but hires and separations across the whole month. Subtracting monthly hires from that one-day openings count does not measure the share of vacancies filled. Compare each series with its own prior readings and check the release vintage before comparing reported estimates.</p>
        <h2>Is the job market getting stronger or weaker?</h2>
      <p>Demand for workers looks firmer than a year ago, while hiring has not picked up much. By our check of BLS data, the October openings level was <strong>the highest since May 2024</strong>, and the layoffs level was <strong>the lowest since June 2024</strong>. The <strong>hires rate</strong>, meaning hires as a share of employment, was 3.4%, unchanged from September and close to the 3.3% of a year earlier.</p>
      <TrendChart />
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Month</th><th scope="col">Open</th><th scope="col">Hires</th><th scope="col">Quits</th><th scope="col">Layoffs</th></tr></thead>
          <tbody>{monthly.map(([m, o, h, q, l]) => <tr key={m}><th scope="row">{m}</th><td>{two(o)}</td><td>{two(h)}</td><td>{two(q)}</td><td>{two(l)}</td></tr>)}</tbody>
        </table>
      </div>
      <p>All figures are millions, seasonally adjusted, from the <a href="https://www.bls.gov/jlt/">BLS JOLTS data series</a>. &quot;Open&quot; means job openings. Earlier months can change when BLS revises the data.</p>

      <h3>How many openings are there for each unemployed person?</h3>
      <p>About <strong>1.1</strong>. We divided 7.74 million openings by the 7.07 million unemployed people counted in the <a href="https://www.bls.gov/news.release/empsit.nr0.htm">October jobs report</a>, which put the unemployment rate at 4.1%. The same calculation for September gives about 1.06. The two surveys cover different dates and methods, so treat the ratio as a rough gauge.</p>

      <h2>Which industries have more job openings?</h2>
      <p>The largest gains over the year were in <strong>financial activities</strong> and <strong>private education and health services</strong>. Leisure and hospitality had the steepest drop. For September to October alone, BLS pointed to an increase of 162,000 in finance and insurance.</p>
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Industry</th><th scope="col">Oct 25</th><th scope="col">Oct 26</th><th scope="col">Change</th></tr></thead>
          <tbody>{industries.map(([name, before, after]) => <tr key={name}><th scope="row">{name}</th><td>{before.toLocaleString('en-US')}</td><td>{after.toLocaleString('en-US')}</td><td>{change(after - before)}</td></tr>)}</tbody>
        </table>
      </div>
      <p>Openings are in thousands. Changes are our subtraction of the two published levels and may not add to the total because of rounding. Industry estimates rest on smaller samples than the national total.</p>

      <h2>What does it mean before the December 9 Fed decision?</h2>
      <p>The report is one input, not a verdict. The <strong>federal funds target range</strong>, the Fed&apos;s main short-term interest rate setting, was <a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20260916a.htm">raised to 3.75%-4% on September 16</a> and <a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm">held there on October 28</a>. Two voters preferred another quarter-point increase in October.</p>
      <p>The <a href="https://www.federalreserve.gov/monetarypolicy/fomcminutes20261028.htm">October meeting minutes</a>, written before this report, said participants characterized the labor market as stable and close to maximum employment. Some also noted unusually low rates of hiring and layoffs. Almost all judged that, under their baseline outlooks for inflation and jobs, a further increase would likely be appropriate. The minutes do not commit the Committee to any December action.</p>
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Date</th><th scope="col">Scheduled event</th></tr></thead>
          <tbody>
            <tr><th scope="row">Dec. 4</th><td><Link href="/blog/november-2026-jobs-report-fed-december">November jobs report</Link></td></tr>
            <tr><th scope="row">Dec. 8-9</th><td><a href="https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm">Fed meeting</a>, with new economic projections</td></tr>
            <tr><th scope="row">Dec. 10</th><td><a href="https://www.bls.gov/schedule/news_release/cpi.htm">November consumer prices</a>, after the decision</td></tr>
            <tr><th scope="row">Jan. 5, 2027</th><td>November JOLTS report</td></tr>
          </tbody>
        </table>
      </div>
      <p>For payment math under a hold or an increase, see our <Link href="/blog/fed-december-2026-decision-heloc-cards-cds">December 9 Fed decision guide</Link>. For what businesses told the Reserve Banks about hiring and wages, read the <Link href="/blog/beige-book-november-2026-inflation-fed">November Beige Book summary</Link>.</p>

      <h2>What should workers and households check now?</h2>
      <p>National totals cannot tell you how secure your own job is. Pay also matters: BLS reported that <a href="https://www.bls.gov/news.release/realer.nr0.htm">inflation-adjusted hourly earnings were unchanged</a> from September to October, as a 0.4% pay increase matched a 0.4% rise in consumer prices.</p>
      <ul>
        <li><strong>Take-home pay:</strong> compare a raise or a new offer in the <Link href="/calculators/paycheck">paycheck calculator</Link>, then check benefits and start dates before resigning.</li>
        <li><strong>Cash cushion:</strong> total your required monthly bills in the <Link href="/calculators/budget">budget calculator</Link>.</li>
        <li><strong>Card balances:</strong> test a fixed payment at your own APR in the <Link href="/calculators/credit-card">credit card calculator</Link>.</li>
        <li><strong>Home buying:</strong> check the payment your current income supports with the <Link href="/calculators/affordability">affordability calculator</Link>.</li>
        <li><strong>Variable debt:</strong> run a higher rate through the <Link href="/calculators/heloc">HELOC calculator</Link> if you carry a credit line.</li>
      </ul>
      <h3>How large should an emergency fund be?</h3>
      <p>It depends on your household. For example, consider $3,500 of essential monthly costs: three months of cover is $10,500 and six months is $21,000. With $6,000 already saved, adding $375 a month would reach the three-month mark in 12 months, before any interest. These are illustrations, not BLS figures or a target for every family.</p>

      <h2>How much should you trust one month of data?</h2>
      <p>Treat it with care. JOLTS samples <a href="https://www.bls.gov/news.release/jolts.tn.htm">about 21,000 business and government establishments</a>, so every estimate carries sampling error. October figures are preliminary. In this release BLS revised September openings up by 2,000, hires up by 67,000 and quits up by 69,000. It also revises five years of data once a year. Compare several months before drawing a conclusion.</p>
    </ReviewedGuide>
  );
}
