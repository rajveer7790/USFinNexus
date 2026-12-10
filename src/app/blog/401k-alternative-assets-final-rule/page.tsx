import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/401k-alternative-assets-final-rule';
const url = 'https://usfinnexus.com' + path;
const title = '401(k) Alternative Assets: What the Final Rule Means';
const description = 'The Labor Department’s 401(k) rule takes effect February 16, 2027. Learn what changes for workers and how to compare fees, liquidity and risk.';
const image = '/images/401k-alternative-assets-final-rule.webp';
const alt = 'Worker comparing retirement fund sheets beside a calculator';
const date = '2026-12-11';
const rule = 'https://public-inspection.federalregister.gov/2026-25049.pdf';
const factSheet = 'https://www.dol.gov/sites/dolgov/files/ebsa/about-ebsa/our-activities/resource-center/fact-sheets/fiduciary-duties-in-selecting-designated-investment-alternatives-final-rule.pdf';
const feeGuide = 'https://www.dol.gov/agencies/ebsa/about-ebsa/our-activities/resource-center/publications/a-look-at-401k-plan-fees';

export const metadata: Metadata = completeEditorialMetadata({
  title, description, alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, publishedTime: date, modifiedTime: date, images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [{ url: 'https://usfinnexus.com' + image, alt }] },
});

