import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/retail-sales-november-2026-fed-spending';
const url = `https://usfinnexus.com${path}`;
const title = 'Retail Sales November 2026: Flat Month, Up 6.2% on the Year';
const description = 'US retail sales were flat at $748.7 billion in November 2026 but up 6.2% from a year earlier. See which stores gained, why gas fell and what the Fed watches.';
const image = '/images/retail-sales-november-2026-fed-spending.webp';
const alt = 'Bar chart of the month-over-month change in US retail sales by store type in November 2026, from the Census Bureau advance report';
const censusPdf = 'https://www.census.gov/retail/marts/www/marts_current.pdf';
const censusPage = 'https://www.census.gov/retail/index.html';
const blsCpi = 'https://www.bls.gov/cpi/';
const fomcStatement = 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: '2026-12-16', modifiedTime: '2026-12-16', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['What were US retail sales in November 2026?', 'The Census Bureau’s advance estimate put retail and food services sales at $748.7 billion in November 2026, seasonally adjusted. That was virtually unchanged from October and 6.2% higher than November 2025. The Census Bureau says the monthly change is not statistically different from zero.'],
  ['Why were retail sales flat in November 2026?', 'Sales at gasoline stations fell 5.3% from October, and receipts at auto dealers and general merchandise stores were about unchanged. Most other store types grew, including clothing (1.8%), electronics and appliances (1.1%), online retailers (0.9%) and restaurants and bars (0.8%). Leaving out gas stations, sales rose 0.5%.'],
  ['Are retail sales adjusted for inflation?', 'No. The Census figures are adjusted for seasonal swings and holiday and trading-day differences, but not for price changes. A rise in sales can come from higher prices as well as from buying more. For comparison, the consumer price index was 3.7% higher in November 2026 than a year earlier, before seasonal adjustment.'],
  ['When is the next retail sales report?', 'The Census Bureau has scheduled the December 2026 advance retail sales report for January 15, 2027, at 8:30 a.m. Eastern time. The November figures will also be revised then, so today’s advance numbers can change.'],
];

// U.S. Census Bureau, Advance Monthly Retail Trade Survey, December 16, 2026 (release CB26-203), Table 1.
// Seasonally adjusted sales, millions of dollars: November 2026 (advance), October 2026 (preliminary), November 2025 (revised).
const categories: { name: string; nov: number; oct: number; yearAgo: number }[] = [
  { name: 'Sporting & hobby', nov: 8971, oct: 8800, yearAgo: 8111 },
  { name: 'Clothing', nov: 26879, oct: 26402, yearAgo: 25660 },
  { name: 'Electronics', nov: 7906, oct: 7820, yearAgo: 7266 },
  { name: 'Health & care', nov: 40807, oct: 40399, yearAgo: 39796 },
  { name: 'Online (nonstore)', nov: 128923, oct: 127755, yearAgo: 115374 },
  { name: 'Restaurants & bars', nov: 94059, oct: 93301, yearAgo: 87242 },
  { name: 'Grocery & food', nov: 85857, oct: 85325, yearAgo: 84034 },
  { name: 'Furniture', nov: 10770, oct: 10721, yearAgo: 10402 },
  { name: 'Misc. stores', nov: 16009, oct: 15961, yearAgo: 14788 },
  { name: 'General merch.', nov: 81852, oct: 81825, yearAgo: 79048 },
  { name: 'Autos & parts', nov: 137693, oct: 137724, yearAgo: 136508 },
  { name: 'Building & garden', nov: 44345, oct: 44399, yearAgo: 42362 },
  { name: 'Gas stations', nov: 64667, oct: 68261, yearAgo: 54115 },
];
// Headline aggregates from the same table. The control group is derived by USFinNexus:
// total excluding autos and gas, minus building materials and food services.
const headline: { name: string; nov: number; oct: number; yearAgo: number }[] = [
  { name: 'Total', nov: 748738, oct: 748693, yearAgo: 704706 },
  { name: 'Ex autos', nov: 611045, oct: 610969, yearAgo: 568198 },
  { name: 'Ex gas', nov: 684071, oct: 680432, yearAgo: 650591 },
  { name: 'Ex autos & gas', nov: 546378, oct: 542708, yearAgo: 514083 },
  { name: 'Control group*', nov: 407974, oct: 405008, yearAgo: 384479 },
];
const pct = (a: number, b: number) => (a / b - 1) * 100;
const fmt = (v: number) => {
  const r = Math.round(v * 10) / 10;
  return (r > 0 ? '+' : r < 0 ? '−' : '') + Math.abs(r).toFixed(1);
};
const blue = '#2a78d6';
const orange = '#eb6834';

