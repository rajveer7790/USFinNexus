import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/truth-in-lending-threshold-2027-consumer-leases';
const url = `https://usfinnexus.com${path}`;
const title = 'Truth in Lending Threshold 2027: $76,300 Explained';
const description = 'The 2027 Truth in Lending and Consumer Leasing threshold is $76,300, up from $73,400. See which loans and leases it covers, with a chart and examples.';
const image = '/images/truth-in-lending-threshold-2027-consumer-leases.webp';
const alt = 'Bar chart of the Truth in Lending and Consumer Leasing exemption threshold from 2020 to 2027, rising to $76,300';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: '2026-12-07', modifiedTime: '2026-12-07', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['What is the Truth in Lending threshold for 2027?', 'It is $76,300. From January 1 through December 31, 2027, Regulation Z generally covers consumer credit of $76,300 or less and Regulation M covers consumer leases with a total contractual obligation of $76,300 or less. The 2026 figure is $73,400.'],
  ['Are mortgages and private student loans exempt above $76,300?', 'No. Credit secured by real property, or by personal property used or expected to be used as the consumer’s principal dwelling, and private education loans stay under Regulation Z whatever the amount.'],
  ['Which year’s threshold applies to my loan or lease?', 'For a lease, the threshold in effect at consummation controls, and a lease that was exempt stays exempt even after a later increase. For a closed-end loan, Regulation Z looks at the amount of credit extended or a written commitment to extend credit. Ask the creditor which date it uses if signing falls near January 1.'],
  ['Why did the threshold go up by $2,900?', 'The law ties it to the Consumer Price Index for Urban Wage Earners and Clerical Workers. The index in effect on June 1, 2026 showed a 3.9% rise from April 2025 to April 2026. Applied to $73,400 and rounded to the nearest $100, that gives $76,300.'],
];

// Federal Register, 2026-24346 (Nov. 30, 2026), comment 3(b)-3, Regulation Z exemption threshold by calendar year, dollars.
const history: [number, number][] = [
  [2020, 58300],
  [2021, 58300],
  [2022, 61000],
  [2023, 66400],
  [2024, 69500],
  [2025, 71900],
  [2026, 73400],
  [2027, 76300],
];

const usd = (v: number) => `$${v.toLocaleString('en-US')}`;
const tableClass = 'text-sm [&_td]:!px-1 [&_th]:!px-1 [&_td]:![overflow-wrap:normal] [&_th]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![word-break:normal]';

function barPath(y: number, w: number, h: number) {
  const r = Math.min(4, w);
  return `M0 ${y}H${w - r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}H0Z`;
}

function ThresholdChart() {
  const max = 76300;
  const step = 30;
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Truth in Lending and Consumer Leasing threshold by year</figcaption>
      <p className="mt-2 flex flex-wrap gap-4 text-sm">
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: '#2a78d6' }} />2020 to 2026</span>
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: '#eb6834' }} />2027 (effective January 1)</span>
      </p>
      <svg viewBox={`0 0 330 ${history.length * step}`} role="img" aria-label={`Exemption threshold by year: ${history.map(([y, v]) => `${y} ${usd(v)}`).join(', ')}.`} className="mt-3 h-auto w-full max-w-md">
        {history.map(([year, value], i) => {
          const w = (value / max) * 196;
          const fill = year === 2027 ? '#eb6834' : '#2a78d6';
          return (
            <g key={year}>
              <text x="0" y={i * step + 19} fontSize="14" fontWeight={year === 2027 ? 700 : 400} fill="#0f172a">{year}</text>
              <g transform="translate(46 0)">
                <path d={barPath(i * step + 5, w, 20)} fill={fill}><title>{`${year}: ${usd(value)}`}</title></path>
                <text x={w + 6} y={i * step + 20} fontSize="14" fontWeight={year === 2027 ? 700 : 400} fill="#0f172a">{usd(value)}</text>
              </g>
            </g>
          );
        })}
        <line x1="46.5" x2="46.5" y1="0" y2={history.length * step} stroke="#475569" />
      </svg>
      <p className="mt-2 text-sm text-slate-600">Source: Federal Reserve Board and CFPB, Federal Register, November 30, 2026. Bars start at zero. The 2021 amount did not change because the CPI-W did not rise in that measurement year.</p>
    </figure>
  );
}

