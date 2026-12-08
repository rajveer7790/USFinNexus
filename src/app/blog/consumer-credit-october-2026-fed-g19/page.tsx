import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/consumer-credit-october-2026-fed-g19';
const url = `https://usfinnexus.com${path}`;
const title = 'Consumer Credit October 2026: Fed G.19 Shows 1.4% Growth';
const description = 'Fed G.19: consumer credit rose at a 1.4% rate in October 2026 while revolving credit fell 2.6%. See the chart, card and auto loan rates, and a checklist.';
const image = '/images/consumer-credit-october-2026-fed-g19.webp';
const alt = 'Bar chart of revolving and nonrevolving consumer credit growth from August to October 2026, with revolving credit at minus 2.6 percent in October';
const g19 = 'https://www.federalreserve.gov/releases/g19/20261207/';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: '2026-12-08', modifiedTime: '2026-12-08', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['How much did consumer credit grow in October 2026?', 'The Federal Reserve G.19 release of December 7, 2026 estimated that consumer credit rose at a seasonally adjusted annual rate of 1.4% in October. Outstanding credit reached about $5.22 trillion, up roughly $6.2 billion from September. October figures are preliminary.'],
  ['Did credit card debt go down in October 2026?', 'Revolving credit, which is mostly credit card balances, fell at an annual rate of 2.6% in October to about $1.36 trillion, a drop of roughly $2.9 billion from September. It had risen at a revised 13.4% rate in September, so one month does not make a trend.'],
  ['What is the average credit card interest rate in the Fed report?', 'The G.19 release shows an average rate of 21.19% on all credit card accounts at commercial banks in the third quarter of 2026, and 22.36% on accounts that were charged interest. In the second quarter the figures were 20.94% and 22.15%.'],
  ['Does the G.19 report include mortgages?', 'No. The G.19 covers most credit extended to individuals but excludes loans secured by real estate, so mortgages and home equity lines are not in it. The New York Fed Household Debt and Credit Report covers those.'],
];

// Federal Reserve G.19, released December 7, 2026. Seasonally adjusted annual rates of change, percent. Aug and Sep revised, Oct preliminary.
const months = ['Aug', 'Sep', 'Oct'];
const revolving = [-4.6, 13.4, -2.6];
const nonrevolving = [3.9, 3.4, 2.8];
const total = [1.7, 6.0, 1.4];

function GrowthChart() {
  const zero = 250;
  const scale = 14;
  const bar = (x: number, v: number, fill: string, label: string) => {
    const end = zero - v * scale;
    const d = v >= 0
      ? `M${x} ${zero}V${end + 4}q0-4 4-4h36q4 0 4 4V${zero}Z`
      : `M${x} ${zero}V${end - 4}q0 4 4 4h36q4 0 4-4V${zero}Z`;
    return <path d={d} fill={fill}><title>{label}</title></path>;
  };
  const valueY = (v: number) => (v >= 0 ? zero - v * scale - 8 : zero - v * scale + 24);
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Consumer credit growth by type, seasonally adjusted annual rate (2026)</figcaption>
      <p className="mt-2 flex flex-wrap gap-4 text-sm">
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: '#2a78d6' }} />Revolving (mostly credit cards)</span>
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: '#eb6834' }} />Nonrevolving (auto, student, other loans)</span>
      </p>
      <svg viewBox="0 0 640 385" role="img" aria-label="Revolving credit changed at annual rates of minus 4.6 percent in August, 13.4 percent in September and minus 2.6 percent in October 2026. Nonrevolving credit grew 3.9, 3.4 and 2.8 percent." className="mt-2 h-auto w-full">
        {[-5, 0, 5, 10, 15].map(v => (
          <g key={v}>
            <line x1="60" x2="630" y1={zero - v * scale} y2={zero - v * scale} stroke={v === 0 ? '#0f172a' : '#e2e8f0'} strokeWidth={v === 0 ? 2 : 1} />
            <text x="52" y={zero - v * scale + 5} textAnchor="end" fontSize="20" fill="#475569">{v}%</text>
          </g>
        ))}
        {months.map((m, i) => {
          const x = 110 + i * 180;
          return (
            <g key={m}>
              {bar(x, revolving[i], '#2a78d6', `${m} 2026 revolving: ${revolving[i].toFixed(1)}%`)}
              {bar(x + 46, nonrevolving[i], '#eb6834', `${m} 2026 nonrevolving: ${nonrevolving[i].toFixed(1)}%`)}
              <text x={x + 22} y={valueY(revolving[i])} textAnchor="middle" fontSize="21" fontWeight="600" fill="#0f172a">{revolving[i].toFixed(1)}</text>
              <text x={x + 68} y={valueY(nonrevolving[i])} textAnchor="middle" fontSize="21" fontWeight="600" fill="#0f172a">{nonrevolving[i].toFixed(1)}</text>
              <text x={x + 45} y="376" textAnchor="middle" fontSize="22" fontWeight="600" fill="#0f172a">{m}</text>
            </g>
          );
        })}
      </svg>
      <p className="text-sm text-slate-600">Source: Federal Reserve Board, G.19 Consumer Credit, released December 7, 2026. October is preliminary.</p>
    </figure>
  );
}

