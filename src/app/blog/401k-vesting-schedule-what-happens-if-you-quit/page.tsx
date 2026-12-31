import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/401k-vesting-schedule-what-happens-if-you-quit';
const url = `https://usfinnexus.com${path}`;
const title = '401(k) Vesting Schedule: What You Keep If You Quit';
const description = 'Quitting before your match vests can cost you real money. See the 3-year cliff and 6-year graded schedules, a worked example and how to check your plan.';
const image = '/images/401k-vesting-schedule-what-happens-if-you-quit.webp';
const alt = 'Ascending stacks of coins in front of a retirement statement on a desk';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', title, description, url, publishedTime: '2026-12-31', modifiedTime: '2026-12-31', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['What does vested mean in a 401(k)?', 'Vested means the money is yours to keep. Your own contributions are always 100% vested. Employer contributions can follow a schedule, and you keep only the vested share if you leave. Once a dollar is vested, the employer cannot take it back for any reason.'],
  ['What is the longest vesting schedule a 401(k) can have?', 'For employer matching contributions, the IRS describes two longest periods: 3-year cliff vesting, where you go from 0% to 100% at 3 years of service, or 6-year graded vesting, with 20% at 2 years rising 20% a year to 100% at 6. A plan can vest faster, including immediately.'],
  ['What happens to unvested 401(k) money when I quit?', 'The unvested part may be forfeited when you leave, and the plan can use it to pay plan costs or reduce future employer contributions. Your own deferrals and any vested employer money stay in your account. Check your plan document for the exact timing.'],
  ['Is my 401(k) match vested right away?', 'Only if your plan says so. Some plans, such as SIMPLE 401(k) and traditional safe harbor plans, require matching contributions to be 100% vested when made. Other plans use a schedule. Your plan summary or the plan administrator can tell you which rule applies to you.'],
  ['How do I count years of service for vesting?', 'The IRS says a year of service is defined by the plan, generally 1,000 hours worked over 12 months. Because plans set their own counting rules, ask the administrator how many years you have and the date your next vesting step arrives.'],
  ['What happens if my employer ends the 401(k) plan?', 'The IRS says full vesting is required when a plan terminates. Affected participants must be fully vested in the amounts credited to their accounts. If your employer closes, see our guide on what to do next, including how to roll the money over.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2026-12-31" modified="2026-12-31" image={image} alt={alt} faqs={faqs}
      answer={<>Your own 401(k) contributions are always yours. Employer matching money follows your plan&apos;s vesting schedule, which by IRS limits is at most <strong>3-year cliff vesting or 6-year graded vesting</strong>. If you leave early, you may forfeit the unvested part. Check your plan&apos;s schedule and your service date before giving notice.</>}
    >
      <div className="not-prose my-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-slate-900"><p className="font-bold">Key takeaways</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm"><li>Your own deferrals and their earnings are always 100% vested.</li><li>Employer match can vest on a cliff (all at once) or on a graded schedule (step by step).</li><li>Leaving a few weeks before a vesting date can cost thousands of dollars.</li><li>A plan shutdown forces full vesting, so a closing employer is a special case.</li></ul></div>

      <h2>What does it mean to be vested in a 401(k)?</h2>
      <p>Vesting is the share of your account you own. The IRS says an employee&apos;s own contributions, such as salary deferrals, are <a href="https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-vesting">always 100% vested</a>. Employer contributions can be subject to a schedule. A 100% vested employee owns the money and the employer cannot forfeit or take it back for any reason.</p>

      <h2>How long can a vesting schedule be?</h2>
      <p>According to the IRS <a href="https://www.irs.gov/retirement-plans/issue-snapshot-vesting-schedules-for-matching-contributions">issue snapshot on vesting schedules for matching contributions</a> (last reviewed June 28, 2026), these are the longest periods a plan may use for matching money. A plan can be more generous.</p>
      <div className="overflow-x-auto"><table className="w-full text-sm [&_caption]:text-left [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]"><caption>Longest allowed vesting schedules for employer matching contributions</caption><thead><tr><th scope="col">Years of service</th><th scope="col">3-year cliff</th><th scope="col">6-year graded</th></tr></thead><tbody>
<tr><th scope="row">Under 2</th><td>0%</td><td>0%</td></tr>
<tr><th scope="row">2</th><td>0%</td><td>20%</td></tr>
<tr><th scope="row">3</th><td>100%</td><td>40%</td></tr>
<tr><th scope="row">4</th><td>100%</td><td>60%</td></tr>
<tr><th scope="row">5</th><td>100%</td><td>80%</td></tr>
<tr><th scope="row">6</th><td>100%</td><td>100%</td></tr>
</tbody></table></div>
      <p>Some plans vest right away. The IRS says matching contributions in a SIMPLE 401(k) must be fully vested when made, and those in a traditional safe harbor 401(k) must be 100% vested at all times. A QACA safe harbor plan can require up to 2 years of service.</p>

      <h2>Worked example: what does leaving early cost?</h2>
      <p>Suppose you earn $60,000 and your employer matches 100% of the first 4% you contribute. That is $2,400 a year in employer money. The figures below ignore investment gains and were checked by running the arithmetic.</p>
      <div className="overflow-x-auto"><table className="w-full text-sm [&_caption]:text-left [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]"><caption>Example: employer match you keep, by when you leave ($2,400 match a year)</caption><thead><tr><th scope="col">When you leave</th><th scope="col">Match earned so far</th><th scope="col">Kept with 3-year cliff</th><th scope="col">Kept with 6-year graded</th></tr></thead><tbody>
<tr><th scope="row">After 2 years, 6 months</th><td>$6,000</td><td>$0</td><td>$1,200 (20%)</td></tr>
<tr><th scope="row">After 3 years</th><td>$7,200</td><td>$7,200 (100%)</td><td>$2,880 (40%)</td></tr>
<tr><th scope="row">After 4 years</th><td>$9,600</td><td>$9,600 (100%)</td><td>$5,760 (60%)</td></tr>
</tbody></table></div>
      <p>Under the cliff schedule, leaving at 2 years and 6 months forfeits all $6,000 of match, while staying until your third anniversary secures $7,200. That is a gap of $7,200 for six months of work. Under the graded schedule the penalty for leaving early is smaller but still real. Plug your own numbers into the <Link href="/calculators/retirement">retirement calculator</Link>.</p>

      <h2>What happens to unvested money when I leave?</h2>
      <p>The IRS says amounts that are not vested may be forfeited when you are paid your account balance, for example when you leave the job. They may also be forfeited if you do not work more than 500 hours in a year for five years. Vested amounts stay yours. Your own contributions, plus the vested part of the match and the earnings on them, can be left in the plan, rolled to an IRA or a new employer plan, or cashed out with taxes and possibly a penalty. Our <Link href="/blog/retirement-savings-lost-and-found">retirement savings lost and found guide</Link> helps if you cannot locate an old account.</p>

      <h2>How do I find my vesting schedule?</h2>
      <ol className="list-decimal pl-5">
        <li><strong>Log in to your 401(k) account.</strong> Many show a vested balance next to the total balance.</li>
        <li><strong>Read the Summary Plan Description.</strong> Your employer must give you this. It lists the vesting schedule and how service is counted.</li>
        <li><strong>Ask HR or the plan administrator</strong> for your service date and the date your next vesting step arrives.</li>
        <li><strong>Check true-ups.</strong> Some plans pay the match at year end only if you are employed on the last day. See <Link href="/blog/401k-true-up-match-2026">how a 401(k) true-up match works</Link>.</li>
      </ol>

      <h2>Should I stay for the vesting date?</h2>
      <p>It depends on the numbers. Compare the unvested dollars you would lose to what a new job offers in pay, benefits and its own match. A new employer&apos;s match may start with its own vesting clock, so a bigger salary can still come with a lower net benefit. Also check any <Link href="/blog/401k-loan-vs-hardship-withdrawal-2026">401(k) loan</Link> you owe, because leaving can make it due. Contribution limits for next year are in our <Link href="/blog/401k-contribution-limits-2027">2027 401(k) limits guide</Link>.</p>

      <h2>What if my employer closes the plan?</h2>
      <p>The IRS says all employees must be fully vested when the plan is terminated. A partial termination can also require full vesting for affected participants. Read <Link href="/blog/employer-closed-401k-what-to-do">what to do when your employer closes your 401(k)</Link> for the recovery steps.</p>

      <h2>Worked example: is waiting for the vesting date worth it?</h2>
      <p>Take the same 3-year cliff plan with a $2,400 match each year. You are 2 years and 8 months in, so you have earned $2,400 x 2.67 = about $6,400 of match, and none of it is vested. A new employer offers $4,000 more in salary. If you leave now, you forfeit the $6,400. If you wait four months until your third anniversary, the whole match, about $7,200, vests. In those four months the extra salary would have been worth about $4,000 / 3 = $1,333. Waiting is worth roughly $7,200 - $1,333 = $5,867 more in this simplified case. The numbers change if the new job also offers a signing bonus, a faster vesting schedule or a larger match, so run your own comparison.</p>
      <h2>What questions should I ask HR or the plan administrator?</h2>
      <ul className="list-disc pl-5">
        <li>What is my current vested percentage, in dollars and as a percent?</li>
        <li>Is the schedule a cliff or graded, and which date counts as my service start?</li>
        <li>How does the plan count a year of service, and are there any breaks that reset it?</li>
        <li>What happens to my unvested balance if I leave, and how soon is it forfeited?</li>
        <li>Is the match vested immediately for some contributions, such as safe harbor money?</li>
        <li>Do I have any plan loan that would come due if I leave?</li>
      </ul>
      <h2>Should I roll my vested balance over when I leave?</h2>
      <p>Your vested balance is yours, and you generally choose between leaving it in the plan, rolling it into an IRA or a new employer plan, or taking cash. A rollover that moves money directly between accounts generally avoids tax withholding, while cashing out can trigger income tax and, for people under 59 and a half, an additional tax unless an exception applies. Compare fees and investment choices before deciding. If you want to model how a balance grows over time, use the <Link href="/calculators/retirement">retirement calculator</Link>, and read our <Link href="/blog/roth-401k-catch-up-rule-2026">Roth 401(k) catch-up rule guide</Link> if you are in your 50s.</p>
      <h2>Does vesting apply to my employer&apos;s profit-sharing or non-match contributions?</h2>
      <p>The IRS treats employer contributions as a group that can be subject to a vesting schedule, while your own deferrals are always vested. Many plans apply the same schedule to the match and to any other employer money, but some plans use different rules for different contribution types. Plan documents control, so ask the administrator for the schedule that applies to each type of employer contribution in your account. Also remember that vesting is a separate question from the plan&apos;s eligibility rules, which decide when you can start receiving a match at all. Our <Link href="/blog/401k-contribution-per-paycheck">401(k) contribution per paycheck guide</Link> shows how to capture a full match across the year.</p>
      <h2>Sources</h2>
      <p>IRS <a href="https://www.irs.gov/retirement-plans/issue-snapshot-vesting-schedules-for-matching-contributions">Issue Snapshot: vesting schedules for matching contributions</a> and <a href="https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-vesting">Retirement Topics: vesting</a> (last reviewed April 8, 2026), plus <a href="https://www.law.cornell.edu/uscode/text/26/411">26 U.S.C. 411</a> for the statute, the <a href="https://www.dol.gov/agencies/ebsa/laws-and-regulations/laws/erisa">Department of Labor&apos;s ERISA overview</a> and <a href="https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-401k-and-profit-sharing-plan-contribution-limits">IRS contribution limits</a>. Checked December 31, 2026. Your plan document controls, and the plan may be more generous than the maximum schedules above. We chose some questions from titles and previews of public search results and forum posts. They are not a source for any rule on this page.</p>
    </ReviewedGuide>
  );
}
