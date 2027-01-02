import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import AfterTaxRoomCalculator from './AfterTaxRoomCalculator';

const path = '/blog/mega-backdoor-roth-ira-guide-2026';
const url = `https://usfinnexus.com${path}`;
const title = 'Mega Backdoor Roth 2027: Limits, Room and Plan Rules';
const description = 'Find your 2027 mega backdoor Roth room with a calculator, check whether your 401(k) allows it, and avoid the tax and refund problems people run into.';
const image = '/images/mega-backdoor-roth-ira-guide-2026.webp';
const alt = '2027 overall 401(k) limit of 75,000 dollars split into 25,500 dollars of employee deferrals, 9,000 dollars of employer money and 40,500 dollars of after-tax room';

export const metadata: Metadata = completeEditorialMetadata({
  title, description, authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', title, description, url, publishedTime: '2026-05-07', modifiedTime: '2027-01-02', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['What is the mega backdoor Roth limit for 2027?', 'There is no separate limit. Your after-tax room is what is left of the $75,000 overall 401(k) limit after your own deferrals and employer money. With $25,500 of deferrals and $9,000 from your employer, $40,500 is left. Your plan may allow less.'],
  ['Does every 401(k) allow a mega backdoor Roth?', 'No. The plan must accept after-tax contributions beyond normal deferrals. It must also let you move that money to Roth, either inside the plan or by rollover while you still work there.'],
  ['Is an after-tax contribution the same as a Roth 401(k) contribution?', 'No. Roth 401(k) deferrals share the $25,500 employee limit. After-tax contributions are a third type with their own rules. Until you convert them, their earnings are taxable when withdrawn.'],
  ['Can I do a mega backdoor Roth and a regular backdoor Roth?', 'Yes, if you meet the rules for each. They use different limits. The regular version uses the IRA limit, and the mega version uses your workplace plan limit.'],
  ['Do I pay tax on a mega backdoor Roth conversion?', 'You do not pay tax again on the after-tax dollars. You do owe income tax on any earnings you convert to Roth. Converting soon after each contribution keeps those earnings small.'],
  ['Can my after-tax contributions be refunded?', 'Yes. After-tax money counts in a yearly fairness test called the ACP test. If the plan fails, it may have to return part of the money to higher-paid employees.'],
];

const T = 'text-sm [&_caption]:text-left [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]';
const N = 'max-sm:[&_td]:!px-1.5 max-sm:[&_th]:!px-1.5';

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2026-05-07" modified="2027-01-02" image={image} alt={alt} faqs={faqs}
      answer={<>A mega backdoor Roth means adding <strong>after-tax money to your 401(k)</strong> and then moving it to Roth. In 2027, all 401(k) money for the year can total up to <strong>$75,000</strong>, not counting catch-up contributions. Subtract your own deferrals and your employer&apos;s money to find your room. It works only if your plan allows both steps.</>}
    >
      <dl className="not-prose my-6 grid gap-3 sm:grid-cols-3">
        {[['$75,000', 'Overall 2027 limit', 'Up from $72,000'], ['$25,500', 'Your 2027 deferral limit', 'Up from $24,500'], ['2 steps', 'Your plan must allow both', 'After-tax money in, then Roth']].map(([v, l, d]) => (
          <div key={l} className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-900"><dt className="text-sm font-semibold">{l}</dt><dd className="mt-1 text-2xl font-black text-blue-800">{v}</dd><dd className="mt-1 text-xs text-slate-600">{d}</dd></div>
        ))}
      </dl>
      <div className="not-prose my-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-slate-900"><p className="font-bold">Key takeaways</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm"><li>A Roth 401(k) option alone is not enough. Ask about after-tax contributions by name.</li><li>Get your full employer match first.</li><li>Employer money uses up room, including money added after year-end.</li><li>Convert quickly so there is little growth to tax.</li></ul></div>

      <AfterTaxRoomCalculator />

      <h2>What are the 2027 mega backdoor Roth limits?</h2>
      <p>The IRS set these amounts in <a href="https://www.irs.gov/irb/2026-48_irb">Notice 2026-66</a>. The 2026 column comes from <a href="https://www.irs.gov/pub/irs-drop/n-25-67.pdf">Notice 2025-67</a>.</p>
      <div className="overflow-x-auto"><table className={`min-w-[280px] ${T} ${N}`}><caption>Workplace plan limits that affect after-tax room</caption><thead><tr><th scope="col">Limit</th><th scope="col">2026</th><th scope="col">2027</th></tr></thead><tbody>
        <tr><th scope="row">All contributions together</th><td>$72,000</td><td>$75,000</td></tr>
        <tr><th scope="row">Your pre-tax and Roth deferrals</th><td>$24,500</td><td>$25,500</td></tr>
        <tr><th scope="row">Catch-up, age 50 or older</th><td>$8,000</td><td>$8,500</td></tr>
        <tr><th scope="row">Catch-up, ages 60 to 63</th><td>$11,250</td><td>$11,750</td></tr>
        <tr><th scope="row">Pay a plan may count</th><td>$360,000</td><td>$375,000</td></tr>
      </tbody></table></div>
      <p>Your total also cannot be more than your pay from that employer. Catch-up contributions sit on top of the overall limit, so leave them out of the room calculation.</p>

      <h2>How do I work out my own room?</h2>
      <p>Take the overall limit and subtract two things: what you put in and what your employer puts in.</p>
      <div className="overflow-x-auto"><table className={`min-w-[280px] ${T} ${N}`}><caption>2027 after-tax room when you defer the full $25,500</caption><thead><tr><th scope="col">Employer money</th><th scope="col">Used so far</th><th scope="col">After-tax room</th></tr></thead><tbody>
        <tr><th scope="row">$0</th><td>$25,500</td><td>$49,500</td></tr>
        <tr><th scope="row">$5,000</th><td>$30,500</td><td>$44,500</td></tr>
        <tr><th scope="row">$9,000</th><td>$34,500</td><td>$40,500</td></tr>
        <tr><th scope="row">$20,000</th><td>$45,500</td><td>$29,500</td></tr>
      </tbody></table></div>
      <p>This is the legal ceiling. Many plans also cap after-tax money at a percentage of pay, and that cap can be much lower. On a $180,000 salary, a 10% plan cap allows $18,000.</p>

      <h2>How do I know if my 401(k) allows it?</h2>
      <p>This is where most people get stuck. Phone agents often hear &quot;Roth&quot; and answer a different question. Send these in writing and ask for the page of the plan document:</p>
      <ol className="list-decimal pl-5">
        <li>Can I make <strong>after-tax contributions that are not Roth deferrals</strong>?</li>
        <li>What is the highest percentage or dollar amount for them?</li>
        <li>Can I convert that money to Roth inside the plan? Is it automatic, or do I have to ask each time?</li>
        <li>If not, can I roll after-tax money out to a Roth IRA while I still work here?</li>
        <li>Did the plan refund any after-tax contributions after recent testing?</li>
      </ol>
      <p>You need a yes to question 1, plus a yes to question 3 or 4. If you get only the first yes, your after-tax money can go in but has no quick route to Roth.</p>

      <h2>How is the conversion taxed?</h2>
      <p>You already paid tax on the contribution, so moving it does not create tax again. Earnings are different. The <a href="https://www.irs.gov/retirement-plans/rollovers-of-after-tax-contributions-in-retirement-plans">IRS treats growth on after-tax contributions as pre-tax money</a>.</p>
      <p>For example, you put in $10,000 and it grows to $10,200 before you convert. If all $10,200 goes to Roth, $200 counts as income. When you take an eligible payout from the plan instead, you can send $10,000 to a Roth IRA and $200 to a traditional IRA. The $200 is then not taxed until you withdraw it.</p>
      <p>You usually cannot pick out only the after-tax dollars. Each payout generally includes a matching share of pre-tax and after-tax money from the amounts available. Ask the plan for that split before you request the transfer.</p>

      <h2>Problems people run into</h2>
      <div className="overflow-x-auto"><table className={`min-w-[460px] ${T}`}><caption>Common problems and what to do</caption><thead><tr><th scope="col">Problem</th><th scope="col">Why it happens</th><th scope="col">What to do</th></tr></thead><tbody>
        <tr><th scope="row">Part of the money came back</th><td>The plan failed its ACP test, which compares higher-paid workers with everyone else</td><td>Ask how much was refunded in past years before you commit cash</td></tr>
        <tr><th scope="row">You went over the limit</th><td>A late employer contribution used the room</td><td>Leave a cushion and ask payroll when employer money posts</td></tr>
        <tr><th scope="row">A surprise tax bill</th><td>Money sat and grew before the conversion</td><td>Convert after each paycheck if the plan lets you</td></tr>
        <tr><th scope="row">The tax form looks taxable</th><td>A rollover is reported even when no tax is due</td><td>Check the taxable amount on Form 1099-R and keep contribution records</td></tr>
        <tr><th scope="row">You missed some match</th><td>You filled your deferrals too early in the year</td><td>Check whether the plan has a true-up, then spread deferrals out</td></tr>
      </tbody></table></div>
      <p>The IRS explains that after-tax contributions are part of the ACP test in its <a href="https://www.irs.gov/retirement-plans/401k-plan-fix-it-guide-the-plan-failed-the-401k-adp-and-acp-nondiscrimination-tests">401(k) plan fix-it guide</a>. For the match issue, see how a <Link href="/blog/401k-true-up-match-2026">401(k) true-up</Link> works.</p>

      <h2>Who should skip it?</h2>
      <ul className="list-disc pl-5">
        <li><strong>You are not getting the full match.</strong> Take that first.</li>
        <li><strong>You carry credit card debt or have no emergency fund.</strong> This money is meant for retirement and is not easy to use soon.</li>
        <li><strong>You still have room in normal deferrals.</strong> Fill the $25,500 first, since those dollars can be pre-tax or Roth.</li>
        <li><strong>Your plan charges high fees.</strong> Compare them with a Roth IRA or a regular brokerage account.</li>
      </ul>
      <p>If your income is too high for a direct Roth IRA, compare this with the <Link href="/blog/backdoor-roth-ira-pro-rata-rule-2026">regular backdoor Roth and its pro-rata rule</Link>. The <Link href="/calculators/retirement">retirement calculator</Link> shows what extra yearly saving could add.</p>

      <h2>Steps to follow in order</h2>
      <ol className="list-decimal pl-5">
        <li>Set your normal deferral so you get the full match.</li>
        <li>Get written answers to the five plan questions.</li>
        <li>Use the calculator with a cushion for late employer money.</li>
        <li>Start after-tax payroll contributions.</li>
        <li>Turn on automatic conversion, or put a reminder on each payday.</li>
        <li>Save statements that show contributions, earnings and conversion dates.</li>
      </ol>

      <h2>Sources</h2>
      <p>Limits: <a href="https://www.irs.gov/irb/2026-48_irb">IRS Notice 2026-66</a> and <a href="https://www.irs.gov/pub/irs-drop/n-25-67.pdf">Notice 2025-67</a>. Tax treatment: <a href="https://www.irs.gov/retirement-plans/rollovers-of-after-tax-contributions-in-retirement-plans">IRS rollovers of after-tax contributions</a>. Testing: <a href="https://www.irs.gov/retirement-plans/401k-plan-fix-it-guide-the-plan-failed-the-401k-adp-and-acp-nondiscrimination-tests">IRS fix-it guide</a>. Checked January 2, 2027. The examples are ours.</p>
    </ReviewedGuide>
  );
}
