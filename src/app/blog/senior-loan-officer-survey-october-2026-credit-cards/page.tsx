import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/senior-loan-officer-survey-october-2026-credit-cards';
const url = `https://usfinnexus.com${path}`;
const title = 'Senior Loan Officer Survey Oct 2026: Card Demand Rises';
const description = 'In the Fed\'s October 2026 loan officer survey, net 10.2% of banks saw stronger card demand, while mortgage demand fell. Approval odds by credit score inside.';
const image = '/images/senior-loan-officer-survey-october-2026-credit-cards.webp';
const alt = 'Bar chart of net demand reported by US banks in the October 2026 Senior Loan Officer Survey: credit cards plus 10.2, other consumer loans plus 1.9, HELOCs 0, auto loans minus 12.5, GSE-eligible mortgages minus 32.1';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: '2026-12-22', modifiedTime: '2026-12-22', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['What is the Senior Loan Officer Opinion Survey?', 'It is a Federal Reserve Board survey that asks senior loan officers at large US banks whether lending standards, loan terms and borrower demand changed over the past three months. The October 2026 round drew answers from 61 domestic banks and 18 US branches of foreign banks.'],
  ['Did banks tighten credit card standards in October 2026?', 'Only slightly. Net 4.0% of banks that issue cards reported tighter approval standards for the third quarter of 2026, which the Fed describes as basically unchanged. More banks did tighten credit limits and approvals for applicants below their score cutoffs.'],
  ['Is it harder to get a credit card with a low credit score?', 'In this survey, yes for subprime applicants. Over the past year, 10.8% of responding banks said they were less likely to approve subprime card applications and 5.4% said more likely. For super-prime and prime applicants, 19.3% said more likely and none said less likely.'],
  ['What does net percentage mean in the Fed survey?', 'For demand it is the share of banks reporting stronger demand minus the share reporting weaker demand. For standards it is the share that tightened minus the share that eased. It measures how widespread a change is, not how large the change in lending was.'],
];

// Fed SLOOS chart data, October 2026 survey (third quarter 2026). Net % of domestic banks reporting stronger demand.
const demand: [string, number][] = [
  ['Credit cards', 10.2],
  ['Other consumer loans', 1.9],
  ['Home equity lines', 0.0],
  ['Auto loans', -12.5],
  ['GSE-eligible mortgages', -32.1],
];

// Fed SLOOS Table 1, question 27: likelihood of approving card applications vs a year ago. % of all respondents.
const approval: [string, string, number, number, number][] = [
  ['Super-prime', '780+', 19.3, 0.0, 15.8],
  ['Prime', '720\u2011779', 19.3, 0.0, 15.8],
  ['Near-prime', '620\u2011719', 10.5, 10.5, 19.3],
  ['Subprime', '580\u2011619', 5.4, 10.8, 53.6],
];

// Card demand, net % stronger, recent surveys (Fed SLOOS chart data).
const cardTrend: [string, number, number][] = [
  ['Jan 2026', -4.5, -22.9],
  ['Apr 2026', -6.0, -9.8],
  ['Jul 2026', 2.2, -11.4],
  ['Oct 2026', 10.2, -12.5],
];

const BLUE = '#2a78d6';
const ORANGE = '#eb6834';
const sign = (v: number) => (v > 0 ? `+${v.toFixed(1)}` : v.toFixed(1));
const tableClass = 'text-sm [&_td]:!px-1 [&_th]:!px-1 [&_td]:![overflow-wrap:normal] [&_th]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![word-break:normal]';

function Legend({ items }: { items: [string, string] }) {
  return (
    <p className="mt-2 flex flex-wrap gap-4 text-sm">
      {items.map((t, i) => <span key={t}><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: i ? ORANGE : BLUE }} />{t}</span>)}
    </p>
  );
}