const faqs: [string, string][] = [
  ['What counts as an alternative asset?', 'Examples include private equity, private credit and some real estate or infrastructure investments. The term covers different assets and structures. Check the fund’s holdings and disclosures to learn what exposure you would actually have.'],
  ['When does the 401(k) alternative assets final rule take effect?', 'The final rule was published December 10, 2026, and specifies February 16, 2027, as its effective date. A particular 401(k) plan can have a different timeline for changing its lineup, if it chooses to do so.'],
  ['Will my 401(k) automatically start buying private equity?', 'The rule gives fiduciaries an optional process for selecting plan investments. Any change in your account depends on the choices your plan makes and how it implements them. Check the plan’s notices for changes to future contributions, current balances and default options.'],
  ['How do I find the fees for a new 401(k) option?', 'Start with the plan’s comparative investment fee disclosure and the fund fact sheet. Ask whether the displayed expense figure reflects underlying fund costs, whether separate plan fees apply and what is included in reported performance.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2026-12-11" modified="2026-12-11" image={image} alt={alt} faqs={faqs}
      answer={<>The Labor Department’s final rule gives 401(k) fiduciaries an optional process for choosing investments, including diversified funds that hold alternative assets. It takes effect February 16, 2027. Plan sponsors decide whether to change their lineups. If yours does, check the new fund’s holdings, total costs and trading rules before changing your elections.</>}>
      <h2>What the Labor Department changed</h2>
      <p>The Labor Department announced the final rule on December 8, 2026. The <a href={rule}>Federal Register published it on December 10</a>, with an effective date of February 16, 2027. The rule addresses the duty of prudence under ERISA when fiduciaries select designated investment alternatives for participant-directed individual account plans. That includes ERISA-covered 401(k) plans. The <a href={factSheet}>Labor Department fact sheet</a> describes the scope and the optional safe harbor.</p>
      <p>Earlier guidance had already discussed circumstances in which private equity could be included as a component of a diversified fund. The final rule sets out a process that applies across types of designated investments. It directs attention to performance, fees, liquidity, valuation, benchmarking and complexity. These factors concern the decision-making process. A fund selected through that process can still lose money, and a plan may choose to retain its existing options.</p>
      <p>For a worker, the practical distinction is between the rule’s effective date and an employer’s implementation date. One is set in the regulation. The other depends on decisions and notices from the plan. An article about a federal rule cannot tell you what your employer offers today. Your account’s current investment menu and any dated notice about upcoming changes can answer that question.</p>
      <h2>How to tell if your account would change</h2>
      <h3>Check the fund and the way your money gets there</h3>
      <p>Open the investment elections page and account holdings separately. Your elections show how future contributions are directed. Your holdings show where the money already in the account is invested. These can differ. Write down the exact fund names and any share-class or trust identifiers. A name that appears twice with a different identifier may refer to a different version of a strategy with different costs.</p>
      <p>Read any change notice for the effective date and look for terms such as replacement, mapping, default or opt out. A new option available by election is different from an existing option being replaced. A change to the holdings inside a target-date fund may also leave the fund name unchanged. Ask which of those situations applies and request the document that describes how existing assets and new contributions will be handled.</p>
      <h3>Find the exposure inside the fund</h3>
      <p>Private equity generally means ownership stakes in businesses outside public stock markets. Private credit generally means lending outside the public bond market. Both can appear inside a fund holding other assets. Ask for the target allocation and any permitted range. A small allocation inside a diversified portfolio produces a different exposure from placing the same dollars into a concentrated option. Check what your other funds already hold before adding another position.</p>
      <h2>Compare fees in dollars before comparing returns</h2>
      <p>The <a href={feeGuide}>Labor Department’s guide to 401(k) fees</a> explains investment and plan expenses. Start with the plan’s comparison chart and current fund fact sheet. Put expenses in the same units and note whether the reported performance already reflects investment expenses. Ask about additional costs and whether they are reflected in the displayed figure. Subtracting the same fee twice makes the comparison misleading.</p>
      <p>Consider three hypothetical options with the same 5% annual gross return and annual expenses of 0.10%, 0.40% and 0.80%. In this simplified illustration, net growth equals 5% minus the fee. A $100,000 starting balance grows for 20 years with no contributions, withdrawals, taxes or separate fees. The figures isolate the cost assumption. They do not represent quotes or expected returns for any fund.</p>
      <table>
        <caption>Illustrative effect of annual fund expenses on a $100,000 starting balance</caption>
        <thead><tr><th scope="col">Annual expense</th><th scope="col">Dollars per $1,000 annually</th><th scope="col">Modeled annual growth</th><th scope="col">Balance after 20 years</th></tr></thead>
        <tbody><tr><th scope="row">0.10%</th><td>$1</td><td>4.90%</td><td>$260,321</td></tr>
          <tr><th scope="row">0.40%</th><td>$4</td><td>4.60%</td><td>$245,829</td></tr>
          <tr><th scope="row">0.80%</th><td>$8</td><td>4.20%</td><td>$227,695</td></tr></tbody>
      </table>
      <p>Multiply the starting balance by one plus the modeled growth rate raised to the twentieth power. For example, the middle row uses $100,000 × 1.046 to the twentieth power. Actual expenses can accrue differently and returns vary. The exercise shows how to hold assumptions constant when testing one change. Use the <Link href="/calculators/retirement">retirement savings calculator</Link> to compare growth assumptions for your own time horizon. Use our <Link href="/blog/401k-contribution-per-paycheck">401(k) contribution-per-paycheck guide</Link> if you also want to model changing how much you save.</p>
      <h2>Questions to ask about risk and access</h2>
      <p><strong>How are values set?</strong> Ask how often the underlying holdings are valued, who supplies the estimates and how a change is reflected in the price you see. An asset that trades infrequently may be valued using estimates. A steadier displayed price can reflect fewer observations and should be considered alongside the underlying risk.</p>
      <p><strong>When can you move your money?</strong> Ask how transfers are processed and whether any restrictions apply at the plan or fund level. Find out what happens during a rollover or distribution request. The trading terms of the option you hold and the liquidity of the assets inside it are related questions with potentially different answers.</p>
      <p><strong>What is the comparison benchmark?</strong> Read the benchmark description and consider whether it has comparable exposures. A diversified fund with private holdings can behave differently from a broad stock-only index. Ask which periods the manager reports, what the benchmark includes and whether the performance numbers are presented after investment expenses.</p>
      <p>For example, suppose the notice lists a replacement fund for your current target-date option, but you also direct new contributions to a separate stock fund. Ask whether your existing target-date balance would move, whether any part of your future election would change, and what happens if you choose a different option before the notice deadline. Those questions separate the treatment of money already saved from the treatment of your next paycheck. Use the full names of both funds so the administrator can identify the exact options.</p>
      <p>Keep the current fee chart and the notice together so you can compare the same data points after a change. Record the dates, investment names, fees, underlying exposure and transfer terms. If a notice leaves a practical question unanswered, send it to the plan administrator before making a change. Having the plan’s specific answers is more useful for this decision than relying on the rule announcement alone.</p>
    </ReviewedGuide>
  );
}
