import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/household-net-worth-q3-2026-fed-z1';
const url = `https://usfinnexus.com${path}`;
const title = 'Household Net Worth Q3 2026: Fed Says Wealth Fell $1.3T';
const description = 'US household net worth fell $1.3 trillion to $196.3 trillion in Q3 2026, the Fed’s Z.1 report shows. See what dropped, what grew and what to check at home.';
const image = '/images/household-net-worth-q3-2026-fed-z1.webp';
const alt = 'Bar chart comparing household stocks, real estate, deposits, bonds and liabilities in the second and third quarters of 2026, from the Federal Reserve Z.1 report';
const z1Page = 'https://www.federalreserve.gov/releases/z1/';
const z1Pdf = 'https://www.federalreserve.gov/releases/z1/current/z1.pdf';
const fredSeries = 'https://fred.stlouisfed.org/series/BOGZ1FL192090005Q';
const scfPdf = 'https://www.federalreserve.gov/publications/files/scf26.pdf';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: '2026-12-15', modifiedTime: '2026-12-19', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['How much is US household net worth in 2026?', 'The Federal Reserve’s Financial Accounts (Z.1) put the net worth of households and nonprofit organizations at $196.3 trillion at the end of September 2026. That was $1.3 trillion lower than at the end of June, but about $15.6 trillion higher than a year earlier. A separate households-only series on FRED, which leaves out nonprofits, shows about $186.0 trillion.'],
  ['Why did household net worth fall in the third quarter of 2026?', 'The Fed said the drop reflected lower values of directly and indirectly held stocks and debt securities. Stock holdings fell by about $1.0 trillion and bond holdings by about $0.4 trillion, while deposits and real estate were little changed and liabilities rose by about $0.2 trillion.'],
  ['Does a fall in national net worth mean my own wealth fell?', 'Not necessarily. The Z.1 figure is a national total. The Fed notes that stocks are concentrated among higher-income households, so price swings do not hit every family the same way. A renter with savings in an insured bank account and no investments would see little direct change from a quarter like this one.'],
  ['When is the next Fed household net worth report?', 'The Fed says Financial Accounts data for the fourth quarter of 2026 will be published on Thursday, March 11, 2027, at 12:00 noon. Its Distributional Financial Accounts, which split wealth by income and wealth groups, were updated on December 18, 2026.'],
];

// Federal Reserve, Financial Accounts of the United States (Z.1), December 10, 2026.
// Tables S1M.b and S1M.e.b, households and nonprofit organizations, trillions of dollars, end of quarter, not seasonally adjusted.
const items = ['Stocks', 'Real estate', 'Liabilities', 'Deposits', 'Bonds'];
const q2 = [75.9, 54.2, 21.9, 14.8, 12.0];
const q3 = [74.9, 54.1, 22.1, 14.9, 11.6];
// Q3 minus Q2 from unrounded table values, billions of dollars (S1M.e.b lines 15, 4, 6, 24; S1M.b line 3).
const changeB = [-1004.8, -21.1, 226.4, 94.1, -435.0];
// Table S1M.b line 42, net worth, billions of dollars.
const netWorth: [string, number][] = [['Q3 2025', 180635.0], ['Q4 2025', 182473.7], ['Q1 2026', 183282.3], ['Q2 2026', 197591.5], ['Q3 2026', 196262.5]];
const blue = '#2a78d6';
const orange = '#eb6834';