function DemandChart() {
  const scale = 7;
  const zero = 266;
  const rowH = 46;
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Loan demand reported by banks, October 2026 survey (net %)</figcaption>
      <Legend items={['Net stronger demand', 'Net weaker demand']} />
      <svg viewBox="0 0 390 248" role="img" aria-label="Net share of banks reporting stronger demand in the third quarter of 2026: credit cards plus 10.2 percent, other consumer loans plus 1.9, home equity lines 0, auto loans minus 12.5, GSE-eligible mortgages minus 32.1." className="mt-3 h-auto w-full max-w-xl">
        {demand.map(([name, v], i) => {
          const y = i * rowH;
          const w = Math.abs(v) * scale;
          const x = v >= 0 ? zero : zero - w;
          return (
            <g key={name}>
              <text x="0" y={y + 14} fontSize="14" fill="#0f172a"><tspan fontWeight="700">{name}</tspan>{`: ${sign(v)}`}</text>
              {w > 0 ? <rect x={x} y={y + 21} width={w} height="18" rx="4" fill={v >= 0 ? BLUE : ORANGE}><title>{`${name}: ${sign(v)} net percent`}</title></rect> : <rect x={zero - 2} y={y + 21} width="4" height="18" fill="#94a3b8"><title>{`${name}: 0.0 net percent`}</title></rect>}
            </g>
          );
        })}
        <line x1={zero} x2={zero} y1="16" y2="236" stroke="#475569" strokeWidth="1.5" />
        <text x={zero} y="248" textAnchor="middle" fontSize="12" fill="#475569">0</text>
      </svg>
      <p className="mt-2 text-sm text-slate-600">Source: Federal Reserve Board, Senior Loan Officer Opinion Survey, October 2026 chart data. Domestic banks. Bars start at zero; right = more banks saw stronger demand.</p>
    </figure>
  );
}

function ApprovalChart() {
  const scale = 14;
  const rowH = 70;
  const bar = (y: number, v: number, fill: string, label: string) => (
    <g>
      {v > 0 ? <rect x="0" y={y} width={v * scale} height="18" rx="4" fill={fill}><title>{label}</title></rect> : <rect x="0" y={y} width="2" height="18" fill="#94a3b8"><title>{label}</title></rect>}
      <text x={Math.max(v * scale, 2) + 7} y={y + 14} fontSize="14" fill="#0f172a">{`${v.toFixed(1)}%`}</text>
    </g>
  );
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Card approval odds vs a year earlier, by credit score</figcaption>
      <Legend items={['Banks more likely to approve', 'Banks less likely to approve']} />
      <svg viewBox="0 0 390 282" role="img" aria-label="Share of banks more and less likely to approve card applications than a year earlier. Super-prime: 19.3 percent more likely, 0 less likely. Prime: 19.3 and 0. Near-prime: 10.5 and 10.5. Subprime: 5.4 and 10.8." className="mt-3 h-auto w-full max-w-xl">
        {approval.map(([tier, range, more, less], i) => (
          <g key={tier}>
            <text x="0" y={i * rowH + 14} fontSize="14" fill="#0f172a"><tspan fontWeight="700">{tier}</tspan>{` (FICO ${range})`}</text>
            {bar(i * rowH + 22, more, BLUE, `${tier}: ${more.toFixed(1)}% more likely`)}
            {bar(i * rowH + 44, less, ORANGE, `${tier}: ${less.toFixed(1)}% less likely`)}
          </g>
        ))}
        <line x1="0.5" x2="0.5" y1="20" y2="276" stroke="#475569" />
      </svg>
      <p className="mt-2 text-sm text-slate-600">Source: Federal Reserve Board, October 2026 SLOOS, Table 1, question 27. Percent of all responding banks. Bars start at zero.</p>
    </figure>
  );
}

