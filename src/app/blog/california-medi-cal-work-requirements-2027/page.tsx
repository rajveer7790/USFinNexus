import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/california-medi-cal-work-requirements-2027';
const url = `https://usfinnexus.com${path}`;
const title = 'California Medi-Cal Work Requirements 2027';
const description = 'California starts Medi-Cal work screening in January 2027. See how the hold-harmless period applies to applications and renewals, and what to do now.';
const image = '/images/california-medi-cal-work-requirements-2027.webp';
const alt = 'Person organizing a letter, pay records and a calendar at a kitchen table';

export const metadata: Metadata = completeEditorialMetadata({
  title, description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: {
    type: 'article', title, description, url, publishedTime: '2027-01-01', modifiedTime: '2027-01-01',
    images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const hoursExamples = [
  { label: 'A. Work only', work: 84, service: 0 },
  { label: 'B. Work and qualifying service', work: 62, service: 18 },
  { label: 'C. Work and qualifying service', work: 55, service: 17 },
];

const faqs: [string, string][] = [
  ['Do the California Medi-Cal work requirements apply to everyone?', 'No. California screens adults ages 19 through 64 in the MAGI New Adult Group. People covered under other Medi-Cal groups are outside this screening. Some people within the New Adult Group are excluded or can meet an exception. Ask your county which category applies to you.'],
  ['Can I still apply for Medi-Cal if I am out of work?', 'Yes. Apply if you need coverage and answer the application questions. Under California’s published hold-harmless instructions, covered applications received January 1 through June 30 are protected from denial based solely on the work rule. You still have to qualify under the other Medi-Cal rules.'],
  ['What if I apply in June and get a decision in July?', 'California’s county instructions use the application’s receipt date. An application received through June 30 remains subject to the hold-harmless policy even if the county processes it in July or later. Keep proof of receipt and respond to requests about other eligibility factors.'],
  ['Is July 1 a cutoff for everyone already on Medi-Cal?', 'No. California’s published instructions apply the protection to renewals initiated from January through June, generally renewals due March through August. September is the first scheduled renewal month in which work-rule noncompliance may lead to loss of coverage under that schedule. Other eligibility requirements still apply.'],
  ['Does half-time school count for the Medi-Cal work requirement?', 'Enrollment at least half-time in a qualifying education program can meet the rule. Your school determines half-time status. Under the updated state instructions, some hours from a qualifying program below half-time can be combined with other qualifying activity.'],
  ['What should I do if my notice says my Medi-Cal is ending?', 'Read the reason, effective date and hearing instructions on the Notice of Action. Contact the county to clarify the reason and, if you disagree, follow the hearing instructions and deadlines on your notice. Keep the letter and proof of any response.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2027-01-01" modified="2027-01-01" image={image} alt={alt} faqs={faqs}
      answer={<>California began screening certain Medi-Cal adults for work or other qualifying activity on <strong>January 1, 2027</strong>. State instructions provide a temporary protection against losing or being denied coverage solely because of the work rule. Apply if you need coverage, complete any renewal you receive, and ask your county which dates apply to your case.</>}
    >
      <h2>What changes in January</h2>
      <p>California counties start asking work and community engagement questions at application and begin checking certain existing cases when they come up for renewal. These checks apply to people ages 19 through 64 in the Medi-Cal category called the <strong>MAGI New Adult Group</strong>. The state’s <a href="https://www.dhcs.ca.gov/wp-content/uploads/2026/12/ACWDL-26-28.pdf">December 16 hold-harmless instructions for counties</a> say to continue the normal eligibility process while screening for the work rule. If compliance is the only thing the county cannot verify in a protected case, the state directs the county to continue processing the case.</p>
      <p>Los Angeles County <a href="https://lacounty.gov/2026/12/28/medi-cal-is-changing-on-january-1-2027/">announced the January through June transition on December 28</a>. California’s <a href="https://www.dhcs.ca.gov/wp-content/uploads/2026/12/HR1-Implementation-Plan-121626-119f13.pdf">state implementation plan</a> describes the federal approval condition for the mitigation plan. The dates here reflect the state’s published county instructions as reviewed January 1. Check with your county for the current instructions if you receive a notice that seems inconsistent with them. The work-rule protection does not resolve missing paperwork, excess income or another eligibility issue.</p>

      <h2>Which date matters for your case?</h2>
      <p>For a new application, look at the date the county <strong>received</strong> it. For a current member, the state uses when the county <strong>initiated</strong> the renewal. Under the December 16 instructions, counties start checking available records two months before the scheduled renewal month. That difference explains why someone with an August renewal can be covered by a transition that ends in June.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption>California’s published 2027 work-rule transition. Each row assumes the person meets all other eligibility requirements.</caption>
          <thead><tr><th scope="col">Your situation</th><th scope="col">Date the county uses</th><th scope="col">What to expect under state guidance</th></tr></thead>
          <tbody>
            <tr><th scope="row">You apply in June and the case is decided in July</th><td>June receipt date</td><td>The application remains under the hold-harmless policy.</td></tr>
            <tr><th scope="row">Your renewal is scheduled for August</th><td>June initiation under the usual two-month schedule</td><td>The renewal is in the protected group. Return the packet if the county needs other information.</td></tr>
            <tr><th scope="row">Your renewal is scheduled for September</th><td>July initiation under the usual schedule</td><td>This is the first scheduled cohort that may lose coverage over the work rule, under the published plan. Check the latest county notice.</td></tr>
          </tbody>
        </table>
      </div>
      <p>California’s <a href="https://www.dhcs.ca.gov/wp-content/uploads/2026/12/ACWDL-2026-29.pdf">updated work-rule instructions</a> say the county system will move to the updated federal-rule procedures no sooner than July 1, after the state confirms its systems are ready and issues further guidance. July 1 is therefore a date to check for updates. A protected June application can still be approved under the transition in July. The state generally rechecks work-rule status at the next scheduled renewal for people approved with the temporary exemption.</p>

      <h2>Find out whether the work rule applies to you</h2>
      <h3>Ask for your Medi-Cal eligibility category</h3>
      <p>Start with the coverage category for the person on the notice. Members of the same household may have different coverage categories, so a letter about an adult does not by itself change a child’s coverage. The state directs counties to leave people in other coverage groups out of work-rule screening. If you are unsure whether you are in the New Adult Group, ask your county before trying to calculate hours.</p>
      <h3>Ask about exclusions and exceptions before logging hours</h3>
      <p>The <a href="https://www.dhcs.ca.gov/medi-cal/updates/work-rules/">state’s public work-rule guide</a> lists examples that include certain parents or caregivers of a child age 13 or younger who lives with them, people caring for someone with a disability or serious health problem, and some people with health conditions. The county can tell you what applies, how it already verifies the information, and what documentation it needs from you. If a job ended or your county’s labor market is weak, ask whether a short-term hardship exception fits. California published a <a href="https://www.dhcs.ca.gov/wp-content/uploads/2026/12/MEDIL-2026-36.pdf">county list and methodology</a> for the high-unemployment exception. Check the current list before relying on it.</p>

      <h2>How the 80-hour rule can work</h2>
      <p>If you are subject to the work rule, the updated state instructions describe several ways to meet it. They include paid work, qualifying work programs and structured community service through an eligible organization. Half-time enrollment in a qualifying school program is a separate way to meet the rule. If you attend less than half-time, some qualifying class participation can contribute hours toward the combined total. Confirm the program, month and evidence with your county before relying on this calculation.</p>
      <p>For example, a volunteer coordinator may be able to confirm the dates and hours you spent in a structured nonprofit program. Helping a neighbor informally does not qualify as community service under the updated instructions. If you work irregular shifts, keep each month’s records apart so the county can see when the work happened. Ask how your earnings or seasonal income may be evaluated if the hours route gives an incomplete picture.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption>Illustrative hours in one calendar month. Assume the county accepts all listed hours and applies the 80-hour activity pathway. Source for the rule: DHCS letter 26-29, December 16, 2026.</caption>
          <thead><tr><th scope="col">Example</th><th scope="col">Work hours</th><th scope="col">Service hours</th><th scope="col">Total hours</th><th scope="col">Compared with 80 hours</th></tr></thead>
          <tbody>{hoursExamples.map(({ label, work, service }) => {
            const total = work + service;
            return <tr key={label}><th scope="row">{label}</th><td>{work}</td><td>{service}</td><td>{total}</td><td>{total < 80 ? `${80 - total} short` : 'Meets the hours threshold'}</td></tr>;
          })}</tbody>
        </table>
      </div>
      <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
        <figcaption className="font-semibold">Illustrative qualifying hours in one calendar month</figcaption>
        <div aria-hidden="true" className="mt-3 space-y-3">
          {hoursExamples.map(({ label, work, service }) => (
            <div key={label}>
              <div className="flex justify-between gap-2 text-sm"><span>{label}</span><span>{work + service} hours</span></div>
              <div className="relative mt-1 h-4 rounded bg-slate-100">
                <div className="h-full rounded bg-blue-600" style={{ width: `${work + service}%` }} />
                <div className="absolute inset-y-0 left-[80%] w-0.5 bg-slate-900" />
              </div>
            </div>
          ))}
          <p className="text-xs">Scale: 0 to 100 hours. Dark mark: 80-hour threshold.</p>
        </div>
        <p className="mt-3 text-sm">A totals 84 hours, B reaches 80, and C totals 72. Hours are hypothetical. The threshold comes from California DHCS’s December 16, 2026 guidance.</p>
      </figure>

      <h2>What to do now if you need to keep coverage</h2>
      <ol className="list-decimal pl-5">
        <li><strong>Apply or renew on time.</strong> If you are uninsured and need coverage, use the <a href="https://www.dhcs.ca.gov/medi-cal/apply/">official Medi-Cal application page</a> to find BenefitsCal, Covered California or your county. If you already have coverage, update your mailing address and check the renewal date in your account or county paperwork.</li>
        <li><strong>Separate the reason for each request.</strong> Call the county if you cannot tell whether a request is about the work rule or another requirement such as income. During the published transition the county can still ask for normal eligibility information. Save the entire letter and the confirmation for anything you submit.</li>
        <li><strong>Keep proof that fits your situation.</strong> Save current pay records, a program participation statement or a document showing school enrollment if those are relevant to you. Keep a copy of submitted material rather than sending originals unless the county instructs you to. Ask whether a record already on file is enough before paying to replace a document.</li>
        <li><strong>Read any denial or closure notice immediately.</strong> A <a href="https://www.dhcs.ca.gov/services/medi-cal-resources/medi-cal-eligibility-division/medi-cal-notice-of-action-noa-frequently-asked-questions/">Medi-Cal Notice of Action</a> should explain the decision and appeal rights. If you disagree, follow the notice and the <a href="https://www.dhcs.ca.gov/services/medi-cal-resources/medi-cal-fair-hearing/">state’s fair-hearing instructions</a>. Ask about deadlines for keeping coverage while the case is reviewed. A telephone inquiry by itself does not replace the hearing process.</li>
      </ol>
      <p>If your household is worried about a coverage change, use the <Link href="/calculators/budget">monthly household budget calculator</Link> to track real expenses like transportation to appointments and any coverage costs you can confirm. Keep uncertain bills separate from amounts already due. The calculator can help with cash planning while you work with the county on eligibility.</p>
      <p>If you are helping family in another state, keep the two sets of notices apart. The <Link href="/blog/iowa-medicaid-work-requirements">Iowa Medicaid guide to which months count</Link> shows how a different state handles records and renewals. Use the California timeline and your county paperwork for a Medi-Cal case.</p>
    </ReviewedGuide>
  );
}
