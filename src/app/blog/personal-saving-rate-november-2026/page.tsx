import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/personal-saving-rate-november-2026';
const url = `https://usfinnexus.com${path}`;
const title = 'Personal Saving Rate November 2026: 4.2%, and Who Saves';
const description = 'The US personal saving rate was 4.2% in November 2026, down from a revised 4.3%. See what counts, who actually saves, and how to work out your own rate.';
const image = '/images/personal-saving-rate-november-2026.webp';
const alt = 'Bar chart of the US personal saving rate by month, from 4.9 percent in November 2025 to 4.2 percent in November 2026, with a high of 5.6 percent in January and a low of 3.7 percent in September';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: '2026-12-23', modifiedTime: '2026-12-23', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['What was the US personal saving rate in November 2026?', 'It was 4.2% of after-tax income, according to the Bureau of Economic Analysis release of December 23, 2026. October was revised up to 4.3% from the 4.1% first reported, so the rate slipped in November.'],
  ['Does the personal saving rate include 401(k) contributions?', 'Yes. Money you put into a 401(k) or IRA is not spending, so it stays in saving. Employer retirement contributions are counted in personal income as well. Gains in the value of the account are not counted.'],
  ['Is a 4.2% saving rate good for a household?', 'It is a national accounting result, not a household target. It blends people who save a large share of income with people who spend more than they bring in. Your bills, emergency fund and retirement date are better guides.'],
  ['When is the next personal saving rate released?', 'The Bureau of Economic Analysis has scheduled the December 2026 figure for January 28, 2027, at 8:30 a.m. Eastern. That release can also revise earlier months.'],
];

// BEA NIPA Table 2.6, line 35: personal saving as a percentage of disposable personal income, December 23, 2026 release.
const monthly: [string, number][] = [
  ['Nov 2025', 4.9], ['Dec 2025', 5.0], ['Jan 2026', 5.6], ['Feb 2026', 5.3], ['Mar 2026', 5.1], ['Apr 2026', 4.4], ['May 2026', 4.3],
  ['Jun 2026', 4.2], ['Jul 2026', 4.5], ['Aug 2026', 4.0], ['Sep 2026', 3.7], ['Oct 2026', 4.3], ['Nov 2026', 4.2],
];

// BEA/BLS joint distribution summary file, "savings rates" sheet, 2023. Personal saving as % of disposable income.
const groups: [string, number][] = [
  ['Lowest fifth', -80.1],
  ['Second fifth', -31.5],
  ['Middle fifth', -18.6],
  ['Fourth fifth', -4.3],
  ['Highest fifth', 35.1],
];

const BLUE = '#2a78d6';
const ORANGE = '#eb6834';
const minus = (v: number) => (v < 0 ? `\u2212${Math.abs(v).toFixed(1)}%` : `${v.toFixed(1)}%`);
const tableClass = 'text-sm [&_td]:!px-1 [&_th]:!px-1 [&_td]:![overflow-wrap:normal] [&_th]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![word-break:normal]';

function Legend({ items }: { items: [string, string] }) {
  return (
    <p className="mt-2 flex flex-wrap gap-4 text-sm">
      {items.map((t, i) => <span key={t}><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: i ? ORANGE : BLUE }} />{t}</span>)}
    </p>
  );
}

