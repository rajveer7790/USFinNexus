import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/credit-limit-increase-denied-2026';
const url = `https://usfinnexus.com${path}`;
const title = 'Credit Limit Increase Denied? 41.8% Were, Fed Survey Finds';
const description = 'New York Fed data shows 41.8% of credit limit increase requests were rejected in October 2026. See why, what your denial letter must say and when to retry.';
const image = '/images/credit-limit-increase-denied-2026.webp';
const alt = 'Bar chart of rejected credit card limit increase requests in New York Fed surveys: 28.9 percent in October 2025, 25.7 in February 2026, 20.9 in June 2026 and 41.8 in October 2026';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: '2027-01-02', modifiedTime: '2027-01-02', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['Why was my credit limit increase denied with a good credit score?', 'A score is only one input. Card issuers must also consider your income or assets and your current obligations before raising a limit. Issuers can turn down requests because the account is new, the limit changed recently, the card is rarely used or your payments are small.'],
  ['Does a denied credit limit increase hurt your credit score?', 'It depends on the type of credit check. A hard inquiry can affect your score and a soft inquiry does not. Capital One says it uses soft inquiries for these requests, while Chase says a request may result in a hard inquiry. Ask your issuer before you apply.'],
  ['How long should I wait to ask again?', 'No federal rule sets a waiting period. Capital One suggests waiting several months between requests, and Chase says you can typically apply again in six months to a year. Fix the reason in your letter first.'],
  ['Does the card company have to tell me why it said no?', 'Yes. Under Regulation B, refusing a limit increase you applied for is an adverse action. The issuer must notify you within 30 days and either give specific reasons or tell you how to request them within 60 days.'],
];

// New York Fed SCE Credit Access Survey chart data, "overall" sheet, CCLimitRejected (% of those who asked).
const limitTrend: [string, string, number][] = [
  ['Feb 2024', "Feb '24", 35.3],
  ['Jun 2024', "Jun '24", 37.0],
  ['Oct 2024', "Oct '24", 44.5],
  ['Feb 2025', "Feb '25", 39.7],
  ['Jun 2025', "Jun '25", 37.8],
  ['Oct 2025', "Oct '25", 28.9],
  ['Feb 2026', "Feb '26", 25.7],
  ['Jun 2026', "Jun '26", 20.9],
  ['Oct 2026', "Oct '26", 41.8],
];

// "demographics" sheet: rejected from one or more types of credit, given applied.
const byScore: [string, number, number][] = [
  ['Below 680', 63.0, 41.0],
  ['680 to 760', 18.5, 14.7],
  ['Above 760', 3.8, 6.2],
];

// "overall" sheet: rejection rate by product, Oct 2025, Jun 2026, Oct 2026.
const byType: [string, number, number, number][] = [
  ['Card limit increase', 28.9, 20.9, 41.8],
  ['Mortgage refinance', 45.7, 7.2, 29.4],
  ['Mortgage or home loan', 23.0, 8.4, 15.9],
  ['New credit card', 21.2, 15.4, 14.8],
  ['Auto loan', 15.2, 6.7, 4.0],
  ['Any type', 24.8, 16.1, 18.3],
];

const BLUE = '#2a78d6';
const ORANGE = '#eb6834';
const tableClass = 'text-sm [&_td]:!px-1 [&_th]:!px-1 [&_td]:![overflow-wrap:normal] [&_th]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![word-break:normal]';

function Legend({ items }: { items: [string, string][] }) {
  return (
    <p className="mt-2 flex flex-wrap gap-4 text-sm">
      {items.map(([t, c]) => <span key={t}><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: c }} />{t}</span>)}
    </p>
  );
}