function MonthChart() {
  const left = 230;
  const scale = 44;
  const zero = left + 5.3 * scale + 10;
  const rowH = 40;
  const top = 10;
  const height = top + categories.length * rowH + 40;
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Change in retail sales from October to November 2026, by store type (%)</figcaption>
      <p className="mt-2 flex flex-wrap gap-4 text-sm">
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: blue }} />Sales rose</span>
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: orange }} />Sales fell</span>
      </p>
      <svg viewBox={`0 0 640 ${height}`} role="img" aria-label={`Monthly change in seasonally adjusted retail sales, November 2026. ${categories.map(c => `${c.name}: ${fmt(pct(c.nov, c.oct))} percent`).join('. ')}.`} className="mt-2 h-auto w-full">
        {[-5, -4, -3, -2, -1, 0, 1, 2].map(v => (
          <g key={v}>
            <line x1={zero + v * scale} x2={zero + v * scale} y1={top} y2={height - 32} stroke={v === 0 ? '#0f172a' : '#e2e8f0'} strokeWidth={v === 0 ? 2 : 1} />
            {v % 2 === 0 ? <text x={zero + v * scale} y={height - 8} textAnchor="middle" fontSize="20" fill="#475569">{v > 0 ? `+${v}` : v < 0 ? `−${-v}` : '0'}%</text> : null}
          </g>
        ))}
        {categories.map((c, i) => {
          const v = Math.round(pct(c.nov, c.oct) * 10) / 10;
          const y = top + i * rowH + 8;
          const w = Math.abs(v) * scale;
          const label = `${c.name}: ${fmt(v)}% (from $${(c.oct / 1000).toFixed(1)}B to $${(c.nov / 1000).toFixed(1)}B)`;
          let mark = null;
          if (v > 0) mark = <path d={`M${zero} ${y}H${zero + w - 4}q4 0 4 4v16q0 4-4 4H${zero}Z`} fill={blue}><title>{label}</title></path>;
          if (v < 0) mark = <path d={`M${zero} ${y}H${zero - w + 4}q-4 0-4 4v16q0 4 4 4H${zero}Z`} fill={orange}><title>{label}</title></path>;
          return (
            <g key={c.name}>
              <text x={left - 10} y={y + 19} textAnchor="end" fontSize="21" fontWeight="600" fill="#0f172a">{c.name}</text>
              {mark}
              <text x={v > 0 ? zero + w + 8 : zero + 8} y={y + 19} fontSize="20" fontWeight="700" fill="#0f172a">{fmt(v)}%</text>
            </g>
          );
        })}
      </svg>
      <p className="text-sm text-slate-600">Source: U.S. Census Bureau, Advance Monthly Retail Trade Survey, released December 16, 2026, Table 1. Seasonally adjusted, not adjusted for price changes. November figures are advance estimates and will be revised.</p>
    </figure>
  );
}

const narrowTable = 'text-sm [&_td]:!px-1 [&_th]:!px-1 [&_td]:![overflow-wrap:normal] [&_th]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![word-break:normal]';

