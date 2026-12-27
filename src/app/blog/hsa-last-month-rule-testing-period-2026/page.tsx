import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/hsa-last-month-rule-testing-period-2026';
const url = 'https://usfinnexus.com' + path;
const title = 'HSA Last-Month Rule and Testing Period: 2026 Guide';
const description = 'Eligible for an HSA on December 1? See how the last-month rule allows a full-year 2026 limit, the testing period through December 2027, and the tax if you fail it.';
const image = '/images/hsa-last-month-rule-testing-period-2026.webp';
const alt = 'Calendar page showing December beside a health savings account card and a calculator on a desk';
const pub969 = 'https://www.irs.gov/publications/p969';
const i8889 = 'https://www.irs.gov/instructions/i8889';
const form8889 = 'https://www.irs.gov/forms-pubs/about-form-8889';
const rp2519 = 'https://www.irs.gov/pub/irs-drop/rp-25-19.pdf';
const n2605 = 'https://www.irs.gov/pub/irs-drop/n-26-05.pdf';
const rp2624 = 'https://www.irs.gov/pub/irs-drop/rp-26-24.pdf';
const ssaMedicare = 'https://www.ssa.gov/benefits/medicare/';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  alternates: { canonical: url },
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  openGraph: {
    type: 'article', title, description, url,
    publishedTime: '2026-12-27', modifiedTime: '2026-12-27',
    images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }],
  },
});

const faqs: [string, string][] = [
  ['What is the HSA last-month rule?', 'If you are an eligible individual on December 1, the IRS treats you as eligible for the whole year. You may then contribute the full annual limit for that year instead of a prorated amount, as long as you stay eligible through the testing period that follows. If your coverage changed, compare the ordinary monthly limit against the full-year limit based on December 1 coverage and use the higher amount.'],
  ['How long is the HSA testing period?', 'It runs from December 1 of the year you used the rule through December 31 of the following year. For a 2026 last-month rule contribution, the period ends December 31, 2027. You must remain an eligible individual during all of it, apart from limited exceptions such as death or disability.'],
  ['What happens if I fail the HSA testing period?', 'You include in income the extra amount you contributed because of the rule, meaning the part above your prorated limit. You also owe a 10% additional tax on that amount. It is reported for the year you stop being eligible, on Form 8889, not for the year of the contribution.'],
  ['Can I use the last-month rule if I enroll in an HDHP on December 1?', 'Yes, if you meet every eligibility requirement on December 1, including qualifying coverage, no disqualifying other coverage, no Medicare and not being eligible to be claimed as a dependent. You can then contribute up to the full limit, but you must pass the testing period, so confirm your plan will stay qualified.'],
  ['Does the last-month rule apply if I am already covered all year?', 'If you were eligible all year with the same coverage type, you do not need it. If you switched from self-only to family coverage or vice versa, compare the ordinary monthly limit with the December 1 full-year limit. The testing period applies to contributions you could make only because of the last-month rule.'],
  ['Can I contribute for 2026 after December 31?', 'Yes. You can generally make 2026 HSA contributions until the federal tax filing deadline, April 15, 2027, without extensions. Tell your custodian the deposit is for 2026. Employer deposits count toward the same annual limit, so subtract them before you decide how much to add.'],
];

const scenarios = [
  { start: 'January 1, 2026', months: 12, prorated: 4400, withRule: 4400, note: 'Rule not needed' },
  { start: 'July 1, 2026', months: 6, prorated: 2200, withRule: 4400, note: 'Rule adds $2,200' },
  { start: 'October 1, 2026', months: 3, prorated: 1100, withRule: 4400, note: 'Rule adds $3,300' },
  { start: 'December 1, 2026', months: 1, prorated: 366.67, withRule: 4400, note: 'Rule adds $4,033.33' },
];
const usd = (n: number) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });

