import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import { calcMonthlyPI } from '@/lib/formulas';

const path = '/blog/rental-property-cap-rate-cash-on-cash-return';
const url = `https://usfinnexus.com${path}`;
const title = 'Cap Rate vs Cash-on-Cash Return: Rental Math Examples';
const description = 'How to calculate a rental property cap rate, cash-on-cash return, NOI and cash flow, with a worked example and a chart of returns by down payment.';
const image = '/images/rental-property-cap-rate-cash-on-cash-return.webp';
const alt = 'Chart of cash-on-cash return by down payment compared with a 6.1 percent cap rate for an example rental property';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: '2026-12-05', modifiedTime: "2026-12-06", images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

// Example property: every figure below is an illustration, not market data.
const price = 300000;
const rentMonthly = 2600;
const gross = rentMonthly * 12;
const collected = gross * 0.95;
const taxes = 3600;
const insurance = 1800;
const upkeep = collected * 0.2;
const opex = taxes + insurance + upkeep;
const noi = collected - opex;
const capRate = noi / price * 100;
const rate = 7;
const extraCash = 9000;

const scenarios = [20, 25, 30, 100].map(down => {
  const loan = price * (1 - down / 100);
  const debt = loan > 0 ? calcMonthlyPI(loan, rate, 30) * 12 : 0;
  const cash = price * down / 100 + extraCash;
  const flow = noi - debt;
  return { label: down === 100 ? 'All cash' : `${down}% down`, debt, cash, flow, coc: flow / cash * 100, dscr: debt ? noi / debt : null };
});

const usd = (n: number) => (n < 0 ? '-$' : '$') + Math.round(Math.abs(n)).toLocaleString('en-US');
const pct = (n: number) => n.toFixed(1) + '%';

const faqs: [string, string][] = [
  ['What is a good cap rate for a rental property?', 'There is no single good number. Cap rates vary by city, property type and condition. Use it to compare similar properties in the same market, and check the expense estimates behind it.'],
  ['Why can cash-on-cash return be lower than the cap rate?', 'When the yearly cost of the mortgage, as a share of the loan, is higher than the cap rate, borrowing reduces the return on your own cash. This is often called negative leverage.'],
  ['Does NOI include the mortgage payment?', 'No. Net operating income is rent after vacancy minus operating costs such as taxes, insurance, repairs and management. Loan payments are subtracted afterward to get cash flow.'],
  ['Is the 1% rule reliable?', 'It is a quick screen only. A property can pass the 1% rule and still lose money if taxes, insurance or repairs are high, so run a full estimate.'],
];

function ReturnChart() {
  const top = 30, zero = 200, per = 22;
  const y = (v: number) => zero - v * per;
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Cash-on-cash return by down payment (example property)</figcaption>
      <p className="mt-2 flex flex-wrap gap-4 text-sm">
        <span><span aria-hidden="true" className="mr-1 inline-block h-3 w-3 rounded-sm" style={{ background: '#2a78d6' }} />Cash-on-cash return</span>
        <span>- - - Cap rate {pct(capRate)}</span>
      </p>
      <svg viewBox="0 0 640 300" role="img" aria-label={`Cash-on-cash return is ${scenarios.map(s => `${pct(s.coc)} at ${s.label}`).join(', ')}, compared with a ${pct(capRate)} cap rate.`} className="mt-2 h-auto w-full">
        {[-2, 0, 2, 4, 6].map(v => <g key={v}><line x1="50" x2="630" y1={y(v)} y2={y(v)} stroke={v === 0 ? '#0f172a' : '#e2e8f0'} strokeWidth={v === 0 ? 1.5 : 1} /><text x="42" y={y(v) + 5} textAnchor="end" fontSize="14" fill="#475569">{v}%</text></g>)}
        {scenarios.map((s, i) => {
          const x = 95 + i * 140;
          const h = Math.abs(s.coc) * per;
          return (
            <g key={s.label}>
              <rect x={x} y={s.coc >= 0 ? y(s.coc) : zero} width="70" height={Math.max(h, 1)} rx="4" fill="#2a78d6"><title>{`${s.label}: ${pct(s.coc)}`}</title></rect>
              <text x={x + 35} y={s.coc < 0 ? zero + h + 18 : Math.abs(s.coc - capRate) < 1 ? y(s.coc) + 20 : y(s.coc) - 7} textAnchor="middle" fontSize="15" fill={s.coc >= 0 && Math.abs(s.coc - capRate) < 1 ? "#ffffff" : "#0f172a"}>{pct(s.coc)}</text>
              <text x={x + 35} y="290" textAnchor="middle" fontSize="15" fill="#0f172a">{s.label}</text>
            </g>
          );
        })}
        <line x1="50" x2="630" y1={y(capRate)} y2={y(capRate)} stroke="#0f172a" strokeWidth="2" strokeDasharray="7 5" />
        <text x="56" y={Math.max(top, y(capRate) - 6)} textAnchor="start" fontSize="13" fill="#0f172a">Cap rate {pct(capRate)}</text>
      </svg>
      <p className="text-sm text-slate-600">USFinNexus example: $300,000 price, $2,600 monthly rent, 7% 30-year loan. Not market data.</p>
    </figure>
  );
}

