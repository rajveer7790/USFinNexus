import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/november-2026-jobs-report-fed-december';
const url = `https://usfinnexus.com${path}`;
const title = 'November 2026 Jobs Report: -6,000 Jobs, 4.0% Unemployment';
const description = 'BLS says November 2026 payrolls fell 6,000 and unemployment was 4.0%. See the monthly chart, revisions and what it means before the Dec. 9 Fed decision.';
const image = '/images/november-2026-jobs-report-fed-december.webp';
const alt = 'Bar chart of monthly U.S. payroll job changes from December 2025 to November 2026, with November at minus 6,000';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: '2026-12-05', modifiedTime: "2026-12-06", images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['How many jobs were added in November 2026?', 'None, on net. The Bureau of Labor Statistics estimated that total nonfarm payroll employment changed by -6,000 in November 2026, which it called essentially unchanged. The estimate is preliminary and will be revised in the next two monthly reports.'],
  ['What was the unemployment rate in November 2026?', 'The unemployment rate was 4.0%, down from 4.1% in October and 4.5% in November 2025. BLS said the rate changed little over the month. About 6.9 million people were unemployed.'],
  ['Will the November jobs report change the Fed decision on December 9?', 'No single report sets the rate. The Federal Open Market Committee meets December 8 and 9, 2026, and weighs jobs, inflation and financial conditions together. The current target range is 3.75% to 4%. Nobody outside the Committee knows the decision before the statement is released.'],
  ['When is the next jobs report?', 'BLS has scheduled the December 2026 Employment Situation report for Friday, January 8, 2027, at 8:30 a.m. Eastern Time. That release will also include annual revisions to seasonally adjusted household survey data.'],
];

// BLS series CES0000000001 (total nonfarm, seasonally adjusted). Monthly change in thousands = our subtraction of published levels.
// LNS14000000 = unemployment rate, seasonally adjusted. October and November 2026 payrolls are preliminary.
const months: [string, number, number][] = [
  ['Dec 25', -17, 4.4],
  ['Jan 26', 160, 4.3],
  ['Feb 26', -156, 4.4],
  ['Mar 26', 214, 4.3],
  ['Apr 26', 148, 4.3],
  ['May 26', 63, 4.3],
  ['Jun 26', 31, 4.2],
  ['Jul 26', -10, 4.1],
  ['Aug 26', 186, 4.1],
  ['Sep 26', 3, 4.2],
  ['Oct 26', 144, 4.1],
  ['Nov 26', -6, 4.0],
];

// BLS Employment Situation, December 4, 2026: first published and revised payroll change, thousands.
const revisions: [string, number, number][] = [
  ['September', 60, 3],
  ['October', 165, 144],
];

