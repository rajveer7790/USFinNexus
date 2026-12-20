import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/household-debt-q3-2026-new-york-fed';
const url = `https://usfinnexus.com${path}`;
const title = 'Household Debt Q3 2026: $19.1 Trillion, HELOCs Jump';
const description = 'New York Fed Q3 2026 data: household debt rose $334 billion to $19.1 trillion. See two charts on balances and late payments, plus what to check at home.';
const image = '/images/household-debt-q3-2026-new-york-fed.webp';
const alt = 'Bar chart of Q3 2026 household debt changes by loan type over one quarter and over one year';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: '2026-11-30', modifiedTime: '2026-11-30', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['How much household debt did Americans owe in Q3 2026?', 'The Federal Reserve Bank of New York reported $19.1 trillion at the end of September 2026, up $334 billion, or 1.8%, from the second quarter.'],
  ['How much credit card debt was there in Q3 2026?', 'Credit card balances were about $1.29 trillion, up $22 billion in the quarter and $52 billion from the third quarter of 2025.'],
  ['Did loan delinquencies rise in Q3 2026?', 'The share of outstanding debt in some stage of delinquency rose by 0.3 percentage point from the previous quarter to 5.0%. The flow of balances into serious delinquency for all debt was 2.64%, below 3.03% a year earlier. The two figures measure different things.'],
  ['Why did mortgage balances jump so much in one quarter?', 'Mortgage balances rose $257 billion. The New York Fed says about half of that increase came from balances being reported again after a reporting gap in the previous quarter.'],
];

type Row = { name: string; first: number; second: number };

// New York Fed, Q3 2026. Billions of dollars: one-quarter change and one-year change.
const changes: Row[] = [
  { name: 'Mortgage', first: 257, second: 302 },
  { name: 'Home equity line (HELOC)', first: 23, second: 59 },
  { name: 'Auto loan', first: 21, second: 79 },
  { name: 'Credit card', first: 22, second: 52 },
  { name: 'Student loan', first: 5, second: 3 },
  { name: 'Other', first: 7, second: 25 },
];

// Balances at the end of Q3 2026, trillions of dollars.
const balances: Record<string, string> = {
  Mortgage: '13.374',
  'Home equity line (HELOC)': '0.481',
  'Auto loan': '1.734',
  'Credit card': '1.285',
  'Student loan': '1.656',
  Other: '0.575',
};

// Percent of balances flowing into serious (90+ day) delinquency: Q3 2025 and Q3 2026.
const flows: Row[] = [
  { name: 'Mortgage', first: 1.28, second: 1.6 },
  { name: 'Home equity line (HELOC)', first: 1.27, second: 1.17 },
  { name: 'Auto loan', first: 2.99, second: 3.02 },
  { name: 'Credit card', first: 7.05, second: 6.87 },
  { name: 'Student loan', first: 14.26, second: 7.72 },
  { name: 'Other', first: 5.35, second: 5.13 },
  { name: 'All debt', first: 3.03, second: 2.64 },
];

const money = (v: number) => `$${v}B`;
const percent = (v: number) => `${v.toFixed(2)}%`;