export default function Page() {
  return (
    <ReviewedGuide
      title="Truth in Lending Threshold 2027: $76,300 for Consumer Loans and Leases"
      description={description}
      path={path}
      published="2026-12-07"
      modified="2026-12-07"
      image={image}
      alt={alt}
      answer={<>The 2027 Truth in Lending and Consumer Leasing threshold is <strong>$76,300</strong>, up <strong>$2,900</strong> from $73,400 in 2026. It takes effect <strong>January 1, 2027</strong>. Consumer credit and leases at or below that amount generally get the federal disclosure protections of Regulation Z and Regulation M. Mortgages, other home-secured credit and private student loans are covered at any amount.</>}
      faqs={faqs}
    >
      <p>The Federal Reserve Board and the Consumer Financial Protection Bureau <a href="https://www.federalreserve.gov/newsevents/pressreleases/bcreg20261125b.htm">announced the 2027 amounts on November 25, 2026</a>. The final rules were published in the Federal Register on November 30 for <a href="https://www.federalregister.gov/documents/2026/11/30/2026-24346/truth-in-lending-regulation-z">Truth in Lending (Regulation Z)</a> and <a href="https://www.federalregister.gov/documents/2026/11/30/2026-24345/consumer-leasing-regulation-m">Consumer Leasing (Regulation M)</a>. Every number on this page comes from those documents or the regulation text.</p>

      <p><strong>Regulation Z</strong> carries out the Truth in Lending Act. It requires standard cost disclosures, such as the annual percentage rate, finance charge and total of payments, for most consumer credit. <strong>Regulation M</strong> carries out the Consumer Leasing Act and sets disclosure rules for leases of goods, such as cars, used mainly for personal, family or household purposes. The <strong>exemption threshold</strong> is the dollar line above which most of these deals fall outside the two rules.</p>

      <h2>What is the 2027 Truth in Lending threshold?</h2>
      <p>From January 1 through December 31, 2027, the amount is <strong>$76,300</strong> for both rules. The two thresholds move together because the <a href="https://www.federalregister.gov/documents/2026/11/30/2026-24346/truth-in-lending-regulation-z">Dodd-Frank Act</a> raised both from $25,000 to $50,000 in July 2011 and requires the same yearly inflation adjustment for each.</p>
      <ThresholdChart />
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <caption>Exemption threshold and yearly change, 2020 to 2027</caption>
          <thead><tr><th scope="col">Year</th><th scope="col">Threshold</th><th scope="col">Change</th></tr></thead>
          <tbody>{history.map(([year, value], i) => {
            const diff = i === 0 ? null : value - history[i - 1][1];
            return <tr key={year}><th scope="row">{year}</th><td>{usd(value)}</td><td>{diff === null ? 'n/a' : diff === 0 ? 'None' : `+${usd(diff)}`}</td></tr>;
          })}</tbody>
        </table>
      </div>
      <p>Changes are our subtraction of the published amounts. The 2027 rise is the biggest since the $3,100 increase for 2024, and the threshold is now <strong>$18,000 higher</strong> than in 2020.</p>

      <h2>How is the threshold calculated?</h2>
      <p>The agencies apply the yearly percentage increase in the <strong>CPI-W</strong>, the Consumer Price Index for Urban Wage Earners and Clerical Workers. The Federal Register notice says the CPI-W covers about 30% of the U.S. population. The index in effect on June 1, 2026 was reported on May 12 and showed a <strong>3.9% increase</strong> from April 2025 to April 2026. The increase used for 2026 was 2.1%.</p>
      <p>Here is the arithmetic, which we checked: $73,400 × 3.9% is about $2,863. The rule rounds any increase to the nearest $100, so it becomes $2,900 and the new figure is $76,300. If the CPI-W does not rise, the amount stays the same, which is what happened in 2021.</p>

      <h2>Which loans and leases does $76,300 affect?</h2>
      <p>Under <a href="https://www.ecfr.gov/current/title-12/chapter-X/part-1026/subpart-A/section-1026.3">12 CFR 1026.3(b)</a>, credit is exempt when the amount of credit extended, or a written commitment to extend credit, exceeds the threshold. Two groups never get that exemption:</p>
      <ul>
        <li>Credit secured by any real property, or by personal property used or expected to be used as your <strong>principal dwelling</strong>. That covers mortgages, home equity lines and many manufactured home loans.</li>
        <li><strong>Private education loans</strong>, as Regulation Z defines them.</li>
      </ul>
      <p>That leaves amounts that matter most for large <strong>auto loans</strong>, recreational vehicle and boat loans, big unsecured personal loans and high-limit credit lines not tied to a home. For leases, <a href="https://www.ecfr.gov/current/title-12/chapter-X/part-1013/section-1013.2">12 CFR 1013.2(e)</a> defines a consumer lease as one running more than four months with a <strong>total contractual obligation</strong> at or below the threshold.</p>

      <h3>What counts toward a lease&apos;s total contractual obligation?</h3>
      <p>The Regulation M commentary says it includes nonrefundable amounts you must pay the lessor. It excludes the residual value or purchase-option price, and amounts passed to third parties, such as taxes, license and registration fees. So it is not necessarily the same as the total of payments on your lease form.</p>

      <h2>How do the 2026 and 2027 amounts compare in practice?</h2>
      <p>Consider these examples. All assume a consumer purpose. Only the home equity line is secured by real property; none is a private education loan.</p>
      <div className="overflow-x-auto">
        <table className={tableClass}>
          <caption>Illustrative amounts under each year&apos;s threshold</caption>
          <thead><tr><th scope="col">Deal</th><th scope="col">2026 rule</th><th scope="col">2027 rule</th></tr></thead>
          <tbody>
            <tr><th scope="row">$70,000 auto loan</th><td>Covered</td><td>Covered</td></tr>
            <tr><th scope="row">$75,000 auto loan</th><td>Exempt</td><td>Covered</td></tr>
            <tr><th scope="row">$76,300 personal loan</th><td>Exempt</td><td>Covered</td></tr>
            <tr><th scope="row">36-month vehicle lease with a $75,000 total contractual obligation</th><td>Exempt</td><td>Covered</td></tr>
            <tr><th scope="row">$80,000 boat loan</th><td>Exempt</td><td>Exempt</td></tr>
            <tr><th scope="row">$90,000 home equity line</th><td>Covered</td><td>Covered</td></tr>
          </tbody>
        </table>
      </div>
      <p>&quot;Covered&quot; means the federal rule generally applies. &quot;Exempt&quot; means the dollar exemption is available. State law, other federal laws and a lender&apos;s own practices can still give you disclosures on an exempt loan.</p>

      <h3>Does the date you sign matter?</h3>
      <p>Yes. For leases, the commentary says the threshold in effect at <strong>consummation</strong>, when you become contractually bound, controls, and a lease that started out exempt stays exempt after a later increase. For open-end accounts, an account can qualify through a firm commitment above the threshold, but if the exemption is based on that firm written commitment and the creditor reduces it to or below the threshold then in effect, that basis for exemption ends. An exemption based instead on the initial extension of credit follows a different rule; see the <a href="https://www.consumerfinance.gov/rules-policy/regulations/1026/3/">official Regulation Z commentary</a>. If you plan to sign a large deal in late December, ask which year&apos;s figure the creditor will use.</p>

      <h2>Who writes the rules for car dealers?</h2>
      <p>Both agencies publish the same amount, but they cover different businesses. The CFPB&apos;s versions sit in 12 CFR parts 1026 and 1013. The Federal Register notice explains that the Fed keeps Truth in Lending rulemaking authority for certain motor vehicle dealers under section 1029 of the Dodd-Frank Act, so the Board&apos;s own Regulation Z still applies to them.</p>
      <p>Mortgage borrowers have a separate annual figure. For small higher-priced home loans, see our guide to the <Link href="/blog/2027-higher-priced-mortgage-appraisal-exemption">2027 appraisal exemption of $35,500</Link>, announced the same day.</p>

      <h2>What should households check before a big loan or lease?</h2>
      <p>Disclosures help you compare offers, so ask for them in writing even when a deal sits above the line.</p>
      <ul>
        <li><strong>Car loans:</strong> compare APR, term and total interest in the <Link href="/calculators/auto-loan">auto loan calculator</Link> before visiting the dealer.</li>
        <li><strong>Personal loans:</strong> test the monthly payment and total cost in the <Link href="/calculators/personal-loan">personal loan calculator</Link>.</li>
        <li><strong>Card and line balances:</strong> see how long payoff takes at your own rate with the <Link href="/calculators/credit-card">credit card calculator</Link>.</li>
        <li><strong>Home-secured credit:</strong> these loans stay covered at any size. Model a rate change in the <Link href="/calculators/heloc">HELOC calculator</Link>.</li>
        <li><strong>Monthly room:</strong> check what a new payment does to your debt load with the <Link href="/calculators/dti">debt-to-income calculator</Link> and <Link href="/calculators/budget">budget calculator</Link>.</li>
      </ul>
      <p>For example, a $75,000 car loan signed in 2027 falls under the new limit. Ask for the APR, finance charge, amount financed and total of payments, and compare them across at least two lenders. This page is general information, not legal or financial advice. For rate context ahead of the December 8-9 meeting, read our <Link href="/blog/fed-december-2026-decision-heloc-cards-cds">Fed December decision guide</Link>.</p>

      <h2>Where can you read the official documents?</h2>
      <p>Start with the <a href="https://www.federalreserve.gov/newsevents/pressreleases/bcreg20261125b.htm">Federal Reserve press release</a>, then the two Federal Register rules linked above. Earlier amounts appear in the Fed&apos;s releases for <a href="https://www.federalreserve.gov/newsevents/pressreleases/bcreg20251215a.htm">2026</a> and <a href="https://www.federalreserve.gov/newsevents/pressreleases/bcreg20241004b.htm">2025</a>. The regulation text itself is on <a href="https://www.ecfr.gov/current/title-12/chapter-X/part-1026">eCFR</a>.</p>
    </ReviewedGuide>
  );
}
