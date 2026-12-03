import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/fed-survey-consumer-finances-2025-late-payments';
const url = `https://usfinnexus.com${path}`;
const title = 'Fed 2025 Consumer Finances Survey: 19.6% Behind on Loans';
const description = 'The Fed’s 2025 Survey of Consumer Finances: 19.6% of families were late on a loan payment, up from 12.2%. Chart, debt table and a checklist.';
const image = '/images/fed-survey-consumer-finances-2025-late-payments.webp';
const alt = 'Chart graphic: 19.6 percent of U.S. families were late on a loan payment in the 2025 Survey of Consumer Finances, up from 12.2 percent in 2022';
const tableClass = 'text-sm [&_td]:!px-1 [&_th]:!px-1 [&_td]:![overflow-wrap:normal] [&_th]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![word-break:normal]';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  alternates: { canonical: url },
  authors: [{ name: 'USFinNexus Editorial Team' }],
  openGraph: { type: 'article', publishedTime: '2026-12-03T00:00:00Z', modifiedTime: '2026-12-03T00:00:00Z', url, title, description, siteName: 'USFinNexus', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['What is the Survey of Consumer Finances?', 'It is a survey the Federal Reserve Board runs every three years. It collects information on family income, net worth, assets, debts and credit experiences. The 2025 survey interviewed 4,367 families, and results were published on October 9, 2026.'],
  ['How many families were behind on loan payments in 2025?', 'The Fed reports that 19.6% of families with debt said they were late on a loan payment in the preceding year, up from 12.2% in 2022. About 8.2% were 60 days late or more.'],
  ['What was median family net worth in the 2025 survey?', 'Real median net worth was $215,900, up 2% from 2022 after adjusting for inflation. Real mean net worth was $1,241,500, up 7%.'],
  ['Does this survey predict what the Fed will do with interest rates?', 'No. It describes family finances in the 2025 survey year and does not give a rate decision or a forecast. The Federal Open Market Committee next meets December 8 and 9, 2026.'],
];

const measures = ['Late on a loan payment', 'Late 60 days or more', 'Payments over 40% of income', 'Took out a payday loan'];
const y2022 = [12.2, 4.9, 6.5, 2.1];
const y2025 = [19.6, 8.2, 8.6, 2.6];
const labelLines: string[][] = [['Late on a', 'loan payment'], ['Late 60', 'days or more'], ['Payments over', '40% of income'], ['Took out a', 'payday loan']];

function StressChart() {
  const base = 290;
  const scale = 12;
  const bar = (x: number, v: number, fill: string, label: string) => {
    const y = base - v * scale;
    return <path d={`M${x} ${base}V${y + 4}q0-4 4-4h36q4 0 4 4V${base}Z`} fill={fill}><title>{label}</title></path>;
  };
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Share of U.S. families, 2022 vs. 2025 surveys</figcaption>
      <p className="mt-2 flex flex-wrap gap-4 text-sm">
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: '#2a78d6' }} />2022 survey</span>
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: '#eb6834' }} />2025 survey</span>
      </p>
      <svg viewBox="0 0 640 350" role="img" aria-label="Share of families late on a loan payment rose from 12.2 percent in 2022 to 19.6 percent in 2025. Late 60 days or more rose from 4.9 to 8.2 percent. Payments over 40 percent of income rose from 6.5 to 8.6 percent. Payday loans rose from 2.1 to 2.6 percent." className="mt-2 h-auto w-full">
        {[0, 5, 10, 15, 20].map(v => <g key={v}><line x1="46" x2="630" y1={base - v * scale} y2={base - v * scale} stroke="#e2e8f0" /><text x="38" y={base - v * scale + 5} textAnchor="end" fontSize="15" fill="#475569">{v}%</text></g>)}
        {measures.map((m, i) => {
          const x = 70 + i * 142;
          return (
            <g key={m}>
              {bar(x, y2022[i], '#2a78d6', `${m}, 2022: ${y2022[i].toFixed(1)}%`)}
              {bar(x + 46, y2025[i], '#eb6834', `${m}, 2025: ${y2025[i].toFixed(1)}%`)}
              <text x={x + 22} y={base - y2022[i] * scale - 8} textAnchor="middle" fontSize="15" fill="#0f172a">{y2022[i].toFixed(1)}</text>
              <text x={x + 68} y={base - y2025[i] * scale - 8} textAnchor="middle" fontSize="15" fill="#0f172a">{y2025[i].toFixed(1)}</text>
              <text x={x + 45} y="312" textAnchor="middle" fontSize="15" fill="#0f172a">{labelLines[i][0]}</text>
              <text x={x + 45} y="332" textAnchor="middle" fontSize="15" fill="#0f172a">{labelLines[i][1]}</text>
            </g>
          );
        })}
      </svg>
      <p className="text-sm text-slate-600">Source: Federal Reserve Board, Survey of Consumer Finances, table 5, released October 9, 2026. Late-payment shares are for families with debt.</p>
    </figure>
  );
}

