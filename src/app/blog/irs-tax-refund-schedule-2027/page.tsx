import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import RefundDateEstimator from './RefundDateEstimator';

const path = '/blog/irs-tax-refund-schedule-2027';
const url = `https://usfinnexus.com${path}`;
const title = 'IRS Tax Refund Schedule 2027: When Will I Get My Refund?';
const description = 'Estimated 2027 IRS refund dates by e-file acceptance week, the EITC and ACTC February hold, paper return timing and what to do if your refund is late.';
const image = '/images/irs-tax-refund-schedule-2027.webp';
const alt = 'Chart of typical IRS refund wait times in 2027: about 21 days for e-file with direct deposit, early March for EITC and ACTC filers, and 6 weeks or more for paper returns';
const dates = { published: '2026-12-07', modified: '2026-12-31' };

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', publishedTime: dates.published, modifiedTime: dates.modified, images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const DAY = 86400000;
const fmt = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
// Illustrative Monday-to-Sunday acceptance windows through the regular filing deadline.
const deadline = Date.UTC(2027, 3, 15);
const weeks = Array.from({ length: 12 }, (_, i) => Date.UTC(2027, 0, 25) + i * 7 * DAY);
const rows = weeks.map(start => {
  const end = Math.min(start + 6 * DAY, deadline);
  return { start: new Date(start), end: new Date(end), day21Start: new Date(start + 21 * DAY), day21End: new Date(end + 21 * DAY) };
});

const faqs: [string, string][] = [
  ['When will the IRS start accepting 2026 tax returns in 2027?', 'The IRS had not announced the 2027 opening date as of December 23, 2026. It usually opens in late January; the 2026 filing season opened on January 26, 2026, and the IRS announced that date in early January. You can prepare your return before then, and tax software will send it once the IRS starts accepting returns.'],
  ['Why is my refund held if I claim the EITC or ACTC?', 'By law the IRS cannot issue refunds that include the Earned Income Tax Credit or the Additional Child Tax Credit before mid-February. The hold applies to the whole refund, not only the credit. In 2026 the IRS said most of these refunds would arrive by March 2 for early e-filers who chose direct deposit and had no other issues.'],
  ['What does an IRS CP53E notice mean?', 'The IRS could not send your refund by direct deposit. Check your IRS Individual Online Account for the notice. The IRS gives you 30 days from the notice date to add or update your bank details or select an available paper-check exception. IRS employees cannot change your bank details by phone.'],
  ['Does the IRS still mail paper refund checks?', 'The IRS began phasing out paper refund checks on September 30, 2025, under Executive Order 14247. Most taxpayers now need to give a bank routing and account number to get a refund. Limited exceptions apply, and some prepaid debit cards and digital wallets can receive direct deposits.'],
  ['When should I contact the IRS about my refund?', 'Check Where\'s My Refund first; it updates once a day, usually overnight. The IRS asks you to wait at least 21 days after e-filing, or 6 weeks after mailing a paper return, before calling, unless the tool tells you to contact the agency.'],
  ['Does the Child Tax Credit delay my refund?', 'The Additional Child Tax Credit does. It is the refundable part, and the IRS cannot release those refunds before mid-February. If you only use the regular Child Tax Credit to lower your tax, that hold does not apply.'],
  ['Why is my refund smaller than I expected?', 'The IRS may have corrected your return, or the refund may have been reduced for past-due federal tax, state income tax, child support or another federal debt. The Bureau of the Fiscal Service mails a notice about a debt offset.'],
  ['Is there an official IRS refund calendar for 2027?', 'No. The IRS does not publish a fixed refund calendar. Tables like the one on this page apply the IRS rule that most e-filed refunds arrive within 21 days of acceptance; your actual date appears in Where\'s My Refund.'],
  ['Does the TAS Act change when my 2027 tax refund will arrive?', 'The TAS Act sets later deadlines for implementing refund-tracking upgrades and deciding covered refund claims. For a 2026 return filed in early 2027, use the current IRS refund tracker and follow any notice you receive. The future 12-month rule concerns a decision on a claim, which may be approved or denied.'],
];