export default function Page() {
  return (
    <ReviewedGuide
      title="Fed Loan Officer Survey, October 2026: Card Demand Up, Mortgage Demand Down"
      description={description}
      path={path}
      published="2026-12-22"
      modified="2026-12-22"
      image={image}
      alt={alt}
      answer={<>In the Federal Reserve&apos;s October 2026 Senior Loan Officer Survey, a net <strong>10.2% of banks reported stronger credit card demand</strong> in the third quarter, the highest reading since the October 2022 survey. Demand for home-purchase mortgages fell broadly, with a net <strong>32.1% reporting weaker demand</strong> for GSE-eligible loans. Card approval standards were basically unchanged overall, but banks grew <strong>less likely to approve subprime applicants</strong>.</>}
      faqs={faqs}
    >
      <p>The figures below come from the Fed Board&apos;s <a href="https://www.federalreserve.gov/data/sloos/sloos-202610.htm">October 2026 Senior Loan Officer Opinion Survey</a>, its <a href="https://www.federalreserve.gov/data/sloos/sloos-202610-table-1.htm">Table 1 results</a> and its <a href="https://www.federalreserve.gov/data/sloos/sloos-202610-chart-data.htm">chart data</a>. The Fed&apos;s page is dated November 2, 2026. Banks received the questions on September 21 and answered by October 5, 2026, so the survey describes roughly July through September.</p>

      <h2>What is the Senior Loan Officer Survey?</h2>
      <p><strong>The Senior Loan Officer Opinion Survey on Bank Lending Practices (SLOOS)</strong> is a Federal Reserve Board survey asking senior loan officers at large US banks and at US branches of foreign banks how lending changed over the past three months. This round drew answers from 61 domestic banks and 18 foreign branches.</p>
      <p><strong>Lending standards</strong> are a bank&apos;s rules for approving an application at all. <strong>Loan terms</strong> are the conditions on an approved loan, such as the credit limit or the rate spread. <strong>A net percentage</strong> is the share of banks reporting tighter standards or stronger demand minus the share reporting easier standards or weaker demand.</p>
      <p>A net reading shows how widespread a change is. It does not measure dollar volumes, and it covers banks only, not credit unions or online lenders.</p>

      <h2>Which loans saw stronger or weaker demand?</h2>
      <p>Credit cards stood out. 14.3% of card-issuing banks saw moderately stronger demand and 4.1% saw weaker demand. Auto loans went the other way, and home-purchase mortgages weakened across every category the Fed tracks.</p>
      <DemandChart />
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Loan type, Q3 2026</th><th scope="col">Net % stronger demand</th></tr></thead>
          <tbody>{demand.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{sign(r[1])}</td></tr>)}</tbody>
        </table>
      </div>
      <p>Government-backed mortgages such as FHA and VA loans showed a net 30.0% weaker demand, and jumbo mortgages were also weaker. For home equity lines, 14.8% of banks saw stronger demand and 14.8% saw weaker demand, so the net figure was zero.</p>

      <h3>Is card demand rising over the year?</h3>
      <p>Yes, in this survey&apos;s measure. Card demand moved from negative readings early in 2026 to positive in July and October, while auto demand stayed negative in all four 2026 surveys.</p>
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Survey</th><th scope="col">Cards, net %</th><th scope="col">Autos, net %</th></tr></thead>
          <tbody>{cardTrend.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{sign(r[1])}</td><td>{sign(r[2])}</td></tr>)}</tbody>
        </table>
      </div>

      <h2>Why are more people asking for credit cards?</h2>
      <p>A special question asked banks what drove card demand over the past year. The most cited factor was customers&apos; spending needs in response to <strong>price changes for goods and services</strong>: 41.2% of responding banks said this strengthened demand, while 5.9% said it weakened demand.</p>
      <p>Higher prices pushing more spending onto cards is a warning sign for household budgets, since card balances are usually the most expensive debt a family carries. The Fed&apos;s <a href="https://www.federalreserve.gov/releases/g19/current/default.htm">G.19 consumer credit report</a> tracks those balances monthly; our <Link href="/blog/consumer-credit-october-2026-fed-g19">October consumer credit guide</Link> covers the latest figures.</p>

      <h2>Is it harder to get approved for a credit card?</h2>
      <p>It depends on your score. Net 4.0% of banks tightened card approval standards in the quarter, which the Fed counts as basically unchanged. Beneath that average, a net 10.2% cut back on approving applicants who fall short of their score cutoffs, and a net 6.1% tightened credit limits. If a bank turned you down for a higher limit, see <Link href="/blog/credit-limit-increase-denied-2026">what to do after a credit limit increase is denied</Link>.</p>
      <p>The one-year view is sharper. Banks were asked how likely they are now, compared with a year earlier, to approve card applications in each credit score group.</p>
      <ApprovalChart />
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Score group</th><th scope="col">More likely</th><th scope="col">Less likely</th><th scope="col">No such loans</th></tr></thead>
          <tbody>{approval.map(r => <tr key={r[0]}><th scope="row">{r[0]} ({r[1]})</th><td>{r[2].toFixed(1)}</td><td>{r[3].toFixed(1)}</td><td>{r[4].toFixed(1)}</td></tr>)}</tbody>
        </table>
      </div>
      <p>Values are percent of responding banks. The score ranges are the Fed&apos;s examples; each bank uses its own model. More than half of the banks, 53.6%, said they do not issue cards to subprime borrowers at all, so the subprime result rests on a small group. The Fed notes that small banks drove the subprime pullback.</p>

      <h2>What changed for mortgages and auto loans?</h2>
      <p>Mortgage approval standards were basically unchanged for most loan types. Banks eased standards for jumbo loans, both qualified and non-qualified, and tightened them for subprime mortgages, a category only 10 banks answered. Lower demand did not come with stricter rules for typical borrowers.</p>
      <p>Auto loan standards were also basically unchanged, at a net 2.1% easing, though banks raised the minimum credit score they require. With demand weaker, a buyer with strong credit may have room to compare lenders; our <Link href="/calculators/auto-loan">auto loan calculator</Link> shows how the rate changes the monthly payment.</p>

      <h2>What should households do with this?</h2>
      <ul>
        <li><strong>Know your score group:</strong> the approval gap between prime and subprime widened, so check your score before applying for new cards.</li>
        <li><strong>Price your card debt:</strong> enter your balance and APR in the <Link href="/calculators/credit-card">credit card payoff calculator</Link> to see the payoff date and total interest.</li>
        <li><strong>Plan a payoff order:</strong> rank several balances in the <Link href="/calculators/debt-payoff">debt payoff calculator</Link>.</li>
        <li><strong>Watch your ratio:</strong> lenders weigh payments against income; test yours with the <Link href="/calculators/dti">debt-to-income calculator</Link>.</li>
        <li><strong>Compare a fixed loan:</strong> if prices are pushing spending onto cards, compare a <Link href="/calculators/personal-loan">personal loan</Link> or <Link href="/calculators/heloc">HELOC</Link> payment before carrying a balance.</li>
        <li><strong>Shopping for a home:</strong> standards held steady while demand fell; estimate the payment in the <Link href="/calculators/mortgage-calculator">mortgage calculator</Link> and compare several lenders.</li>
      </ul>

      <h2>What does this survey not tell you?</h2>
      <p>The survey ends in early October, before the Fed <a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm">raised its target range to 4% to 4.25% on December 9</a>. Read <Link href="/blog/fed-december-2026-decision-heloc-cards-cds">what that decision means for cards, HELOCs and CDs</Link>. It also does not show whether cards are being repaid: the Fed&apos;s bank data put the card delinquency rate at 2.83% in the third quarter, covered in our <Link href="/blog/credit-card-delinquency-rate-q3-2026-fed">card delinquency guide</Link>. The survey is a view of bank policy, not a forecast, and none of this is advice to borrow or invest.</p>
    </ReviewedGuide>
  );
}