function LimitChart() {
  const rowH = 30;
  const scale = 5.4;
  const left = 66;
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Credit limit increase requests that were rejected</figcaption>
      <Legend items={[['Earlier surveys', BLUE], ['October 2026', ORANGE]]} />
      <svg viewBox="0 0 390 276" role="img" aria-label={`Share of credit card limit increase requests rejected, by survey: ${limitTrend.map(r => `${r[0]} ${r[2].toFixed(1)} percent`).join(', ')}.`} className="mt-3 h-auto w-full max-w-xl">
        {limitTrend.map(([name, short, v], i) => {
          const y = i * rowH + 4;
          const w = v * scale;
          return (
            <g key={name}>
              <text x="0" y={y + 15} fontSize="14" fill="#0f172a">{short}</text>
              <path d={`M${left} ${y}h${w - 4}q4 0 4 4v12q0 4-4 4h${4 - w}Z`} fill={i === limitTrend.length - 1 ? ORANGE : BLUE}><title>{`${name}: ${v.toFixed(1)}% rejected`}</title></path>
              <text x={left + w + 7} y={y + 15} fontSize="14" fill="#0f172a">{`${v.toFixed(1)}%`}</text>
            </g>
          );
        })}
        <line x1={left} x2={left} y1="0" y2="272" stroke="#475569" />
      </svg>
      <p className="mt-2 text-sm text-slate-600">Percent of people who asked in the previous 12 months and were fully turned down. Bars start at zero. Source: Survey of Consumer Expectations, © 2013-26 Federal Reserve Bank of New York.</p>
    </figure>
  );
}

function ScoreChart() {
  const rowH = 76;
  const scale = 5;
  const bar = (y: number, v: number, fill: string, label: string) => (
    <g>
      <path d={`M0 ${y}h${v * scale - 4}q4 0 4 4v10q0 4-4 4h${4 - v * scale}Z`} fill={fill}><title>{label}</title></path>
      <text x={v * scale + 7} y={y + 14} fontSize="14" fill="#0f172a">{`${v.toFixed(1)}%`}</text>
    </g>
  );
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Applicants rejected for any type of credit, by credit score</figcaption>
      <Legend items={[['October 2025', BLUE], ['October 2026', ORANGE]]} />
      <svg viewBox="0 0 390 224" role="img" aria-label={`Share of applicants rejected for at least one type of credit: ${byScore.map(r => `score ${r[0]}, ${r[1].toFixed(1)} percent in October 2025 and ${r[2].toFixed(1)} percent in October 2026`).join('; ')}.`} className="mt-3 h-auto w-full max-w-xl">
        {byScore.map(([name, prev, now], i) => (
          <g key={name}>
            <text x="2" y={i * rowH + 14} fontSize="14" fontWeight="700" fill="#0f172a">{name}</text>
            {bar(i * rowH + 22, prev, BLUE, `${name}, October 2025: ${prev.toFixed(1)}%`)}
            {bar(i * rowH + 43, now, ORANGE, `${name}, October 2026: ${now.toFixed(1)}%`)}
          </g>
        ))}
        <line x1="0.5" x2="0.5" y1="18" y2="222" stroke="#475569" />
      </svg>
      <p className="mt-2 text-sm text-slate-600">Percent of applicants in each score group. Bars start at zero. Source: Survey of Consumer Expectations, © 2013-26 Federal Reserve Bank of New York.</p>
    </figure>
  );
}