function WaitChart() {
  const bars = [
    { label: 'E-file + direct deposit', days: 21, note: 'up to 21 days' },
    { label: 'Early EITC / ACTC filer', days: 35, note: 'about 5 weeks*' },
    { label: 'Paper return', days: 42, note: '6+ weeks' },
  ];
  const x0 = 200, per = 9;
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Typical wait for a federal refund, 2027 filing season</figcaption>
      <svg viewBox="0 0 640 210" role="img" aria-label="E-filed returns with direct deposit: up to 21 days. Early EITC or ACTC filers: about 5 weeks, because of the mid-February hold. Paper returns: 6 weeks or more." className="mt-3 h-auto w-full">
        {[0, 14, 28, 42].map(d => <g key={d}><line x1={x0 + d * per} x2={x0 + d * per} y1="10" y2="170" stroke="#e2e8f0" /><text x={x0 + d * per} y="190" textAnchor="middle" fontSize="14" fill="#475569">{d === 0 ? '0' : `${d / 7} wk`}</text></g>)}
        {bars.map((b, i) => {
          const y = 20 + i * 52;
          return (
            <g key={b.label}>
              <text x={x0 - 10} y={y + 22} textAnchor="end" fontSize="15" fill="#0f172a">{b.label}</text>
              <rect x={x0} y={y} width={b.days * per} height="34" rx="4" fill={i === 0 ? '#2a78d6' : '#eb6834'}><title>{`${b.label}: ${b.note}`}</title></rect>
              <text x={x0 + b.days * per - 8} y={y + 22} textAnchor="end" fontSize="14" fill="#ffffff">{b.note}</text>
            </g>
          );
        })}
      </svg>
      <p className="text-sm text-slate-600">Source: IRS refund guidance. *Based on 2026: returns accepted January 26 and paid by March 2. Your dates may differ.</p>
    </figure>
  );
}