function PairedBars({ heading, summary, rows, legend, format, note }: {
  heading: string; summary: string; rows: Row[]; legend: [string, string]; format: (v: number) => string; note: string;
}) {
  const max = Math.max(...rows.flatMap(r => [r.first, r.second]));
  const step = 66;
  const bar = (y: number, v: number, fill: string, label: string) => {
    const w = (v / max) * 318;
    const r = Math.min(4, w);
    return (
      <g>
        <path d={`M0 ${y}H${w - r}q${r} 0 ${r} ${r}v${16 - 2 * r}q0 ${r} ${-r} ${r}H0Z`} fill={fill}><title>{label}</title></path>
        <text x={w + 6} y={y + 13} fontSize="14" fill="#0f172a">{format(v)}</text>
      </g>
    );
  };
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">{heading}</figcaption>
      <p className="mt-2 flex flex-wrap gap-4 text-sm">
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: '#2a78d6' }} />{legend[0]}</span>
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: '#eb6834' }} />{legend[1]}</span>
      </p>
      <svg viewBox={`0 0 390 ${rows.length * step}`} role="img" aria-label={summary} className="mt-3 h-auto w-full max-w-md">
        {rows.map((row, i) => (
          <g key={row.name}>
            <text x="0" y={i * step + 15} fontSize="14" fontWeight="700" fill="#0f172a">{row.name}</text>
            {bar(i * step + 23, row.first, '#2a78d6', `${row.name}, ${legend[0]}: ${format(row.first)}`)}
            {bar(i * step + 41, row.second, '#eb6834', `${row.name}, ${legend[1]}: ${format(row.second)}`)}
          </g>
        ))}
        <line x1="0.5" x2="0.5" y1="20" y2={rows.length * step - 6} stroke="#475569" />
      </svg>
      <p className="mt-2 text-sm text-slate-600">{note}</p>
    </figure>
  );
}