function MonthlyChart() {
  const base = 226;
  const scale = 34;
  const step = 27.6;
  const labeled = ['Nov 2025', 'Jan 2026', 'Sep 2026', 'Nov 2026'];
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">US personal saving rate by month (% of after-tax income)</figcaption>
      <Legend items={['Earlier months', 'November 2026']} />
      <svg viewBox="0 0 390 264" role="img" aria-label="The personal saving rate was 4.9 percent in November 2025, peaked at 5.6 percent in January 2026, fell to 3.7 percent in September, and was 4.3 percent in October and 4.2 percent in November 2026." className="mt-3 h-auto w-full max-w-xl">
        {[0, 2, 4, 6].map(v => <g key={v}><line x1="28" x2="390" y1={base - v * scale} y2={base - v * scale} stroke={v ? '#e2e8f0' : '#475569'} /><text x="22" y={base - v * scale + 4} textAnchor="end" fontSize="12" fill="#475569">{v}%</text></g>)}
        {monthly.map(([m, v], i) => {
          const x = 31 + i * step;
          const y = base - v * scale;
          return (
            <g key={m}>
              <path d={`M${x} ${base}V${y + 4}q0-4 4-4h14q4 0 4 4V${base}Z`} fill={i === monthly.length - 1 ? ORANGE : BLUE}><title>{`${m}: ${v.toFixed(1)}%`}</title></path>
              {labeled.includes(m) && <text x={x + 11} y={y - 6} textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">{v.toFixed(1)}</text>}
              <text x={x + 11} y={base + 16} textAnchor="middle" fontSize="12" fill="#0f172a">{m[0]}</text>
            </g>
          );
        })}
        <text x="31" y={base + 34} fontSize="12" fill="#475569">2025</text>
        <text x={31 + 2 * step} y={base + 34} fontSize="12" fill="#475569">2026</text>
      </svg>
      <p className="mt-2 text-sm text-slate-600">Source: US Bureau of Economic Analysis, December 23, 2026 release. Seasonally adjusted. Bars start at zero.</p>
    </figure>
  );
}

function GroupChart() {
  const scale = 3.1;
  const zero = 256;
  const rowH = 46;
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Saving rate by income group, 2023 (% of after-tax income)</figcaption>
      <Legend items={['Saved', 'Spent more than income']} />
      <svg viewBox="0 0 390 250" role="img" aria-label="Personal saving rate by household income group in 2023: lowest fifth minus 80.1 percent, second fifth minus 31.5, middle fifth minus 18.6, fourth fifth minus 4.3, highest fifth plus 35.1." className="mt-3 h-auto w-full max-w-xl">
        {groups.map(([name, v], i) => {
          const y = i * rowH;
          const w = Math.abs(v) * scale;
          return (
            <g key={name}>
              <text x="0" y={y + 14} fontSize="14" fill="#0f172a"><tspan fontWeight="700">{name}</tspan>{`: ${minus(v)}`}</text>
              <rect x={v >= 0 ? zero : zero - w} y={y + 21} width={w} height="18" rx="4" fill={v >= 0 ? BLUE : ORANGE}><title>{`${name}: ${minus(v)}`}</title></rect>
            </g>
          );
        })}
        <line x1={zero} x2={zero} y1="18" y2="232" stroke="#475569" strokeWidth="1.5" />
        <text x={zero} y="247" textAnchor="middle" fontSize="12" fill="#475569">0%</text>
      </svg>
      <p className="mt-2 text-sm text-slate-600">Source: BEA and Bureau of Labor Statistics research estimates, 2023, the latest year available. Groups rank households by after-tax income adjusted for household size. Bars start at zero.</p>
    </figure>
  );
}