export default function Page() {
  return (
    <ReviewedGuide
      title="Credit Limit Increase Denied? What the New York Fed Data and Your Letter Tell You"
      description={description}
      path={path}
      published="2027-01-02"
      modified="2027-01-02"
      image={image}
      alt={alt}
      answer={<>If your credit limit increase was denied, you have company: <strong>41.8%</strong> of people who asked were fully rejected in the New York Fed&apos;s October 2026 survey, up from 20.9% in June. The issuer must give you <strong>specific reasons</strong>, or tell you how to get them. Read those reasons, fix the one you can change, and ask whether the next request means a hard credit check.</>}
      faqs={faqs}
    >
      <h2>Why was my credit limit increase denied?</h2>
      <p>The true answer is in your denial letter. The table pairs common reasons with a sensible next step. The reasons come from the <a href="https://www.ecfr.gov/current/title-12/chapter-X/part-1002/appendix-Appendix%20C%20to%20Part%201002">federal sample denial notice</a> and <a href="https://www.capitalone.com/help-center/credit-cards/increase-your-credit-limit/">Capital One&apos;s published list</a>.</p>
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Reason in the letter</th><th scope="col">What to do next</th></tr></thead>
          <tbody>
            <tr><th scope="row">Income too low for the amount</th><td>Update your income with the issuer if it is out of date, or ask for less</td></tr>
            <tr><th scope="row">Too much debt for your income</th><td>Pay down balances before you ask again</td></tr>
            <tr><th scope="row">Account too new, or limit changed recently</th><td>Wait. Time is the only fix</td></tr>
            <tr><th scope="row">Card not used enough</th><td>Put a regular bill on it and pay it in full</td></tr>
            <tr><th scope="row">Payments too small</th><td>Pay more than the minimum each month</td></tr>
            <tr><th scope="row">Recent late payment</th><td>Get current, stay current, then wait</td></tr>
            <tr><th scope="row">Too many recent inquiries</th><td>Stop applying for new credit for a while</td></tr>
          </tbody>
        </table>
      </div>
      <p>A good score does not guarantee a yes. Under <a href="https://www.ecfr.gov/current/title-12/section-1026.51">federal card rules</a>, an issuer must consider whether you can make the minimum payments, based on your income or assets and your current obligations, before it raises a limit.</p>

      <h2>How many credit limit requests get rejected?</h2>
      <p><strong>The SCE Credit Access Survey</strong> is a New York Fed survey, run every four months, that asks households about credit they sought in the past 12 months. <strong>Rejection rate</strong> here means the share of people who asked and were fully turned down. A partial increase counts as approved.</p>
      <LimitChart />
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Survey</th><th scope="col">Limit increases rejected</th></tr></thead>
          <tbody>{limitTrend.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[2].toFixed(1)}%</td></tr>)}</tbody>
        </table>
      </div>
      <p>October&apos;s 41.8% is the second-highest reading since the survey began in October 2013, behind 44.5% in October 2024. Figures come from the <a href="https://www.newyorkfed.org/microeconomics/sce/credit-access">New York Fed&apos;s survey page</a> and its chart data file.</p>

      <h3>Did banks really get twice as strict in four months?</h3>
      <p>Be careful with that reading. Only 14.5% of the 944 people surveyed had asked for a higher limit, so the rate rests on a small group and can swing from one survey to the next. Each survey also looks back 12 months, so the June and October periods overlap.</p>
      <p>Yearly averages are steadier. By our calculation, the three 2026 surveys average 29.5%, below 35.5% in 2025 and 38.9% in 2024. So 2026 was not a harsher year overall, even though it ended with a high reading.</p>

      <h2>Were other types of credit harder to get?</h2>
      <p>Mostly not. Rejections for new cards and auto loans fell between June and October. Mortgage and refinance rejections rose from unusually low June levels.</p>
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Rejected, %</th><th scope="col">Oct 2025</th><th scope="col">Jun 2026</th><th scope="col">Oct 2026</th></tr></thead>
          <tbody>{byType.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1].toFixed(1)}</td><td>{r[2].toFixed(1)}</td><td>{r[3].toFixed(1)}</td></tr>)}</tbody>
        </table>
      </div>
      <p>&ldquo;Any type&rdquo; is the share of applicants turned down at least once. The bank side of the story is in our <Link href="/blog/senior-loan-officer-survey-october-2026-credit-cards">loan officer survey guide</Link>.</p>

      <h2>How much does your credit score matter?</h2>
      <p>A great deal. In October 2026, 41.0% of applicants with scores below 680 were rejected for at least one type of credit, compared with 6.2% of those above 760. The New York Fed file does not split limit increases by score, so this chart covers all credit types together.</p>
      <ScoreChart />
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Credit score</th><th scope="col">Oct 2025</th><th scope="col">Oct 2026</th></tr></thead>
          <tbody>{byScore.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1].toFixed(1)}%</td><td>{r[2].toFixed(1)}%</td></tr>)}</tbody>
        </table>
      </div>
      <p>Another 20.5% of people below 680 did not apply for anything because they expected a no. Above 760, that share was 0.3%.</p>

      <h2>What must the denial letter tell you?</h2>
      <p>An <strong>adverse action</strong> is the legal term for a lender&apos;s no. It includes <a href="https://www.ecfr.gov/current/title-12/section-1002.2">refusing a limit increase you applied for</a>. That triggers these rights:</p>
      <ul>
        <li><strong>An answer within 30 days</strong> of your completed application.</li>
        <li><strong>Specific reasons</strong>, or a notice that you can ask for them within 60 days. Saying only that you missed the bank&apos;s internal standards or its qualifying score <a href="https://www.ecfr.gov/current/title-12/section-1002.9">is not enough</a>.</li>
        <li><strong>The credit score used</strong> and the credit bureau&apos;s name, if <a href="https://www.law.cornell.edu/uscode/text/15/1681m">a credit report played a part</a>.</li>
        <li><strong>A free copy of that report</strong>, if you <a href="https://www.law.cornell.edu/uscode/text/15/1681j">ask the bureau within 60 days</a> of the notice.</li>
      </ul>
      <p>If the report is wrong, follow our steps to <Link href="/blog/dispute-credit-report-errors">dispute credit report errors</Link> before you ask again.</p>

      <h2>Which beliefs about limit increases are wrong?</h2>
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Myth</th><th scope="col">Fact</th></tr></thead>
          <tbody>
            <tr><th scope="row">Asking always hurts your score</th><td>Only a <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-a-credit-inquiry-en-1317/">hard inquiry</a> can. Capital One uses soft checks; Chase says a hard one is possible</td></tr>
            <tr><th scope="row">A high score means a yes</th><td>Income, debts, account age and card use count too</td></tr>
            <tr><th scope="row">You must wait six months by law</th><td>No such federal rule. Issuers set their own timing</td></tr>
            <tr><th scope="row">You need to carry a balance</th><td>No. The CFPB says <a href="https://www.consumerfinance.gov/ask-cfpb/how-do-i-get-and-keep-a-good-credit-score-en-318/">paying in full</a> helps get the best scores</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Can you get the same benefit without a higher limit?</h2>
      <p>Often, yes. <strong>Credit utilization</strong> is the share of your limit you are using. The CFPB notes that many experts suggest staying under 30%. You can lower it from either side. Take a $3,000 balance on a $5,000 limit:</p>
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <thead><tr><th scope="col">Option</th><th scope="col">Balance</th><th scope="col">Limit</th><th scope="col">Used</th></tr></thead>
          <tbody>
            <tr><th scope="row">Today</th><td>$3,000</td><td>$5,000</td><td>60%</td></tr>
            <tr><th scope="row">Limit doubled</th><td>$3,000</td><td>$10,000</td><td>30%</td></tr>
            <tr><th scope="row">Pay off $1,500</th><td>$1,500</td><td>$5,000</td><td>30%</td></tr>
          </tbody>
        </table>
      </div>
      <p>Both routes reach 30%, but only paying down the balance also cuts your interest.</p>

      <h2>What should you do before asking again?</h2>
      <ul>
        <li><strong>Find the reason:</strong> keep the letter. If it gives none, request them in writing within 60 days.</li>
        <li><strong>Ask about the credit check:</strong> call and ask whether the request is a hard or soft inquiry before you agree.</li>
        <li><strong>Check your debt load:</strong> run your numbers in the <Link href="/calculators/dti">debt-to-income calculator</Link>.</li>
        <li><strong>Plan the balance:</strong> see how extra payments change the payoff date in the <Link href="/calculators/credit-card">credit card calculator</Link>, or rank several debts in the <Link href="/calculators/debt-payoff">debt payoff calculator</Link>.</li>
        <li><strong>Pick your timing:</strong> Capital One suggests several months between requests. <a href="https://www.chase.com/personal/credit-cards/education/basics/credit-limit-increase-faq">Chase says</a> six months to a year is typical.</li>
        <li><strong>Need cash for one large cost?</strong> Compare a fixed payment in the <Link href="/calculators/personal-loan">personal loan calculator</Link> before you lean on a card.</li>
      </ul>
      <p>The survey describes what households reported, not what any one bank will decide, and it is not a forecast. The New York Fed publishes the data but is not responsible for our analysis of it.</p>
    </ReviewedGuide>
  );
}