export default function Page() {
  return (
    <ReviewedGuide
      title="Household Debt Hit $19.1 Trillion in Q3 2026: New York Fed Report"
      description={description}
      path={path}
      published="2026-11-30"
      modified="2026-11-30"
      image={image}
      alt={alt}
      answer={<>U.S. household debt rose <strong>$334 billion (1.8%) to $19.1 trillion</strong> in the third quarter of 2026, the Federal Reserve Bank of New York reported on November 10. <strong>5.0% of that debt</strong> was in some stage of delinquency, up 0.3 percentage point from the second quarter. Home equity line balances posted their largest increase since 2005.</>}
      faqs={faqs}
    >
      <p>The <a href="https://www.newyorkfed.org/microeconomics/hhdc"><strong>Household Debt and Credit Report</strong></a> is the New York Fed&apos;s quarterly snapshot of consumer borrowing. It draws on a nationally representative sample of anonymized Equifax credit reports. The figures below come from the <a href="https://www.newyorkfed.org/newsevents/news/research/2026/20261110">November 10 press release</a> and the <a href="https://www.newyorkfed.org/medialibrary/interactives/householdcredit/data/pdf/hhdc_2026q3.pdf">full Q3 2026 report (PDF)</a>.</p>

      <h2>Which debts grew the most?</h2>
      <p>Mortgages supplied most of the dollar increase. Balances reached <strong>$13.4 trillion</strong>, about 70% of the total by our calculation from the report&apos;s balances, after rising $257 billion. Read that jump with care: the New York Fed says about half of it reflects balances being reported again after a gap in the previous quarter. It is not all new borrowing.</p>
      <p>A <strong>home equity line of credit (HELOC)</strong> is a revolving credit line secured by your home. HELOC balances rose $23 billion to $481 billion, the largest increase observed since 2005 and the 18th quarterly increase in a row. Credit card balances rose $22 billion to $1.29 trillion, auto loans rose $21 billion to $1.73 trillion, and student loans edged up $5 billion to $1.66 trillion.</p>
      <PairedBars
        heading="Change in household debt balances, billions of dollars"
        summary="Over one quarter and one year, in billions of dollars: mortgage 257 and 302; home equity line 23 and 59; auto loan 21 and 79; credit card 22 and 52; student loan 5 and 3; other 7 and 25."
        rows={changes}
        legend={['Quarter: Q2 to Q3 2026', 'Year: Q3 2025 to Q3 2026']}
        format={money}
        note="Source: Federal Reserve Bank of New York, released November 10, 2026. Bars start at zero."
      />
      <div className="overflow-x-auto">
        <table className="text-sm [&_td]:!px-1 [&_th]:!px-1 [&_td]:![overflow-wrap:normal] [&_th]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![word-break:normal]">
          <thead><tr><th scope="col">Debt type</th><th scope="col">Balance ($T)</th><th scope="col">Quarter ($B)</th><th scope="col">Year ($B)</th></tr></thead>
          <tbody>
            {changes.map(r => <tr key={r.name}><th scope="row">{r.name}</th><td>{balances[r.name]}</td><td>{r.first}</td><td>{r.second}</td></tr>)}
            <tr><th scope="row">Total</th><td>19.105</td><td>334</td><td>520</td></tr>
          </tbody>
        </table>
      </div>
      <p>Balances are Q3 2026 totals in trillions of dollars; quarter and year changes are in billions. Category changes may not add exactly to the total because of rounding. &quot;Other&quot; includes retail cards and consumer finance loans.</p>

      <h2>Are more households falling behind on payments?</h2>
      <p><strong>Delinquency</strong> means a payment is past due. At the end of September, 5.0% of outstanding debt was in some stage of delinquency, up 0.3 percentage point from the previous quarter. <strong>Serious delinquency</strong> means 90 or more days late.</p>
      <p>The <strong>flow into serious delinquency</strong> tracks balances that newly reached that 90-day mark, expressed as an annualized share of balances that were not yet that late. Compared with a year earlier, the flow rose for mortgages and slightly for auto loans. It fell for HELOCs, credit cards, student loans, other debt and the all-debt total.</p>
      <PairedBars
        heading="Flow into serious delinquency (90+ days late)"
        summary="Flow into serious delinquency in Q3 2025 and Q3 2026: mortgage 1.28 and 1.60 percent; home equity line 1.27 and 1.17; auto loan 2.99 and 3.02; credit card 7.05 and 6.87; student loan 14.26 and 7.72; other 5.35 and 5.13; all debt 3.03 and 2.64."
        rows={flows}
        legend={['Q3 2025', 'Q3 2026']}
        format={percent}
        note="Source: Federal Reserve Bank of New York. Annualized shares of balances. Bars start at zero."
      />
      <div className="overflow-x-auto">
        <table className="text-sm [&_td]:!px-1 [&_th]:!px-1 [&_td]:![overflow-wrap:normal] [&_th]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![word-break:normal]">
          <thead><tr><th scope="col">Debt type</th><th scope="col">Q3 2025</th><th scope="col">Q3 2026</th></tr></thead>
          <tbody>{flows.map(r => <tr key={r.name}><th scope="row">{r.name}</th><td>{percent(r.first)}</td><td>{percent(r.second)}</td></tr>)}</tbody>
        </table>
      </div>

      <h3>Why do the two delinquency figures move differently?</h3>
      <p>The 5.0% figure counts all debt that is currently late, including older troubled balances, and the comparison is with the previous quarter. The 2.64% figure counts balances newly becoming seriously late, compared with the same quarter of 2025. One can rise while the other falls, so quoting either alone gives an incomplete picture.</p>
      <p>Over the latest quarter, the New York Fed describes serious-delinquency flows as slightly better for credit cards and student loans, flat for auto loans and HELOCs, and worse for mortgages, though still modest by historical standards. Early delinquency ticked up for auto loans and mortgages and improved slightly for cards. Bank filings tell a similar story: see the Fed&apos;s <Link href="/blog/credit-card-delinquency-rate-q3-2026-fed">credit card delinquency rate for Q3 2026</Link>. Separately, 10.9% of student loan balances were 90 or more days past due, up from 10.6%.</p>
      <p>Donghoon Lee, an Economic Research Advisor at the New York Fed, said housing delinquency flows have crept up while &quot;the overall credit quality of these loans remains strong.&quot;</p>

      <h2>What happened to new borrowing and credit limits?</h2>
      <p><strong>Originations</strong> are newly opened loans as they appear on credit reports. A <strong>credit limit</strong> is the most a revolving account allows you to borrow, so a higher limit is available credit rather than debt already owed.</p>
      <div className="overflow-x-auto">
        <table className="text-sm [&_td]:!px-1 [&_th]:!px-1 [&_td]:![overflow-wrap:normal] [&_th]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![word-break:normal]">
          <thead><tr><th scope="col">Q3 2026 measure</th><th scope="col">Reported figure</th></tr></thead>
          <tbody>
            <tr><th scope="row">New mortgages, including refinances</th><td>$595 billion</td></tr>
            <tr><th scope="row">New auto loans and leases</th><td>$208 billion</td></tr>
            <tr><th scope="row">Increase in credit card limits</th><td>$115 billion (2.1%)</td></tr>
            <tr><th scope="row">Increase in HELOC limits</th><td>$31 billion (2.9%)</td></tr>
            <tr><th scope="row">Consumers with a new bankruptcy notation</th><td>About 135,000, slightly fewer</td></tr>
            <tr><th scope="row">Consumers with a new foreclosure</th><td>About 62,000, an increase</td></tr>
          </tbody>
        </table>
      </div>
      <p>Credit scores on new mortgages slipped at the lower end: the 25th percentile fell six points and the 10th percentile fell three. The share of consumers with a third-party collection account held steady at 4.9%.</p>

      <h2>What does a balance cost your household?</h2>
      <p>National totals do not show your monthly cost. The rates below are assumptions, not figures from the report. For example, a $5,000 card balance at a 22% APR accrues roughly $91.67 of interest in a month. Next, consider a $40,000 HELOC balance at 8%: interest alone is about $266.67 a month, and one extra percentage point adds about $33.33. Daily accrual, fees and your agreement can change the billed amount. See <Link href="/blog/heloc-payment-rate-increase">how a HELOC payment rises with rates</Link>.</p>

      <h2>What should you check this week?</h2>
      <ul>
        <li><strong>Cash flow:</strong> list every required payment and due date in the <Link href="/calculators/budget">budget calculator</Link>.</li>
        <li><strong>Cards:</strong> enter your own balance and APR in the <Link href="/calculators/credit-card">credit card calculator</Link>, then compare a larger fixed payment.</li>
        <li><strong>Several debts:</strong> compare payoff orders with the <Link href="/calculators/debt-payoff">debt payoff calculator</Link>.</li>
        <li><strong>HELOC:</strong> test a higher balance and rate in the <Link href="/calculators/heloc">HELOC calculator</Link>.</li>
        <li><strong>Car loan:</strong> check the total cost of a new term in the <Link href="/calculators/auto-loan">auto loan calculator</Link> before signing.</li>
        <li><strong>New credit:</strong> measure payments against income with the <Link href="/calculators/dti">debt-to-income calculator</Link>.</li>
        <li><strong>Missed payment risk:</strong> call the lender before the due date to ask about hardship options. If a report shows an error, follow our <Link href="/blog/dispute-credit-report-errors">credit report dispute guide</Link>.</li>
      </ul>

      <h2>How does this fit with the December Fed meeting?</h2>
      <p>The Federal Open Market Committee is <a href="https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm">scheduled to meet December 8 and 9</a>. The debt report describes borrowing through September and does not say what the Committee will decide. If you carry variable-rate debt, you can still prepare for different outcomes with our <Link href="/blog/fed-december-2026-decision-heloc-cards-cds">December 9 Fed decision guide</Link>.</p>
      <p>For a longer view, the Fed&apos;s 2025 Survey of Consumer Finances found 19.6% of families late on a loan payment; see our <Link href="/blog/fed-survey-consumer-finances-2025-late-payments">Survey of Consumer Finances guide</Link>. The Fed&apos;s own Financial Accounts later showed household debt growing at a 3.9% annual rate in the third quarter while net worth fell; see our <Link href="/blog/household-net-worth-q3-2026-fed-z1">Q3 2026 household net worth guide</Link>.</p>
    </ReviewedGuide>
  );
}