function BalanceChart() {
  const left = 150;
  const scale = 5.6;
  const rowH = 70;
  const bar = (y: number, v: number, fill: string, label: string) => {
    const w = v * scale;
    return <path d={`M${left} ${y}H${left + w - 4}q4 0 4 4v12q0 4-4 4H${left}Z`} fill={fill}><title>{label}</title></path>;
  };
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Household balance sheet, Q2 vs Q3 2026 (trillions of dollars)</figcaption>
      <p className="mt-2 flex flex-wrap gap-4 text-sm">
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: orange }} />Q2 2026 (June 30)</span>
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: blue }} />Q3 2026 (Sept 30)</span>
      </p>
      <svg viewBox="0 0 640 400" role="img" aria-label="Household holdings in trillions of dollars. Stocks: 75.9 in Q2 and 74.9 in Q3. Real estate: 54.2 and 54.1. Liabilities: 21.9 and 22.1. Deposits: 14.8 and 14.9. Bonds: 12.0 and 11.6." className="mt-2 h-auto w-full">
        {[0, 20, 40, 60, 80].map(v => (
          <g key={v}>
            <line x1={left + v * scale} x2={left + v * scale} y1="10" y2="362" stroke={v === 0 ? '#0f172a' : '#e2e8f0'} strokeWidth={v === 0 ? 2 : 1} />
            <text x={left + v * scale} y="390" textAnchor="middle" fontSize="22" fill="#475569">${v}T</text>
          </g>
        ))}
        {items.map((name, i) => {
          const y = 18 + i * rowH;
          return (
            <g key={name}>
              <text x={left - 10} y={y + 30} textAnchor="end" fontSize="24" fontWeight="600" fill="#0f172a">{name}</text>
              {bar(y, q2[i], orange, `${name}, Q2 2026: $${q2[i].toFixed(1)} trillion`)}
              {bar(y + 22, q3[i], blue, `${name}, Q3 2026: $${q3[i].toFixed(1)} trillion`)}
              <text x={left + q2[i] * scale + 8} y={y + 16} fontSize="22" fill="#0f172a">{q2[i].toFixed(1)}</text>
              <text x={left + q3[i] * scale + 8} y={y + 38} fontSize="22" fontWeight="700" fill="#0f172a">{q3[i].toFixed(1)}</text>
            </g>
          );
        })}
      </svg>
      <p className="text-sm text-slate-600">Source: Federal Reserve, Financial Accounts of the United States (Z.1), December 10, 2026, tables S1M.b and S1M.e.b. Households and nonprofits; end of quarter, not seasonally adjusted. Stocks and bonds include holdings through mutual funds, pensions and life insurance.</p>
    </figure>
  );
}

const narrowTable = 'text-sm [&_td]:!px-1 [&_th]:!px-1 [&_td]:![overflow-wrap:normal] [&_th]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![word-break:normal]';