export default function Page() {
  return (
    <ReviewedGuide
      title="US Personal Saving Rate Was 4.2% in November 2026: Who Is Really Saving?"
      description={description}
      path={path}
      published="2026-12-23"
      modified="2026-12-23"
      image={image}
      alt={alt}
      answer={<>The US personal saving rate was <strong>4.2% in November 2026</strong>, down from a revised <strong>4.3% in October</strong> and 4.9% a year earlier. It means Americans as a group kept about $4.20 of every $100 of after-tax income. The average hides a wide split: in the latest official breakdown, for 2023, only the highest-income fifth of households saved as a group.</>}
      faqs={faqs}
    >
      <p>The monthly figures come from the <a href="https://www.bea.gov/news/2026/personal-income-and-outlays-november-2026">Personal Income and Outlays report</a> that the Bureau of Economic Analysis (BEA) released on December 23, 2026, and its data tables.</p>

      <h2>Did the saving rate rise or fall in November?</h2>
      <p>It fell slightly. Some search summaries still show October at the 4.1% that BEA <a href="https://www.bea.gov/news/2026/personal-income-and-outlays-october-2026">first reported</a>, which makes 4.2% look like an increase. The new report revised July through October, and <a href="https://www.bea.gov/data/income-saving/personal-saving-rate">October is now 4.3%</a>.</p>
      <MonthlyChart />
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Month</th><th scope="col">Personal saving rate</th></tr></thead>
          <tbody>{monthly.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1].toFixed(1)}%</td></tr>)}</tbody>
        </table>
      </div>
      <p>September&apos;s 3.7% was the lowest since October 2022, when the rate was 3.6%. October also had help from a one-time item: BEA says that month included <Link href="/blog/medicare-part-b-90-rebate-october-2026">Medicare premium rebate payments</Link>, which dropped out in November.</p>

      <h2>What is the personal saving rate?</h2>
      <p><strong>The personal saving rate</strong> is personal saving divided by disposable personal income. <strong>Disposable personal income</strong> is income after personal taxes. <strong>Personal saving</strong> is what remains after <strong>personal outlays</strong>, which BEA defines as consumer spending, personal interest payments and transfers such as donations.</p>
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <caption>Where each $100 of after-tax income went, November 2026</caption>
          <thead><tr><th scope="col">Use</th><th scope="col">Amount</th></tr></thead>
          <tbody>
            <tr><th scope="row">Consumer spending</th><td>$92.05</td></tr>
            <tr><th scope="row">Interest, not counting mortgages</th><td>$2.48</td></tr>
            <tr><th scope="row">Transfers to others</th><td>$1.25</td></tr>
            <tr><th scope="row">Left over as saving</th><td>$4.22</td></tr>
          </tbody>
        </table>
      </div>
      <p>We calculated these amounts from the BEA totals. In dollars, personal saving ran at an annual pace of $1.04 trillion. Spread over the whole population, children included, that is about $3,020 per person a year, or roughly $250 a month.</p>

      <h2>Why is the saving rate so low?</h2>
      <p>Spending has been growing faster than income. From November 2025 to November 2026, after-tax income rose 5.5% and outlays rose 6.3%, before adjusting for inflation. Prices rose 3.8% over the same period on BEA&apos;s <Link href="/blog/october-2026-pce-inflation-household-budget">PCE price index</Link>, so part of that extra spending bought no extra goods.</p>
      <p>The report does not say how much of the drop comes from strained budgets and how much from confident shoppers. Both can lower the rate. Someone who sells shares at a profit and spends the money also pulls it down, because the spending counts and the gain does not.</p>

      <h2>If the average is 4.2%, why do so many people save nothing?</h2>
      <p>The rate adds up everyone&apos;s dollars, so high earners weigh the most. BEA and the Bureau of Labor Statistics publish a separate <a href="https://www.bea.gov/data/special-topics/distribution-of-personal-income">research estimate of saving by income group</a>. For 2023, four of the five groups spent more than their income.</p>
      <GroupChart />
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Household income group</th><th scope="col">Saving rate, 2023</th></tr></thead>
          <tbody>{groups.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{minus(r[1])}</td></tr>)}</tbody>
        </table>
      </div>
      <p>Read this chart with care. A rate of &minus;18.6% means outlays of about $119 for every $100 of after-tax income. The groups are sorted by one year of income, so a retiree living on past savings or a worker between jobs can land near the bottom while spending normally. BEA also counts some non-cash items, such as the rental value of a home you own. It calls this work an ongoing research project.</p>

      <h3>Do most Americans live paycheck to paycheck?</h3>
      <p>There is no single official definition of that phrase, so claims like &quot;60% of Americans&quot; depend on who asked and how. The Federal Reserve asks something more specific in its <a href="https://www.federalreserve.gov/publications/files/2025-report-economic-well-being-us-households-202605.pdf">2025 household survey</a>:</p>
      <ul>
        <li>41% of adults always or often had money left over at the end of the month.</li>
        <li>30% rarely or never did.</li>
        <li>55% had set aside enough for three months of expenses.</li>
        <li>Among adults with family income under $25,000, 19% always or often had money left. At $100,000 or more, it was 59%.</li>
      </ul>

      <h2>What counts as saving, and what does not?</h2>
      <p>This is where most confusion starts. The official measure is about income you did not spend, wherever it ended up. It is not the balance in savings accounts.</p>
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Item</th><th scope="col">In the official rate?</th></tr></thead>
          <tbody>
            <tr><th scope="row">Your 401(k) or IRA contribution</th><td>Yes. It is <a href="https://www.frbsf.org/research-and-insights/publications/doctor-econ/2005/08/401k-ira-national-savings-rate/">not an outlay</a></td></tr>
            <tr><th scope="row">Employer retirement match</th><td>Yes. It is part of <a href="https://www.bea.gov/sites/default/files/methodologies/nipa_primer.pdf">personal income</a></td></tr>
            <tr><th scope="row">Paying down loan principal</th><td>Yes, in effect. Principal is not on the list of outlays</td></tr>
            <tr><th scope="row">Credit card interest</th><td>No. It is an outlay and lowers saving</td></tr>
            <tr><th scope="row">Stock or home price gains</th><td>No. BEA <a href="https://www.bea.gov/help/faq/67">excludes capital gains</a></td></tr>
            <tr><th scope="row">Moving cash into a CD</th><td>No change. You are moving money already saved</td></tr>
          </tbody>
        </table>
      </div>

      <h2>How do you calculate your own savings rate?</h2>
      <p>Pick one method and use it every time. Whatever you add to savings must also be in income, or the percentage comes out too high. For example, consider a worker with $4,800 a month in take-home pay who puts $400 into a pre-tax 401(k), gets a $200 match, pays $250 of mortgage principal and moves $150 to savings.</p>
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <caption>One household, three savings rates (illustration)</caption>
          <thead><tr><th scope="col">Method</th><th scope="col">Saved</th><th scope="col">Income</th><th scope="col">Rate</th></tr></thead>
          <tbody>
            <tr><th scope="row">Cash only</th><td>$150</td><td>$4,800</td><td>3.1%</td></tr>
            <tr><th scope="row">Cash plus own 401(k)</th><td>$550</td><td>$5,200</td><td>10.6%</td></tr>
            <tr><th scope="row">Closest to official</th><td>$1,000</td><td>$5,400</td><td>18.5%</td></tr>
          </tbody>
        </table>
      </div>
      <p>The same person can truthfully claim about 3% or nearly 19%. That is why comparing your number with a stranger&apos;s, or with the national 4.2%, tells you little unless the method matches. The cash-only line is still worth watching, since a 401(k) is a poor place to find money for a car repair.</p>

      <h2>What should you do if your own rate is close to zero?</h2>
      <ul>
        <li><strong>Nothing is left at month end:</strong> list fixed bills first in the <Link href="/calculators/budget">budget calculator</Link>, then look for the one or two that could be renegotiated.</li>
        <li><strong>You carry card balances:</strong> interest is an outlay every month. See what it costs in the <Link href="/calculators/credit-card">credit card payoff calculator</Link>.</li>
        <li><strong>You have no cash cushion:</strong> start with one small bill, then build up. Our <Link href="/blog/emergency-fund-how-much-2026">emergency fund guide</Link> helps you size it.</li>
        <li><strong>Your employer offers a match:</strong> check whether you get all of it. An unclaimed match is pay you are leaving behind.</li>
        <li><strong>You are retired:</strong> a negative rate can be the plan working as intended. Check how long the money lasts with the <Link href="/calculators/retirement">retirement calculator</Link>.</li>
      </ul>

      <h2>How did we work out these figures?</h2>
      <p>Our methodology is simple arithmetic on published data. The monthly rates are BEA&apos;s own, from the December 23 release. For the $100 table, we divided each outlay by November disposable income of $24.59 trillion. For the per-person figure, we divided personal saving by BEA&apos;s population count of 343.3 million. The income-group rates are copied from the BEA and Bureau of Labor Statistics summary file for 2023. Monthly figures are seasonally adjusted and can be revised again.</p>

      <h2>What does this mean for the Fed and for rates?</h2>
      <p>BEA says the saving rate is followed as a clue to future consumer spending. A thin cushion can leave households more exposed if income slips, though one month&apos;s figure does not decide policy. The Federal Reserve <a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm">raised its target range to 4% to 4.25% on December 9</a>, before this report came out. Our <Link href="/blog/fed-december-2026-decision-heloc-cards-cds">December Fed decision guide</Link> covers what that changes for cards, HELOCs and CDs.</p>
    </ReviewedGuide>
  );
}