export default function Page() {
  return (
    <ReviewedGuide
      title="Cap Rate vs Cash-on-Cash Return: How to Run Rental Property Numbers"
      description={description}
      path={path}
      published="2026-12-05"
      modified="2026-12-05"
      image={image}
      alt={alt}
      answer={<><strong>Cap rate</strong> is net operating income divided by the purchase price, so it ignores your loan. <strong>Cash-on-cash return</strong> is yearly cash flow after loan payments divided by the cash you put in. In our example the cap rate is <strong>{pct(capRate)}</strong>, but with 20% down at 7% the cash-on-cash return is <strong>{pct(scenarios[0].coc)}</strong>, because the loan costs more than the property earns.</>}
      faqs={faqs}
    >
      <h2>What are NOI, cap rate and cash-on-cash return?</h2>
      <p><strong>Net operating income (NOI)</strong> is rent you expect to collect after vacancy, minus operating costs: property tax, insurance, repairs, management and reserves for replacements. It does not include the mortgage payment or income tax.</p>
      <ul>
        <li><strong>Cap rate</strong> = NOI &divide; price. It compares properties as if bought with cash.</li>
        <li><strong>Cash flow</strong> = NOI &minus; yearly loan payments.</li>
        <li><strong>Cash-on-cash return</strong> = cash flow &divide; cash invested, which includes the down payment, closing costs and repairs.</li>
        <li><strong>Debt service coverage ratio (DSCR)</strong> = NOI &divide; yearly loan payments. Below 1.0 means rent does not cover the loan.</li>
      </ul>

      <h2>How do you calculate it? A worked example</h2>
      <p>For example, consider a ${price.toLocaleString('en-US')} single-family rental that rents for ${rentMonthly.toLocaleString('en-US')} a month. We assume 5% vacancy, $3,600 of property tax, $1,800 of insurance and 20% of collected rent set aside for repairs, management and replacements.</p>
      <div className="overflow-x-auto">
        <table>
          <thead><tr><th scope="col">Line</th><th scope="col">Yearly amount</th></tr></thead>
          <tbody>
            <tr><th scope="row">Gross rent</th><td>{usd(gross)}</td></tr>
            <tr><th scope="row">After 5% vacancy</th><td>{usd(collected)}</td></tr>
            <tr><th scope="row">Tax and insurance</th><td>{usd(taxes + insurance)}</td></tr>
            <tr><th scope="row">Repairs, management, reserves</th><td>{usd(upkeep)}</td></tr>
            <tr><th scope="row">NOI</th><td>{usd(noi)}</td></tr>
            <tr><th scope="row">Cap rate</th><td>{pct(capRate)}</td></tr>
          </tbody>
        </table>
      </div>

      <h2>How does the down payment change your return?</h2>
      <p>The same property gives very different results depending on how much you borrow. Each scenario adds $9,000 of closing costs and repairs to the cash invested.</p>
      <ReturnChart />
      <div className="overflow-x-auto">
        <table className="text-sm [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap [&_td]:!px-1.5 [&_th]:!px-1.5">
          <thead><tr><th scope="col">Financing</th><th scope="col">Cash in</th><th scope="col">Cash flow</th><th scope="col">Return</th></tr></thead>
          <tbody>{scenarios.map(s => <tr key={s.label}><th scope="row">{s.label}</th><td>{usd(s.cash)}</td><td>{usd(s.flow)}</td><td>{pct(s.coc)}</td></tr>)}</tbody>
        </table>
      </div>
      <p>With 20% down, yearly loan payments of about {usd(scenarios[0].debt)} are larger than the {usd(noi)} NOI, so the DSCR is about {scenarios[0].dscr?.toFixed(2)} and the property loses money each year. This is <strong>negative leverage</strong>: a 7% loan costs more per dollar than a {pct(capRate)} cap rate earns. A larger down payment, a lower rate, higher rent or a lower price can turn it positive.</p>

      <h2>Do the 1% and 50% rules work?</h2>
      <p>The <strong>1% rule</strong> asks whether monthly rent is at least 1% of the price. Here $2,600 is {(rentMonthly / price * 100).toFixed(2)}% of $300,000, so it fails the screen. The <strong>50% rule</strong> guesses that operating costs take about half of rent; our itemized estimate is {pct(opex / gross * 100)} of gross rent. Both are rough filters. Use real tax bills, insurance quotes and repair estimates before buying.</p>

      <p><strong>Keep metric definitions fixed:</strong> An extra $3,000 held in a cash reserve adds $3,000 to upfront cash invested in the cash-on-cash scenario. It is not a recurring operating expense and does not by itself change the property’s stated NOI or cap rate. For financing costs, record loan and closing terms separately; the <a href="https://www.consumerfinance.gov/owning-a-home/loan-estimate/">CFPB Loan Estimate explainer</a> shows where disclosed costs appear for loans subject to the form.</p>
        <h2>What should you check before buying?</h2>
      <ul>
        <li>Rent: compare listings for similar homes nearby, not the seller&apos;s asking figure.</li>
        <li>Costs: get the current tax bill, an insurance quote and an inspection.</li>
        <li>Loan: price an investment-property loan and see our <Link href="/blog/investment-property-mortgage-rates-2026">investment property mortgage rates guide</Link>.</li>
        <li>Taxes: rental income, expenses and depreciation are reported under the rules in <a href="https://www.irs.gov/publications/p527">IRS Publication 527, Residential Rental Property</a>.</li>
        <li>Run your own numbers in the <Link href="/calculators/rental-property">rental property calculator</Link>.</li>
      </ul>
    </ReviewedGuide>
  );
}