export default function Page() {
  return (
    <ReviewedGuide
      title="Fed Survey of Consumer Finances 2025: Why 1 in 5 Families Fell Behind on Loans"
      description={description}
      path={path}
      published="2026-12-03"
      modified="2026-12-03"
      image={image}
      alt={alt}
      answer={<>The Federal Reserve&apos;s <strong>2025 Survey of Consumer Finances</strong>, published <strong>October 9, 2026</strong>, found that <strong>19.6%</strong> of families said they were late on a loan payment, up from <strong>12.2%</strong> in 2022. The median family still gained ground: income rose 7% to <strong>$82,200</strong> and net worth rose 2% to <strong>$215,900</strong>, both adjusted for inflation. The stress is concentrated in families whose debt payments outgrew their income.</>}
      faqs={faqs}
    >
      <h2>What is the Survey of Consumer Finances?</h2>
      <p>The <strong>Survey of Consumer Finances (SCF)</strong> is a triennial Federal Reserve Board survey of U.S. family balance sheets, income, debts and credit experiences. The 2025 round interviewed 4,367 families, and the Board published its report, <a href="https://www.federalreserve.gov/publications/files/scf26.pdf">Changes in U.S. Family Finances from 2022 to 2025</a>, on October 9, 2026. The <a href="https://www.federalreserve.gov/econres/scfindex.htm">SCF data page</a> lists the tables and chartbook.</p>
      <p>Most coverage of the release focused on net worth. This guide looks at the debt side, because that is where the survey shows the clearest change, and where a household can act.</p>

      <h2>How many families were behind on loan payments?</h2>
      <p>Families with debt are asked whether they were behind on any loan payment in the previous year. In 2025, <strong>19.6%</strong> said yes, against 12.2% in 2022. The Fed says families were more likely to be behind than at any point since the 2010 survey. The share <strong>60 days late or more</strong> rose from 4.9% to 8.2%.</p>
      <StressChart />
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Measure</th><th scope="col">2022</th><th scope="col">2025</th></tr></thead>
          <tbody>{measures.map((m, i) => <tr key={m}><th scope="row">{m}</th><td>{y2022[i].toFixed(1)}%</td><td>{y2025[i].toFixed(1)}%</td></tr>)}</tbody>
        </table>
      </div>
      <p>A <strong>payment-to-income ratio</strong> compares a family&apos;s total debt payments with its income. The share of families above 40% rose from 6.5% to 8.6%, the largest since 2010 according to the report. The median ratio among families with debt was 15.4%, up from 13.4%.</p>

      <h2>Why did stress rise when median income rose?</h2>
      <p>Medians describe the family in the middle, and the survey shows a split. Real median family income rose 7% to $82,200 (income is measured for 2024), while real mean income fell 6% to $145,200 because of declines at the top. Real median net worth rose 2% to $215,900. Over the same three years, the Fed notes, consumer prices rose 3.6% a year on average and the unemployment rate moved from 3.7% to 4.2%.</p>
      <p>The report ties the rise in debt burdens to higher borrowing costs and to some families seeing income drops, even as home values and stock prices lifted total assets. Families that have less wealth, such as young families and renters, saw median wealth fall. In other words, a strong average can sit next to a growing group that is stretched.</p>

      <h2>What debts do families carry?</h2>
      <p>About 77% of families had some debt in 2025, a share the report calls stable. The table shows the most common types and the median balance among families that hold them.</p>
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Debt type</th><th scope="col">Families</th><th scope="col">Median</th></tr></thead>
          <tbody>
            <tr><th scope="row">Credit cards</th><td>44.7%</td><td>$3,100</td></tr>
            <tr><th scope="row">Home loans</th><td>about 42%</td><td>$183,600</td></tr>
            <tr><th scope="row">Vehicle loans</th><td>32.1%</td><td>$17,000</td></tr>
            <tr><th scope="row">Student loans</th><td>20.0%</td><td>$25,600</td></tr>
          </tbody>
        </table>
      </div>
      <p>Credit card figures count balances left after the last payment, so cards paid in full are excluded. Home loans means debt secured by the primary residence. Median card debt rose about 5% from 2022, while student debt balances fell and fewer families held student loans.</p>

      <h2>What should your household check?</h2>
      <p>The survey describes families in general and cannot say how your budget will fare. It does suggest which numbers deserve a look. For example, a household paying $1,800 a month on debts out of $4,500 of monthly income sits at 40%, the level the Fed uses as its high-burden marker.</p>
      <ul>
        <li><strong>Payment share:</strong> add up every monthly debt payment and divide by gross income with the <Link href="/calculators/dti">debt-to-income calculator</Link>.</li>
        <li><strong>Card balance:</strong> enter your balance and APR in the <Link href="/calculators/credit-card">credit card calculator</Link> and compare the minimum with a fixed larger payment.</li>
        <li><strong>Several debts:</strong> compare payoff orders in the <Link href="/calculators/debt-payoff">debt payoff calculator</Link>.</li>
        <li><strong>Monthly cash flow:</strong> list due dates and amounts in the <Link href="/calculators/budget">budget calculator</Link>.</li>
        <li><strong>Before a payment is missed:</strong> call the lender and ask about hardship options, and check reports with our <Link href="/blog/dispute-credit-report-errors">credit report dispute guide</Link>.</li>
      </ul>
      <p>For newer borrowing data, see our <Link href="/blog/household-debt-q3-2026-new-york-fed">New York Fed household debt report guide</Link>, which covers balances through September 2026. The SCF itself is a three-year snapshot and will not update until its next round.</p>

      <h2>Where do the numbers come from?</h2>
      <p>Every figure above comes from the Federal Reserve Board report linked earlier, mainly the executive summary and tables 1, 2 and 5. Dollar amounts are adjusted to 2025 dollars by the Fed. The survey is based on a sample, so estimates carry sampling error, which the Board documents on its data page. This article is general information, not financial advice.</p>
    </ReviewedGuide>
  );
}