const gain = '#2a78d6';
const loss = '#eb6834';
const signed = (v: number) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)}`;
const tableClass = 'text-sm [&_td]:!px-1 [&_th]:!px-1 [&_td]:![overflow-wrap:normal] [&_th]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![word-break:normal]';

function barPath(x: number, y: number, w: number, h: number, left: boolean) {
  const r = Math.min(4, Math.abs(w) / 2, h / 2);
  if (w === 0) return '';
  return left
    ? `M${x} ${y}H${x - w + r}q${-r} 0 ${-r} ${r}v${h - 2 * r}q0 ${r} ${r} ${r}H${x}Z`
    : `M${x} ${y}H${x + w - r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}H${x}Z`;
}

function MonthlyChart() {
  const step = 26;
  const scale = 0.78;
  const zero = 52 + 156 * scale;
  const height = months.length * step;
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Monthly change in U.S. payroll jobs, thousands</figcaption>
      <p className="mt-2 flex flex-wrap gap-4 text-sm">
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: gain }} />Jobs added (+)</span>
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: loss }} />Jobs lost (−)</span>
      </p>
      <svg viewBox={`0 0 390 ${height}`} role="img" aria-label={`Monthly payroll change in thousands: ${months.map(m => `${m[0]} ${signed(m[1])}`).join(', ')}.`} className="mt-3 h-auto w-full max-w-md">
        {months.map(([month, change], i) => {
          const y = i * step + 5;
          const w = Math.abs(change) * scale;
          const negative = change < 0;
          return (
            <g key={month}>
              <text x="0" y={y + 12} fontSize="13" fill="#0f172a">{month}</text>
              <path d={barPath(zero, y, w, 16, negative)} fill={negative ? loss : gain}><title>{`${month}: ${signed(change)},000 jobs`}</title></path>
              <text x={negative ? zero + 6 : zero + w + 6} y={y + 13} fontSize="13" fill="#0f172a">{signed(change)}</text>
            </g>
          );
        })}
        <line x1={zero} x2={zero} y1="0" y2={height} stroke="#475569" />
      </svg>
      <p className="mt-2 text-sm text-slate-600">Source: U.S. Bureau of Labor Statistics, total nonfarm payrolls, seasonally adjusted, released December 4, 2026. Bars grow from zero; job losses extend left. October and November are preliminary.</p>
    </figure>
  );
}

function RevisionChart() {
  const max = 165;
  const step = 70;
  const bar = (y: number, v: number, fill: string, label: string) => {
    const w = (v / max) * 300;
    return (
      <g>
        <path d={barPath(0.5, y, Math.max(w, 2), 16, false)} fill={fill}><title>{label}</title></path>
        <text x={Math.max(w, 2) + 6} y={y + 13} fontSize="14" fill="#0f172a">+{v}</text>
      </g>
    );
  };
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Payroll gains before and after the December 4 revision, thousands</figcaption>
      <p className="mt-2 flex flex-wrap gap-4 text-sm">
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: gain }} />First reported</span>
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: loss }} />Revised</span>
      </p>
      <svg viewBox={`0 0 390 ${revisions.length * step}`} role="img" aria-label="September 2026 payroll gain first reported as 60,000 and revised to 3,000. October 2026 first reported as 165,000 and revised to 144,000." className="mt-3 h-auto w-full max-w-md">
        {revisions.map(([month, first, revised], i) => (
          <g key={month}>
            <text x="0" y={i * step + 15} fontSize="14" fontWeight="700" fill="#0f172a">{month} 2026</text>
            {bar(i * step + 23, first, gain, `${month}, first reported: +${first},000`)}
            {bar(i * step + 43, revised, loss, `${month}, revised: +${revised},000`)}
          </g>
        ))}
        <line x1="0.5" x2="0.5" y1="20" y2={revisions.length * step - 6} stroke="#475569" />
      </svg>
      <p className="mt-2 text-sm text-slate-600">Source: U.S. Bureau of Labor Statistics, Employment Situation for November 2026. Bars start at zero.</p>
    </figure>
  );
}

export default function Page() {
  return (
    <ReviewedGuide
      title="November 2026 Jobs Report: Payrolls Flat at -6,000 and 4.0% Unemployment Before the Fed Meets"
      description={description}
      path={path}
      published="2026-12-05"
      modified="2026-12-05"
      image={image}
      alt={alt}
      answer={<>U.S. employers&apos; payrolls were <strong>essentially unchanged in November 2026, at -6,000 jobs</strong>, and the <strong>unemployment rate was 4.0%</strong>, the Bureau of Labor Statistics reported on December 4. Average hourly pay rose <strong>3.0% over 12 months</strong> to $38.10. September and October job gains were revised down by a combined <strong>78,000</strong>. The Fed announces its next rate decision on December 9.</>}
      faqs={faqs}
    >
      <p>The <strong>jobs report</strong>, officially the Employment Situation, is the monthly BLS release built on two surveys. The <strong>establishment survey</strong> asks employers how many people are on their payrolls. The <strong>household survey</strong> asks people whether they are working or looking for work, and it produces the <strong>unemployment rate</strong>. All figures below come from the <a href="https://www.bls.gov/news.release/empsit.nr0.htm">November 2026 Employment Situation summary</a> and the <a href="https://www.bls.gov/ces/">BLS payroll data series</a>, read on December 5, 2026.</p>

      <h2>What did the November 2026 jobs report show?</h2>
      <p>Hiring stalled on net. BLS said employment in all major industries showed little or no change. Health care added 17,000 jobs and manufacturing added 13,000, while transportation and warehousing fell 13,000, retail fell 6,000 and financial activities fell 5,000. The prior 12 months had averaged a gain of 67,000 a month, so November came in well below that pace.</p>
      <MonthlyChart />
      <p>November was the third month of 2026 with a payroll decline, after February and July. Over the 12 months shown, payrolls rose by about 760,000 in total, or roughly 63,000 a month. The swings are large from one month to the next, which is why economists usually look at averages.</p>
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Month</th><th scope="col">Payroll change (000s)</th><th scope="col">Jobless rate</th></tr></thead>
          <tbody>{months.map(([m, c, u]) => <tr key={m}><th scope="row" className="whitespace-nowrap">{m}</th><td>{signed(c)}</td><td>{u.toFixed(1)}%</td></tr>)}</tbody>
        </table>
      </div>
      <p>Seasonally adjusted. Payroll changes are our subtraction of published BLS levels and match the monthly changes BLS reports. &quot;Jobless rate&quot; is the official unemployment rate.</p>

      <p><strong>Which release is this?</strong> Use the <a href="https://www.bls.gov/news.release/archives/empsit_12042026.htm">December 4, 2026 archived BLS release</a> to reproduce the numbers and revisions discussed here. The headline BLS release page changes every month, and later releases can revise the November estimate. The unemployment rate comes from the household survey; the payroll count comes from the establishment survey.</p><h2>Why did unemployment fall if no jobs were added?</h2>
      <p>The two numbers come from different surveys. The unemployment rate counts people without work who looked for a job in the past four weeks, as a share of the <strong>labor force</strong>, which is everyone working or looking. The rate can fall when people find jobs that a payroll survey does not capture, such as self-employment, or when people stop looking and leave the labor force.</p>
      <p>Both forces showed up. The <strong>labor force participation rate</strong> slipped to 61.8% from 61.9%, while the share of the population with a job held at 59.3%. The number of people working part time who wanted full-time work fell by 384,000 to 4.5 million.</p>
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Measure</th><th scope="col">Nov 25</th><th scope="col">Oct 26</th><th scope="col">Nov 26</th></tr></thead>
          <tbody>
            <tr><th scope="row">Unemployment rate</th><td>4.5%</td><td>4.1%</td><td>4.0%</td></tr>
            <tr><th scope="row">U-6 rate</th><td>8.7%</td><td>7.9%</td><td>7.5%</td></tr>
            <tr><th scope="row">Participation</th><td>62.5%</td><td>61.9%</td><td>61.8%</td></tr>
            <tr><th scope="row">Hourly pay</th><td>$37.00</td><td>$38.02</td><td>$38.10</td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>U-6</strong> is the broadest BLS underemployment rate: it adds people working part time for economic reasons and people who want work but have stopped searching. Hourly pay is average hourly earnings of all private employees. Data from BLS series LNS14000000, LNS13327709, LNS11300000 and CES0500000003, seasonally adjusted.</p>

      <h2>How big were the revisions to earlier months?</h2>
      <p>Large. September&apos;s gain was cut from 60,000 to 3,000, and October&apos;s from 165,000 to 144,000. BLS revises each month twice as more employer reports arrive and seasonal factors are recalculated. Using the revised numbers, the average gain over September through November was about 47,000 a month, by our calculation.</p>
      <RevisionChart />

      <h2>What does this mean for the December 9 Fed decision?</h2>
      <p>The <strong>federal funds target range</strong>, the Fed&apos;s main short-term rate setting, is 3.75% to 4%. The Committee <a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm">kept it there on October 28</a> by a 10 to 2 vote, with two members preferring a quarter-point increase. Its <a href="https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm">December 8 and 9 meeting</a> will include new economic projections.</p>
      <p>The <a href="https://www.federalreserve.gov/monetarypolicy/fomcminutes20261028.htm">October minutes</a>, written before this report, said participants saw the labor market as stable and close to maximum employment, with payroll gains within estimates of <strong>breakeven employment growth</strong>, the monthly gain needed to keep unemployment steady as the population grows. Some participants also noted unusually low hiring and layoffs. Almost all judged that, under their baseline outlooks, another rate increase would likely be appropriate. The minutes are not a commitment, and this article does not predict the decision.</p>
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Date</th><th scope="col">Scheduled event</th></tr></thead>
          <tbody>
            <tr><th scope="row">Dec. 8-9</th><td>Fed meeting; decision and projections on Dec. 9</td></tr>
            <tr><th scope="row">Dec. 10</th><td><a href="https://www.bls.gov/schedule/news_release/cpi.htm">November consumer prices</a></td></tr>
            <tr><th scope="row">Jan. 8, 2027</th><td>December jobs report</td></tr>
          </tbody>
        </table>
      </div>
      <p>For payment math under a hold or an increase, see our <Link href="/blog/fed-december-2026-decision-heloc-cards-cds">December 9 Fed decision guide</Link>. For openings, quits and layoffs, read the <Link href="/blog/jolts-report-october-2026-job-openings">October JOLTS report summary</Link>.</p>

      <h2>What should households check after this report?</h2>
      <p>National data cannot tell you how safe your own paycheck is, but it can shape plans around raises, job changes and variable-rate debt.</p>
      <ul>
        <li><strong>Raise or new offer:</strong> compare take-home pay in the <Link href="/calculators/paycheck">paycheck calculator</Link> before accepting.</li>
        <li><strong>Emergency cushion:</strong> list required monthly bills in the <Link href="/calculators/budget">budget calculator</Link>.</li>
        <li><strong>Card balances:</strong> test a fixed monthly payment at your APR in the <Link href="/calculators/credit-card">credit card calculator</Link>.</li>
        <li><strong>Credit lines:</strong> run a rate a quarter point higher through the <Link href="/calculators/heloc">HELOC calculator</Link> if you carry a variable balance.</li>
        <li><strong>Payoff order:</strong> rank debts by rate in the <Link href="/calculators/debt-payoff">debt payoff calculator</Link>.</li>
      </ul>
      <h3>How much does 3% pay growth add for a household?</h3>
      <p>For example, consider a worker earning $60,000 a year. A 3.0% raise, the same as the national 12-month average, adds $1,800 a year before taxes, or about $150 a month. Whether that is a real gain depends on prices: compare it with the November consumer price report due December 10. This is an illustration, not a forecast of anyone&apos;s raise.</p>

      <h2>How much weight should one jobs report get?</h2>
      <p>Not much on its own. The payroll survey covers a large sample of employers, but every monthly estimate carries sampling error, and November&apos;s figure will be revised in January and February. The December report on January 8, 2027, will also bring annual revisions to seasonally adjusted household data. Watch several months, and pair jobs data with inflation, before deciding what it means for rates.</p>
    </ReviewedGuide>
  );
}