const narrowTable = 'text-sm [&_td]:!px-1 [&_th]:!px-1 [&_td]:![overflow-wrap:normal] [&_th]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![word-break:normal]';

export default function Page() {
  return (
    <ReviewedGuide
      title="Consumer Credit in October 2026: What the Fed G.19 Report Shows"
      description={description}
      path={path}
      published="2026-12-08"
      modified="2026-12-08"
      image={image}
      alt={alt}
      answer={<>The Federal Reserve&apos;s <strong>G.19 report, released December 7, 2026</strong>, estimated that U.S. consumer credit grew at a <strong>1.4% annual rate in October</strong>, to about <strong>$5.22 trillion</strong>. Revolving credit, mostly credit cards, <strong>fell at a 2.6% rate</strong> to about $1.36 trillion, while auto, student and other installment loans grew at a <strong>2.8% rate</strong>. Average card rates at banks were <strong>21.19%</strong> in the third quarter.</>}
      faqs={faqs}
    >
      <h2>What is the Fed G.19 consumer credit report?</h2>
      <p>The <strong>G.19 Consumer Credit release</strong> is a monthly Federal Reserve Board estimate of credit extended to individuals, excluding loans secured by real estate. It splits the total into two parts. <strong>Revolving credit</strong> is a line you can borrow, repay and borrow again, mainly credit cards. <strong>Nonrevolving credit</strong> is a loan with a set schedule, such as auto loans, student loans and personal installment loans. The Fed says the release is generally issued on the fifth business day of each month, so the December 7 report covers October.</p>
      <p>Growth is shown as a <strong>seasonally adjusted annual rate</strong>: the one-month change scaled up to a yearly pace after removing normal seasonal swings, such as holiday shopping. A small dollar change can therefore look large as a percentage, and the newest month is marked preliminary and is often revised.</p>

      <h2>How much did consumer credit change in October 2026?</h2>
      <p>According to the <a href={g19}>December 7 G.19 release</a>, total consumer credit rose at a 1.4% annual rate in October after a revised 6.0% in September. In dollars, the seasonally adjusted total moved from $5,218.2 billion at the end of September to $5,224.4 billion at the end of October, about $6.2 billion more. Since the end of 2025, when it stood at $5,098.8 billion, the total is up about $125.6 billion.</p>
      <GrowthChart />
      <div className="overflow-x-auto">
        <table className={narrowTable}>
          <thead><tr><th scope="col">2026</th><th scope="col">Total</th><th scope="col">Revolving</th><th scope="col">Nonrevolving</th></tr></thead>
          <tbody>{months.map((m, i) => <tr key={m}><th scope="row">{m}</th><td>{total[i].toFixed(1)}%</td><td>{revolving[i].toFixed(1)}%</td><td>{nonrevolving[i].toFixed(1)}%</td></tr>)}</tbody>
        </table>
      </div>
      <p>The table shows the same annual rates as the chart. Revolving credit swung from a 4.6% decline in August to a 13.4% gain in September and back to a 2.6% decline in October. Nonrevolving credit grew at a steadier 2.8% to 3.9% pace over the three months.</p>

      <h2>Did credit card balances fall in October?</h2>
      <p>Yes, on this measure. Seasonally adjusted revolving credit fell from $1,364.2 billion in September to $1,361.3 billion in October, a decline of about $2.9 billion. That is a small move on a $1.36 trillion base, and it follows a sharp rise in September. One preliminary month does not show that households are cutting card debt in general. Revisions next month could change the picture.</p>
      <p>Nonrevolving credit rose from $3,854.0 billion to $3,863.1 billion, about $9.1 billion. The quarterly memo items, which are not seasonally adjusted, put student loans at $1,883.6 billion and motor vehicle loans at $1,592.0 billion at the end of the third quarter of 2026.</p>
      <div className="overflow-x-auto">
        <table className={narrowTable}>
          <thead><tr><th scope="col">Type, $ billions</th><th scope="col">Sep</th><th scope="col">Oct</th><th scope="col">Change</th></tr></thead>
          <tbody>
            <tr><th scope="row">Total</th><td>5,218.2</td><td>5,224.4</td><td>+6.2</td></tr>
            <tr><th scope="row">Revolving</th><td>1,364.2</td><td>1,361.3</td><td>-2.9</td></tr>
            <tr><th scope="row">Nonrevolving</th><td>3,854.0</td><td>3,863.1</td><td>+9.1</td></tr>
          </tbody>
        </table>
      </div>
      <p>Changes are our subtraction of the seasonally adjusted levels published by the Fed.</p>

      <h2>What interest rates does the report show?</h2>
      <p>The G.19 also publishes average rates charged by commercial banks each quarter. These are averages, not the rate any one borrower will get, and they are not seasonally adjusted.</p>
      <div className="overflow-x-auto">
        <table className={narrowTable}>
          <thead><tr><th scope="col">Bank rate</th><th scope="col">Q2 2026</th><th scope="col">Q3 2026</th></tr></thead>
          <tbody>
            <tr><th scope="row">Cards, all accounts</th><td>20.94%</td><td>21.19%</td></tr>
            <tr><th scope="row">Cards charged interest</th><td>22.15%</td><td>22.36%</td></tr>
            <tr><th scope="row">New car, 60 months</th><td>7.14%</td><td>7.54%</td></tr>
            <tr><th scope="row">New car, 72 months</th><td>6.97%</td><td>7.17%</td></tr>
            <tr><th scope="row">Personal, 24 months</th><td>11.86%</td><td>11.90%</td></tr>
          </tbody>
        </table>
      </div>
      <p>For finance companies, the report shows a September average new-car loan rate of 6.4%, an average term of 67 months and an average amount financed of $42,734.</p>

      <h3>What do these rates mean in dollars?</h3>
      <p>For example, a $5,000 card balance carried at 22.36% builds about $93 of interest in a month, using a simple monthly estimate of balance times rate divided by 12. At 21.19%, the same balance builds about $88. Consider also a $42,734 new-car loan at 6.4% over 67 months: the monthly payment works out to about $760, and total interest to about $8,200 over the life of the loan. Your own rate and terms will differ, so run your numbers in the <Link href="/calculators/credit-card">credit card calculator</Link> and the <Link href="/calculators/auto-loan">auto loan calculator</Link>.</p>

      <h2>How does this report connect to the December 9 Fed decision?</h2>
      <p>The Federal Open Market Committee <a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm">held the federal funds target range at 3.75% to 4%</a> on October 28 and meets again December 8 and 9, 2026. Consumer borrowing is one of many signals the Committee watches, alongside jobs and inflation. A single G.19 reading does not set policy, and nobody outside the Committee knows the decision before the statement. Many card APRs are variable and tied to the prime rate, which banks set with the federal funds rate in mind. For payment examples under different outcomes, read our <Link href="/blog/fed-december-2026-decision-heloc-cards-cds">December 9 Fed decision guide</Link>.</p>

      <h2>How is the G.19 different from the New York Fed household debt report?</h2>
      <p>The G.19 is built mainly from lender and government data and excludes mortgages. The New York Fed&apos;s quarterly <a href="https://www.newyorkfed.org/microeconomics/hhdc">Household Debt and Credit Report</a> uses anonymized credit bureau records, includes mortgages and home equity lines, and reports late payments. The two will not match exactly. Our summary of the <Link href="/blog/household-debt-q3-2026-new-york-fed">third-quarter household debt report</Link> covers delinquency rates.</p>

      <h2>What should your household check now?</h2>
      <ul>
        <li><strong>Card APR:</strong> find the purchase APR on your latest statement and compare it with the 22.36% bank average for accounts charged interest.</li>
        <li><strong>Payoff plan:</strong> test how long your balance takes at your current payment in the <Link href="/calculators/debt-payoff">debt payoff calculator</Link>.</li>
        <li><strong>Car loan:</strong> compare a 60-month and a 72-month term before you shop, using the <Link href="/calculators/auto-loan">auto loan calculator</Link>.</li>
        <li><strong>Personal loan:</strong> if you are thinking of consolidating card debt, compare offers in the <Link href="/calculators/personal-loan">personal loan calculator</Link>.</li>
        <li><strong>Budget:</strong> list every monthly debt payment in the <Link href="/calculators/budget">budget calculator</Link> before holiday spending posts.</li>
      </ul>

      <h2>When is the next consumer credit report?</h2>
      <p>The release covering November should arrive in early January 2027, in line with the Fed&apos;s fifth-business-day pattern; check the <a href="https://www.federalreserve.gov/releases/g19/">G.19 release page</a> for the exact date. That report will also revise the October figures above. The data in this article come from the <a href={g19}>Federal Reserve G.19 release dated December 7, 2026</a>. This article is general information, not financial advice.</p>
    </ReviewedGuide>
  );
}