export default function Page() {
  return (
    <ReviewedGuide
      title="IRS Tax Refund Schedule 2027: Estimated Dates by Filing Week"
      description={description}
      path={path}
      published={dates.published}
      modified={dates.modified}
      image={image}
      alt={alt}
      answer={<>Most people who <strong>e-file and choose direct deposit get their refund within 21 days</strong> after the IRS accepts the return. Paper returns take <strong>6 weeks or more</strong>. If you claim the EITC or Additional Child Tax Credit, the law holds your whole refund until <strong>mid-February</strong>, and <strong>early March is a planning estimate</strong> based on the prior filing season, not an official 2027 payment date. The 2026 tax return deadline is <strong>Thursday, April 15, 2027</strong>.</>}
      faqs={faqs}
    >
      <div className="not-prose my-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-slate-900"><p className="font-bold">Key takeaways</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm"><li>There is no official IRS refund calendar for 2027. Any chart with exact dates is an estimate.</li><li>The clock starts when the IRS <strong>accepts</strong> your return, not when you press send.</li><li>Claiming the EITC or Additional Child Tax Credit holds the whole refund until mid-February.</li><li>Paper refund checks are being phased out, so put correct bank details on your return.</li></ul></div>
      <RefundDateEstimator />

      <h2>What are the key 2027 tax season dates?</h2>
      <p>You file your 2026 federal return during the 2027 filing season. These are the dates that decide when a refund can arrive:</p>
      <div className="overflow-x-auto">
        <table className="text-sm [&_td]:!px-1.5 [&_th]:!px-1.5">
          <thead><tr><th scope="col">Date</th><th scope="col">What happens</th></tr></thead>
          <tbody>
            <tr><th scope="row">Jan 15, 2027</th><td>Fourth-quarter 2026 <Link href="/blog/estimated-tax-payment-january-15-2027">estimated tax payment</Link> due</td></tr>
            <tr><th scope="row">Late Jan</th><td>IRS starts accepting returns (date not yet announced; 2026 opened January 26)</td></tr>
            <tr><th scope="row">Feb 1, 2027</th><td>Employers must send most W-2 forms (January 31 falls on a Sunday)</td></tr>
            <tr><th scope="row">Mid-Feb</th><td>Earliest date EITC and ACTC refunds can be released</td></tr>
            <tr><th scope="row">Early Mar</th><td>Most early EITC and ACTC refunds arrive, based on the 2026 pattern</td></tr>
            <tr><th scope="row">Apr 15, 2027</th><td>Filing and payment deadline for 2026 returns</td></tr>
            <tr><th scope="row">Oct 15, 2027</th><td>Deadline if you file an extension (tax owed is still due April 15)</td></tr>
          </tbody>
        </table>
      </div>

      <h2>When will I get my refund? Estimated dates by filing week</h2>
      <p>The IRS does not publish a refund calendar. The table below applies its rule that most e-filed refunds arrive within 21 days. Use the date the IRS accepts your e-filed return, not the date you send it. For example, Monday, February 8 plus 21 calendar days is March 1; Sunday, February 14 plus 21 days is March 7. Those are planning checkpoints, not deposit dates.</p>
      <div className="overflow-x-auto">
        <table className="text-sm [&_td]:whitespace-nowrap [&_th]:whitespace-nowrap [&_thead_th]:!whitespace-normal [&_thead_th]:align-bottom [&_td]:!px-1.5 [&_th]:!px-1.5">
          <thead><tr><th scope="col">IRS accepts e-filed return</th><th scope="col">21-day checkpoints (no EITC or ACTC)</th></tr></thead>
          <tbody>{rows.map(r => <tr key={r.start.toISOString()}><th scope="row">{fmt(r.start)}–{fmt(r.end)}</th><td>{fmt(r.day21Start)}–{fmt(r.day21End)}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="text-sm">The first row is illustrative: actual acceptance depends on the announced opening date. This is not a window in which your refund is guaranteed to arrive. If you claim the EITC or ACTC, use the IRS tracker rather than this table. A bank holiday or additional review can change your timing.</p>

      <h2>How long does each filing method take?</h2>
      <WaitChart />
      <ul className="list-disc pl-5">
        <li><strong>E-file with direct deposit:</strong> the fastest option. The IRS says most refunds are issued in fewer than 21 days, but some take longer.</li>
        <li><strong>EITC or ACTC claims:</strong> held until mid-February by law, even if you file on the first day.</li>
        <li><strong>Paper return:</strong> 6 weeks or more from the day the IRS receives it, and Where&apos;s My Refund only shows it after about 4 weeks.</li>
        <li><strong>Paper checks:</strong> the IRS began phasing them out on September 30, 2025, so plan to give bank details on your return.</li>
      </ul>

      <h2>Is it true that refunds arrive in 10 days?</h2>
      <p>Some do, but do not plan around it. Many refund charts online add about 10 days to each filing week. The IRS itself only says that e-filed returns typically take about 3 weeks. If you have rent or a bill due, use the 21-day date and treat anything sooner as a bonus.</p>
      <h2>Why did my friend get a refund before me?</h2>
      <p>Two people can file on the same day and be paid weeks apart. The usual reasons are simple:</p>
      <ul className="list-disc pl-5">
        <li>One return was accepted later. A rejected e-file has to be fixed and sent again.</li>
        <li>One return claims the EITC or Additional Child Tax Credit. The regular Child Tax Credit alone does not cause the mid-February hold.</li>
        <li>One refund was reduced for a past-due debt, or the return needed a correction or a second look.</li>
        <li>One person mailed a paper return, or gave bank details that did not work.</li>
      </ul>
      <h2>What if my refund goes to a closed bank account?</h2>
      <p>The bank sends it back and the IRS mails you a CP53E notice. You then get 30 days from the notice date to add new bank details in your IRS online account. See the <a href="#cp53e-notice">CP53E steps below</a> for the conditional paper-check fallback and how to track your refund. If your bank shut the account on you, see <Link href="/blog/bank-closed-account-what-to-do">what to do when a bank closes your account</Link>.</p>

      <h2>How do I check my refund status?</h2>
      <p>Use <a href="https://www.irs.gov/refunds">Where&apos;s My Refund on IRS.gov</a>, the official <Link href="/blog/irs-mobile-app-guide-2026">IRS app</Link> or your IRS Individual Online Account. You need your Social Security number or ITIN, filing status and exact refund amount. Status is available about 24 hours after you e-file and about 4 weeks after you mail a paper return. The tool updates once a day, usually overnight, so checking more often will not show anything new.</p>

      <h2>Does the TAS Act change my 2027 refund timing?</h2>
      <p>The <a href="https://www.taxpayeradvocate.irs.gov/news/nta-blog/new-chapter-taxpayers-tas-act-is-now-law/">National Taxpayer Advocate confirmed on December 30, 2026</a> that the Taxpayer Assistance and Service Act became law. If you file your 2026 tax return in early 2027, use the current IRS refund tracker and follow the instructions on any notice. The law schedules the expanded tracker and the new refund-claim decision requirement for later.</p>
      <p><a href="https://www.govinfo.gov/content/pkg/BILLS-119hr11373enr/html/BILLS-119hr11373enr.htm">Section 2103 of H.R. 11373</a> requires expanded online tracking for individual filers by January 1, 2028. The tracker is to show why processing was suspended and, if the IRS needs information from you, what to send, how to send it and when it is due.</p>
      <p>Under section 2603, the IRS generally has 12 months from receipt to decide a covered refund claim unless it agrees to another date with the taxpayer. That requirement applies to claims the IRS receives more than 12 months after enactment. The deadline is for the IRS to make a decision, which can include denying the claim. For an IRS letter you already have, keep a copy and use its response deadline.</p>

      <h2>Why is my refund late, and what can I do?</h2>
      <ul className="list-disc pl-5">
        <li><strong>Errors or missing forms:</strong> a wrong Social Security number, a math error or a missing W-2 sends the return for review.</li>
        <li><strong>Identity checks:</strong> the IRS may send a letter asking you to verify your identity. An <Link href="/blog/irs-ip-pin-2027">IRS Identity Protection PIN</Link> helps prevent fraudulent returns in your name.</li>
        <li><strong>Offsets:</strong> past-due child support, federal debts or state tax debts can reduce a refund.</li>
        <li><strong>Bank rejection:</strong> check for a CP53E notice if the IRS cannot put the refund in your account.</li>
      </ul>
      <p>Wait at least 21 days after e-filing, or 6 weeks after mailing, before calling the IRS, unless Where&apos;s My Refund tells you to contact them. Be wary of calls or texts promising a faster refund; see our guide to <Link href="/blog/tax-credit-refund-scams-2026">tax credit and refund scams</Link>.</p>

      <h2>How can I get my 2027 refund faster?</h2>
      <ol>
        <li>Wait for every W-2 and 1099 before filing, so you do not need to amend.</li>
        <li>E-file and choose direct deposit, and double-check the routing and account numbers.</li>
        <li>Check credits you may qualify for, such as the <Link href="/blog/earned-income-tax-credit-2026">2026 EITC</Link>, the <Link href="/blog/child-tax-credit-2026">2026 Child Tax Credit</Link> and the new deductions on <Link href="/blog/2026-schedule-1a-filing-checklist">Schedule 1-A</Link>.</li>
        <li>If your income is modest, file free through <Link href="/blog/free-tax-preparation-vita-tce-2027">VITA, TCE or IRS Free File</Link>.</li>
        <li>Estimate your result first with our <Link href="/calculators/income-tax">income tax calculator</Link>, selecting tax year 2026 and checking the <Link href="/blog/2026-federal-tax-brackets-standard-deduction">2026 tax brackets and standard deduction</Link>. Compare the estimate with withholding and any refundable credits; the calculator is not an IRS refund tracker.</li>
      </ol>
      <p>If you expect to owe instead, see your options for an <Link href="/blog/irs-tax-payment-plan-2026">IRS payment plan</Link>. A large refund may reflect excess withholding, refundable credits or both. If withholding is the cause, estimate its effect with our <Link href="/calculators/paycheck">paycheck calculator</Link>.</p>
      <h2 id="cp53e-notice">What to do if the IRS sends a CP53E notice</h2>
      <p>In its <a href="https://www.irs.gov/newsroom/irs-reminder-get-ready-now-for-2027-filing-season">December 7, 2026 filing-season reminder</a>, the IRS asked taxpayers to verify direct-deposit details before filing and highlighted the new IRS app and Individual Online Account. The reminder reinforces the agency’s shift toward electronic refunds. The <a href="https://www.irs.gov/individuals/understanding-your-cp53e-notice">IRS CP53E instructions</a> explain what to do when your refund cannot reach the account on your return.</p>
      <h3>Use the notice date, even if the letter arrives later</h3>
      <p>Go directly to IRS.gov and sign in to your Individual Online Account. In Account Home, look under Notifications for the option to add bank information. The IRS offers this option after it issues CP53E. You have 30 days from the notice date to add or update your bank details or select an available paper-check exception. Use an account in your name or a joint account you share. Confirm the numbers with your bank before submitting because the IRS allows one online update.</p>
      <h3>Track the refund after updating the account</h3>
      <p>The IRS says the status in your online account may take about two to five business days to update. That is an estimate for the status update. Check Where&apos;s My Refund for payment progress. According to the <a href="https://www.irs.gov/newsroom/questions-and-answers-about-executive-order-14247-modernizing-payments-to-and-from-americas-bank-account">IRS Modernizing Payments FAQ (Topic A, Q5)</a>, if you do not respond to CP53E and there are no other issues with your tax return, the IRS releases your refund by paper check after six weeks. That is the issuance timing, not a guaranteed date for the check to arrive; allow for mail delivery and other processing issues. The IRS says it also issues a paper check if the bank rejects the updated deposit.</p>
      <p>If you do not have a bank account, confirm whether a prepaid card or payment app you already use can accept federal direct deposits and supplies routing and account numbers. Check for any paper-check exception that applies in your IRS account. If someone calls, texts or emails asking for your banking details, open IRS.gov yourself to check your notices. See our <Link href="/blog/tax-credit-refund-scams-2026">guide to spotting tax refund scams</Link> for signs of impersonation.</p>

      <p className="text-sm">Sources: <a href="https://www.irs.gov/refunds">IRS refunds</a>, <a href="https://www.irs.gov/credits-deductions/individuals/earned-income-tax-credit/when-to-expect-your-refund-if-you-claimed-the-earned-income-tax-credit-or-additional-child-tax-credit">IRS: refunds with the EITC or ACTC</a>, <a href="https://www.irs.gov/newsroom/irs-opens-2026-filing-season">IRS opens 2026 filing season</a>, <a href="https://www.irs.gov/newsroom/what-the-irs-phaseout-of-paper-checks-means-for-you">IRS paper check phaseout</a>, <a href="https://www.irs.gov/pub/irs-pdf/p509.pdf">IRS Publication 509</a>.</p>
    </ReviewedGuide>
  );
}