export default function Page() {
  return (
    <ReviewedGuide
      title="Retail Sales November 2026: What the Census Report Shows"
      description={description}
      path={path}
      published="2026-12-16"
      modified="2026-12-16"
      image={image}
      alt={alt}
      answer={<>US <strong>retail and food services sales were $748.7 billion in November 2026</strong>, virtually unchanged from October but <strong>6.2% higher than a year earlier</strong>, according to the Census Bureau&apos;s advance report released December 16. A <strong>5.3% drop in sales at gas stations</strong> held the total down. Leaving out autos and gas, sales rose 0.7%, with gains at clothing, electronics, online and restaurant businesses. October was revised up to a 0.3% gain.</>}
      faqs={faqs}
    >
      <h2>What is the advance retail sales report?</h2>
      <p>The <strong>Advance Monthly Retail Trade Survey</strong> is the Census Bureau&apos;s first estimate of how much US stores, online sellers and restaurants took in during the previous month. It is built from a sample of about 4,800 firms and published around the middle of each month. Economists and the Federal Reserve watch it because <strong>consumer spending</strong> is the largest part of the US economy, and retail receipts are one of the earliest monthly reads on it.</p>
      <p>Two details matter when you read the numbers. First, the figures are <strong>seasonally adjusted</strong>: they strip out normal holiday patterns, so a flat November does not mean stores were as quiet as in October. Second, they are <strong>nominal</strong>, meaning they are in current dollars and are not adjusted for price changes. The full tables are in the <a href={censusPdf}>December 16, 2026 release (PDF)</a>, linked from the <a href={censusPage}>Census retail page</a>.</p>

      <h2>How much did retail sales change in November 2026?</h2>
      <p>Total sales were <strong>$748.7 billion</strong>, almost exactly the same as October&apos;s revised $748.7 billion. The Census Bureau marks the change as not statistically significant: its 90% confidence range of plus or minus 0.4% includes zero. Compared with November 2025, sales were up <strong>6.2%</strong>, and the three months from September to November were 6.6% above the same period a year earlier. October&apos;s monthly gain was revised from 0.2% to 0.3%.</p>
      <div className="overflow-x-auto">
        <table className={narrowTable}>
          <thead><tr><th scope="col">Measure</th><th scope="col">Nov ($B)</th><th scope="col">Month %</th><th scope="col">Year %</th></tr></thead>
          <tbody>{headline.map(h => <tr key={h.name}><th scope="row">{h.name}</th><td>{(h.nov / 1000).toFixed(1)}</td><td>{fmt(pct(h.nov, h.oct))}</td><td>{fmt(pct(h.nov, h.yearAgo))}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="text-sm">*The <strong>control group</strong> leaves out autos, gas stations, building materials and restaurants. Census does not publish it in this release; USFinNexus calculated it from Table 1. Economists use it because it feeds more directly into the government&apos;s estimate of consumer spending on goods.</p>

      <h2>Which stores gained and which lost in November?</h2>
      <p>The flat headline hides a split. Most store types sold more than in October, but the two biggest categories, auto dealers and general merchandise stores such as warehouse clubs and department stores, were about unchanged, and gas stations fell sharply. The chart shows the monthly change for each group.</p>
      <MonthChart />
      <div className="overflow-x-auto">
        <table className={narrowTable}>
          <thead><tr><th scope="col">Store type</th><th scope="col">Month %</th><th scope="col">Year %</th></tr></thead>
          <tbody>{categories.map(c => <tr key={c.name}><th scope="row">{c.name}</th><td>{fmt(pct(c.nov, c.oct))}</td><td>{fmt(pct(c.nov, c.yearAgo))}</td></tr>)}</tbody>
        </table>
      </div>
      <p>The table holds the same data as the chart, plus the change from November 2025. Holiday-type categories did well on the month: <strong>clothing rose 1.8%</strong>, sporting goods and hobby stores 1.9%, and electronics and appliance stores 1.1%. <strong>Online and other nonstore retailers</strong> gained 0.9% and are up 11.7% on the year, the fastest annual growth of any group except gas stations. Restaurants and bars, a common gauge of spending people can easily cut, rose 0.8%.</p>

      <h3>Why did gas station sales fall 5.3%?</h3>
      <p>Gas station receipts dropped from $68.3 billion in October to <strong>$64.7 billion</strong> in November. Because the data are in dollars, cheaper fuel lowers sales even when people buy the same amount. The BLS gasoline price index fell 8.6% from October to November, seasonally adjusted, which helps explain why station receipts fell. The Census figures measure sales at those businesses, including purchases other than fuel, and cannot tell us how many gallons drivers bought. Station receipts are still 19.5% above a year earlier, the largest annual rise of any category, and the gasoline index itself was 22.2% higher than in November 2025, before seasonal adjustment. For a household, a month of lower pump spending frees cash that may show up in other categories.</p>

      <h2>Are Americans really spending more after inflation?</h2>
      <p>The retail report measures dollars received. Estimating real spending requires prices matched to the goods and services in the spending measure. The Bureau of Labor Statistics <a href={blsCpi}>consumer price index</a> was <strong>3.7% higher in November 2026</strong> than a year earlier, before seasonal adjustment, but its basket includes categories such as rent that the retail survey excludes. The gap between the two headline percentages cannot tell you how much the volume of retail purchases changed.</p>
      <p>Many news reports on November spending also cite the CNBC/NRF Retail Monitor, a private measure based on card and bank transaction data that came out earlier in December. It uses different methods and definitions, so its growth rates and dollar totals do not match the Census figures. When you compare numbers, check which source is quoted. Census also reports unadjusted dollars in the same table, and those differ from the seasonally adjusted totals used here.</p>

      <h2>Why does the Federal Reserve watch retail sales?</h2>
      <p>The Fed sets interest rates to keep inflation near 2% while supporting jobs. Strong spending can keep pressure on prices, and weak spending can signal a slowing economy. In its <a href={fomcStatement}>December 9, 2026 statement</a>, the Federal Open Market Committee said domestic spending &quot;has been resilient&quot; as it raised its target range to 4% to 4.25%. November&apos;s report adds one more data point; it does not by itself decide the next move. The Fed&apos;s own <Link href="/blog/industrial-production-november-2026-fed-g17">November industrial production report</Link> showed factory output slipping 0.2% in the same month. For what the hike means for your loans and savings, read our <Link href="/blog/fed-december-2026-decision-heloc-cards-cds">December 2026 Fed decision guide</Link> and the <Link href="/blog/fed-dot-plot-december-2026-rate-projections">December dot plot guide</Link>. This article reports past data and does not forecast rates or markets.</p>

      <h2>What should your household check after a big shopping month?</h2>
      <p>Compare what actually left your accounts with what is already committed for January. A lower fuel bill can free up cash, but pending card charges, payments due after the holidays and refunds that have yet to post can change how much of that cash you can use. Start with bills due before your next paycheck, then look at the remaining card balance.</p>
      <ul>
        <li><strong>Card balances:</strong> plan a payoff date for holiday charges in the <Link href="/calculators/credit-card">credit card payoff calculator</Link>.</li>
        <li><strong>Pay-in-four plans:</strong> list every installment date; our <Link href="/blog/buy-now-pay-later-holiday-budget">buy now, pay later holiday guide</Link> shows how.</li>
        <li><strong>Monthly budget:</strong> rebuild January spending around actual bills in the <Link href="/calculators/budget">budget calculator</Link>.</li>
        <li><strong>Several debts:</strong> compare payoff orders with the <Link href="/calculators/debt-payoff">debt payoff calculator</Link>.</li>
        <li><strong>Big purchases:</strong> if a car is on the list, price the loan first in the <Link href="/calculators/auto-loan">auto loan calculator</Link>.</li>
        <li><strong>Prices:</strong> see which costs rose most in our <Link href="/blog/november-2026-cpi-household-budget">November 2026 CPI guide</Link>.</li>
      </ul>

      <h3>Compare three payoff timelines for the same holiday purchases</h3>
      <p>Suppose you carry $1,200 in holiday purchases into January at a hypothetical 22% annual percentage rate. The table assumes a fixed rate, equal end-of-month payments, interest estimated at the annual rate divided by 12, and zero fees or new purchases. Payments and total interest are rounded separately. Your card issuer&apos;s daily balance and billing dates can change the actual interest charge.</p>
      <div className="overflow-x-auto">
        <table>
          <caption>Estimated monthly payment and total interest on a $1,200 balance</caption>
          <thead><tr><th scope="col">Payoff term</th><th scope="col">Monthly payment</th><th scope="col">Total interest</th></tr></thead>
          <tbody>
            <tr><th scope="row">3 months</th><td>$414.76</td><td>$44.27</td></tr>
            <tr><th scope="row">6 months</th><td>$213.03</td><td>$78.17</td></tr>
            <tr><th scope="row">12 months</th><td>$112.31</td><td>$147.76</td></tr>
          </tbody>
        </table>
      </div>
      <p>The six-month plan costs about $34 more in interest than the three-month plan and calls for about $202 less per month. If that lower payment leaves enough for rent, groceries and all other required payments, it may be easier to sustain. Use the balance and APR from your own statement when running the calculation. Check whether a promotional rate ends during your chosen payoff period.</p>
      <p>Review your holiday spending by purchase date to see where you went over budget, then review it by payment date to plan January cash flow. A December purchase with January and February installments belongs in both views. Count the purchase once in your spending total and enter each installment only in the cash-flow month when it is due.</p>

      <h2>Where can you read the full report?</h2>
      <p>All retail figures here come from the U.S. Census Bureau&apos;s <a href={censusPdf}>Advance Monthly Sales for Retail and Food Services, November 2026</a> (release CB26-203, December 16, 2026), Tables 1 and 2. Percentage changes are calculated from the seasonally adjusted dollar figures in Table 1 and match the Census published rates. The inflation comparison uses the BLS all-items CPI for urban consumers, not seasonally adjusted, and the gasoline figures use the BLS gasoline (all types) index, and the Fed quotation comes from the FOMC statement of December 9, 2026. The December report is due January 15, 2027, when November will be revised. This article is general information, not financial or investment advice.</p>
    </ReviewedGuide>
  );
}