export default function Page() {
  return (
    <ReviewedGuide
      title="Household Net Worth Q3 2026: What the Fed’s Z.1 Report Shows"
      description={description}
      path={path}
      published="2026-12-15"
      modified="2026-12-19"
      image={image}
      alt={alt}
      answer={<>US <strong>household net worth fell by $1.3 trillion to $196.3 trillion</strong> in the third quarter of 2026, according to the Federal Reserve&apos;s <strong>Financial Accounts (Z.1)</strong> released December 10. The drop came mainly from <strong>lower stock values (about $1.0 trillion)</strong> and lower bond values, while deposits and real estate were little changed. Household debt grew at a 3.9% annual rate, slower than the 4.8% pace in the second quarter. Net worth is still about $15.6 trillion higher than a year earlier.</>}
      faqs={faqs}
    >
      <h2>What is the Fed&apos;s Z.1 report?</h2>
      <p>The <strong>Financial Accounts of the United States</strong>, known by its release code <strong>Z.1</strong>, is a quarterly Federal Reserve report that tracks who owns what in the US economy and who owes what. It covers households, businesses and governments. The household part is the most watched because it gives the official national estimate of <strong>household net worth</strong>: the value of everything households own, such as homes, stocks, bonds and bank deposits, minus what they owe, such as mortgages and credit card balances.</p>
      <p>Strictly, the Fed measures the <strong>households and nonprofit organizations</strong> sector. Nonprofits are a small share of it, so the Fed itself calls it the &quot;household sector.&quot; The December 10, 2026 report covers data through September 30, 2026. You can find it on the <a href={z1Page}>Z.1 release page</a>.</p>

      <h2>How much did household net worth fall in Q3 2026?</h2>
      <p>Net worth fell by <strong>$1.3 trillion</strong>, from $197.6 trillion at the end of June to <strong>$196.3 trillion</strong> at the end of September. That is a decline of about 0.7%. It followed an unusually large rise in the second quarter, so the level is still far above where it stood a year ago. The table below shows the last five quarters as published in this release; earlier quarters are revised from time to time.</p>
      <div className="overflow-x-auto">
        <table className={narrowTable}>
          <thead><tr><th scope="col">Quarter end</th><th scope="col">Net worth ($T)</th><th scope="col">Change ($T)</th></tr></thead>
          <tbody>{netWorth.map(([q, v], i) => {
            const d = i === 0 ? null : (v - netWorth[i - 1][1]) / 1000;
            return <tr key={q}><th scope="row">{q}</th><td>{(v / 1000).toFixed(1)}</td><td>{d === null ? '–' : (d > 0 ? '+' : '') + d.toFixed(1)}</td></tr>;
          })}</tbody>
        </table>
      </div>
      <h3>Why do some sites say $186 trillion instead of $196.3 trillion?</h3>
      <p>Both numbers come from the same Fed data, but they measure different groups. The <strong>$196.3 trillion</strong> headline in the Fed&apos;s release covers households <em>and</em> nonprofit organizations. The St. Louis Fed&apos;s <a href={fredSeries}>FRED series for households alone</a> strips out nonprofits and shows about <strong>$186.0 trillion</strong> ($185,996,211 million) for the same quarter. Both fell by roughly $1.3 trillion. When you compare articles or charts, check which series they use before reading anything into a $10 trillion gap.</p>
      <p>Another gauge, the ratio of net worth to <strong>disposable personal income</strong> (income after taxes), edged down to 8.11 from the record high reached in the second quarter. In plain terms, household wealth equals a little over eight years of after-tax income for the country as a whole.</p>

      <h2>What drove the decline in household wealth?</h2>
      <p>Changes in net worth come from two sources: <strong>transactions</strong>, such as buying assets or paying down loans, and <strong>revaluations</strong>, when the market price of something households already own goes up or down. In the third quarter, the Fed said the value of directly and indirectly held stocks fell by about $1.0 trillion, while deposits and real estate were little changed.</p>
      <BalanceChart />
      <div className="overflow-x-auto">
        <table className={narrowTable}>
          <thead><tr><th scope="col">$ trillions</th><th scope="col">Q2</th><th scope="col">Q3</th><th scope="col">Change</th></tr></thead>
          <tbody>{items.map((n, i) => <tr key={n}><th scope="row">{n}</th><td>{q2[i].toFixed(1)}</td><td>{q3[i].toFixed(1)}</td><td>{(changeB[i] > 0 ? '+' : '') + (changeB[i] / 1000).toFixed(2)}</td></tr>)}</tbody>
        </table>
      </div>
      <p>The table holds the same figures as the chart; the change column uses the Fed&apos;s unrounded figures, so it can differ slightly from subtracting the rounded columns. &quot;Stocks&quot; means equity shares at market value, held directly or through mutual funds, retirement plans and life insurance. &quot;Bonds&quot; means debt securities on the same basis. Real estate includes nonprofit property; owner-occupied homes alone were worth $49.8 trillion. Higher liabilities also reduce net worth, so the $0.2 trillion rise in what households owe added to the decline.</p>

      <h2>How fast is household debt growing?</h2>
      <p>Household debt grew at a <strong>seasonally adjusted annual rate of 3.9%</strong> in the third quarter, down from 4.8% in the second, and reached $21.6 trillion. The Fed said mortgage debt and nonmortgage consumer credit kept growing at a moderate pace while growth in other loans slowed. <strong>Home mortgages</strong> made up about $14.1 trillion of household debt and <strong>consumer credit</strong>, which covers credit cards, auto loans and student loans, about $5.2 trillion.</p>
      <p>The ratio of household debt to disposable income stayed at 0.89, which the Fed describes as near its lowest level since the late 1990s, leaving out the pandemic income effects of 2020 and 2021. That national figure says nothing about any one family&apos;s budget. For borrower-level detail on delinquencies, see our <Link href="/blog/household-debt-q3-2026-new-york-fed">New York Fed household debt guide</Link>, and for monthly card and auto balances see our <Link href="/blog/consumer-credit-october-2026-fed-g19">October consumer credit (G.19) guide</Link>.</p>

      <h2>Does the drop affect every household the same way?</h2>
      <p>No. The Fed points out that stocks are concentrated among higher-income households, so not all families feel changes in asset prices equally. Homeowners have most of their wealth in their house, renters often hold mostly deposits, and many younger workers hold stocks only through a 401(k). For example, consider a retirement account with $100,000 in stock funds: the 1.3% fall in the total value of household stock holdings between June and September would equal about $1,320 on that balance. Your own result depends on what you hold and when you bought it.</p>
      <p>A national total divided by the number of homes also says little about a typical family. The Fed&apos;s <a href={scfPdf}>2025 Survey of Consumer Finances</a> put <strong>median family net worth</strong> at $215,900, while the mean was $1,241,500, because a small group of very wealthy families pulls the average up. Our <Link href="/blog/fed-survey-consumer-finances-2025-late-payments">Survey of Consumer Finances guide</Link> covers those results.</p>
      <p>The Fed updated its <strong>Distributional Financial Accounts</strong>, which split wealth by income and wealth group, on December 18, 2026. They put the top 1% at 29.0% of household wealth and show the bottom half gaining slightly in the quarter; our guide to the <Link href="/blog/top-1-percent-wealth-share-q3-2026-fed">top 1% share of US wealth in Q3 2026</Link> has the full breakdown. This article reports past data only and does not predict where markets or home prices go next.</p>

      <h2>What should your household check now?</h2>
      <ul>
        <li><strong>Your own net worth:</strong> list what you own and owe at the end of each quarter, the same way the Fed does, and track the change.</li>
        <li><strong>Retirement savings:</strong> test different contribution levels and return assumptions in the <Link href="/calculators/retirement">retirement calculator</Link>.</li>
        <li><strong>Investments:</strong> see how a balance can grow over 10 or 20 years in the <Link href="/calculators/investment">investment calculator</Link>.</li>
        <li><strong>Debt load:</strong> measure your payments against income with the <Link href="/calculators/dti">debt-to-income calculator</Link>.</li>
        <li><strong>Paying debt down:</strong> compare payoff orders in the <Link href="/calculators/debt-payoff">debt payoff calculator</Link>.</li>
        <li><strong>Cash buffer:</strong> plan an emergency fund in the <Link href="/calculators/budget">budget calculator</Link>; insured deposits do not move with stock prices.</li>
        <li><strong>Home equity:</strong> before borrowing against your house, check costs in the <Link href="/calculators/heloc">HELOC calculator</Link>.</li>
      </ul>

      <h2>How does this connect to Fed policy?</h2>
      <p>The Z.1 report is a measure, not a policy decision. It came one day after the Federal Open Market Committee raised its target range to 4.00% to 4.25% on December 9. For what that move means for loans and savings, read our <Link href="/blog/fed-december-2026-decision-heloc-cards-cds">December 2026 Fed decision guide</Link> and our <Link href="/blog/fed-dot-plot-december-2026-rate-projections">December dot plot guide</Link>.</p>

      <h2>Where can you read the full report?</h2>
      <p>All figures in this article come from the Federal Reserve&apos;s <a href={z1Page}>Financial Accounts of the United States, Z.1</a>, released December 10, 2026, including the &quot;Recent Developments&quot; summary and tables S1M.b and S1M.e.b in the <a href={z1Pdf}>full PDF</a>. The households-only figure comes from the St. Louis Fed&apos;s FRED series BOGZ1FL192090005Q, and the median family figure from the Fed&apos;s 2025 Survey of Consumer Finances report. Fourth-quarter data are scheduled for March 11, 2027. This article is general information, not financial or investment advice.</p>
    </ReviewedGuide>
  );
}