export default function Page() {
  return <ReviewedGuide title={title} description={description} path={path} published="2026-12-27" modified="2026-12-27"
    image={image} alt={alt} faqs={faqs}
    answer={<>The HSA last-month rule lets you contribute the full-year limit for 2026 if you are an eligible individual on December 1, even though you were covered for only part of the year. The catch is a testing period from December 1, 2026 through December 31, 2027. Fail it and the extra amount becomes income plus a 10% additional tax.</>}>
    <aside className="my-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 sm:px-5" aria-label="Key takeaways">
      <p className="!my-0"><strong>Key takeaways</strong></p>
      <ul className="!mb-0">
        <li>Eligible on December 1, 2026? You can generally treat 2026 as a full eligible year and use the full limit: $4,400 self-only or $8,750 family, plus $1,000 catch-up at 55 or older.</li>
        <li>The testing period ends December 31, 2027. Stay eligible for all of it.</li>
        <li>Failing means the extra contribution is taxable income plus a 10% additional tax, with limited exceptions.</li>
        <li>Medicare enrollment, dropping an HDHP or becoming covered by a disqualifying plan can all end eligibility.</li>
      </ul>
    </aside>
    <h2>What is the HSA last-month rule?</h2>
    <p>A health savings account limit is normally prorated by month. For each month you qualify on its first day, add one twelfth of the annual limit for that month’s coverage type. The last-month rule is an exception explained in <a href={pub969}>IRS Publication 969</a>. If you are eligible on December 1, you are treated as eligible for the entire year, which can allow the full annual limit for your December 1 coverage type. If coverage changed, compare that amount with the ordinary monthly worksheet and use the higher limit.</p>
    <p>For 2026, <a href={rp2519}>Revenue Procedure 2025-19</a> sets the basic limits at $4,400 for self-only coverage and $8,750 for family coverage. Someone age 55 or older by the end of the year can add a $1,000 catch-up. The same Revenue Procedure sets the 2026 high-deductible health plan (HDHP) minimums at a $1,700 deductible for self-only and $3,400 for family. Our <Link href="/blog/hsa-contribution-limits-2026">2026 HSA contribution limits guide</Link> covers the full set of numbers and the coverage changes that began in 2026, including those in <a href={n2605}>IRS Notice 2026-05</a>.</p>
    <p>Because today is December 27, 2026, December 1 has already passed. If you were an eligible individual that day, the rule is available to you right now, and you have until the federal filing deadline in April 2027 to make the contribution for 2026.</p>
    <h2>Who does the last-month rule affect?</h2>
    <p>It matters most for people whose coverage starts after January 1. Think of someone who joined an HDHP at open enrollment, switched jobs mid-year, or lost a spouse’s non-HDHP coverage. It matters little for someone covered since January 1, who already qualifies for the full limit.</p>
    <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
      <table className="my-0 w-full text-sm">
        <caption className="px-3 py-3 text-left">2026 self-only limit by HDHP start date, no catch-up, still eligible on December 1</caption>
        <thead><tr><th scope="col" className="px-3 py-2">HDHP starts</th><th scope="col" className="px-3 py-2">Eligible months</th><th scope="col" className="px-3 py-2">Prorated limit</th><th scope="col" className="px-3 py-2">With last-month rule</th><th scope="col" className="px-3 py-2">Effect</th></tr></thead>
        <tbody>{scenarios.map(s => <tr key={s.start}><th scope="row" className="px-3 py-2">{s.start}</th><td className="px-3 py-2">{s.months}</td><td className="px-3 py-2">{usd(s.prorated)}</td><td className="px-3 py-2">{usd(s.withRule)}</td><td className="px-3 py-2">{s.note}</td></tr>)}</tbody>
      </table>
    </div>
    <p>The prorated column is $4,400 × months ÷ 12. Family coverage works the same way with $8,750. The calculation assumes you meet every other eligibility test, which the next sections cover. An employer’s deposits count toward the same limit, so subtract them from the amount in the table before adding your own money.</p>
    <h2>What is the HSA testing period?</h2>
    <p>The testing period is the price of the rule. It starts on December 1 of the year you used the rule and ends on December 31 of the following year. For 2026 contributions, that is December 1, 2026 through December 31, 2027: December itself plus the 12 months that follow. During that time you must remain an eligible individual. The <a href={i8889}>Form 8889 instructions</a> describe the test and where to report a failure.</p>
    <p>Staying eligible means keeping a qualifying HDHP, avoiding disqualifying other health coverage, staying out of Medicare and not being eligible to be claimed as someone else’s dependent. Ask your plan administrator whether the plan is HSA-qualified for every month of 2027, because some employers change plans at open enrollment. Our <Link href="/blog/hsa-contribution-limits-2027">2027 HSA limits guide</Link> lists the 2027 numbers set in <a href={rp2624}>Revenue Procedure 2026-24</a>.</p>
    <h2>What happens if you fail the testing period?</h2>
    <p>If you stop being eligible before the period ends, you generally include in income the amount you were able to contribute only because of the last-month rule. That means the part of your contributions above what monthly proration would have allowed. You also owe a 10% additional tax on that same amount. You report both on Form 8889, in the tax year you failed, not in the year of the contribution, as explained in the <a href={form8889}>Form 8889 page</a> and its instructions. The IRS provides exceptions for ceasing to be eligible because of death or disability.</p>
    <p>Failing the test is a different problem from over-contributing. A contribution above your allowed limit is an excess contribution with its own correction path, covered in our <Link href="/blog/hsa-excess-contributions-2026">excess HSA contributions guide</Link>. A last-month rule contribution is allowed when made. It only becomes taxable if you later fail.</p>
    <h2>Worked example: a December 1 enrollee who leaves the plan</h2>
    <p>Assume Jordan, a hypothetical 40-year-old with self-only coverage, enrolls in a qualifying HDHP on December 1, 2026, and has no employer deposits. Jordan uses the last-month rule and contributes the full $4,400 by April 15, 2027.</p>
    <ul>
      <li>Prorated limit for one month: $4,400 ÷ 12 = <strong>$366.67</strong></li>
      <li>Extra amount from the rule: $4,400 − $366.67 = <strong>$4,033.33</strong></li>
      <li>10% additional tax if Jordan fails the test: $4,033.33 × 0.10 = <strong>$403.33</strong></li>
    </ul>
    <p>Suppose Jordan switches to a non-qualifying plan on June 1, 2027. That fails the testing period. Jordan reports $4,033.33 as income on the 2027 return. At a hypothetical 22% federal bracket that adds about $887.33 of regular tax ($4,033.33 × 0.22), plus the $403.33 additional tax, for roughly $1,290.66 before state tax. The $366.67 Jordan was entitled to for December 2026 is not part of the inclusion. These are illustrations; your own tax depends on your bracket and return. The <Link href="/calculators/income-tax">income tax calculator</Link> can help you estimate how added income changes your bill, but it cannot prepare Form 8889.</p>
    <h2>How does Medicare affect the last-month rule?</h2>
    <p>Medicare ends HSA contribution eligibility for the months you are covered. Enrolling in Medicare during the testing period generally ends your eligibility and can count as a failure. Premium-free Part A can also start retroactively, up to six months back for people who delay enrollment past age 65, so check your coverage start date with the <a href={ssaMedicare}>Social Security Administration’s Medicare page</a>. If you are 64 or older, read our guide on <Link href="/blog/hsa-medicare-when-to-stop-contributions">when to stop HSA contributions before Medicare</Link> before using the rule.</p>
    <h2>Is the last-month rule automatic, and what about catch-up and employer deposits?</h2>
    <p>You choose it when you figure your limit on Form 8889, so it is not automatic. Nothing forces you to use it, and prorating instead is a legitimate choice if you are unsure about 2027. The catch-up works the same way. A person who is 55 or older at the end of 2026 and eligible on December 1 can generally add the full $1,000, so the 2026 maximum for self-only coverage becomes $5,400. A prorated catch-up would be only $1,000 ÷ 12 per month, or $83.33 a month.</p>
    <p>Employer deposits, including payroll deductions through a cafeteria plan, count toward the same annual limit. If your employer put $1,200 into your account for 2026 and you use the rule with self-only coverage, your own room is $4,400 − $1,200 = $3,200. Counting employer money twice is a common mistake, so check your year-end pay stub and HSA statement. If you land above the limit, the correction path is different from a testing failure.</p>
    <h2>What about married couples, family coverage and a spouse’s HSA?</h2>
    <p>If your coverage changed during 2026, use the higher of the ordinary monthly calculation or the full-year limit based on December 1 coverage. For example, an unmarried person under 55, eligible with family coverage from January through November and self-only coverage in December, has an ordinary limit of (11 × $8,750 + $4,400) ÷ 12 = $8,387.50. That exceeds the December self-only limit of $4,400; contributions up to the ordinary limit do not rely on the last-month rule.</p>
    <p>For a different example, assume eligibility begins December 1 with family coverage. Then the prorated amount for one month is $8,750 ÷ 12 = $729.17, so the rule would add $8,020.83, and a failure would carry a 10% additional tax of about $802.08 on that amount. If both spouses are eligible and either has family coverage, they generally divide the family limit between them, though each spouse age 55 or older can add a separate catch-up to their own account. The rule applies to each person’s own eligibility, so one spouse can fail the test without affecting the other’s account. Because shared-limit rules are easy to get wrong, work out each person’s numbers separately before depositing.</p>
    <h2>What if my plan or job changes during 2027?</h2>
    <p>Changing jobs is fine if the new coverage is also a qualifying HDHP and nothing else disqualifies you. Trouble starts when the new employer offers only a traditional plan, when a spouse’s general-purpose health FSA covers you, or when you enroll in Medicare. Before open enrollment ends, ask whether each option is HSA-qualified. Our <Link href="/blog/hsa-contribution-limits-2026">2026 limits guide</Link> explains the expanded 2026 plan types, including certain bronze and catastrophic marketplace plans, so check the list before assuming that a plan fails. Keep your plan documents for 2027 in the same folder as your 2026 Form 8889 so you can prove coverage if the IRS asks.</p>
    <h2>How do I use the rule correctly?</h2>
    <ol>
      <li>Confirm you were an eligible individual on December 1: qualifying HDHP, no disqualifying coverage, no Medicare, cannot be claimed as a dependent.</li>
      <li>Compare your ordinary monthly limit with the full-year December 1 limit, apply any catch-up and shared-limit rules, then subtract employer deposits.</li>
      <li>Contribute by April 15, 2027 and tell the custodian the deposit is for 2026.</li>
      <li>Put a reminder on your calendar for December 31, 2027 and keep proof of qualifying coverage for every month.</li>
      <li>Report the contribution on Form 8889 with your 2026 return.</li>
    </ol>
    <p>If the rule does not fit your plans, for example because you expect to retire or change coverage in 2027, contribute only the prorated amount and avoid the testing problem altogether. A tax professional can check the month-by-month math before you file.</p>
  </ReviewedGuide>;
}
