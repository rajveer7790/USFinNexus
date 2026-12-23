import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import RecertificationDates from './RecertificationDates';

const path = '/blog/student-loan-idr-recertification-2026';
const url = `https://usfinnexus.com${path}`;
const title = 'IDR Recertification Date: Find It or Fix a Missed Deadline';
const description = 'What your student loan recertification date means, how to find it, and what to do if you missed it, auto-recertification failed or PAYE was denied.';
const image = '/images/student-loan-idr-recertification-2026.webp';
const alt = 'Timeline of an IDR recertification: automatic process starts 120 days before, manual request 90 days before, then the recertification date';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', title, description, url, publishedTime: '2026-10-07', modifiedTime: '2026-12-23', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['What does recertification date mean on a student loan?', 'It is the yearly deadline to update your income and family size for an income-driven repayment (IDR) plan. If you update on time, your payment stays based on your income. If you miss it, your payment can go up because it is no longer based on your income.'],
  ['What happens if I miss my IDR recertification date?', 'Your monthly payment can increase because it will no longer be based on your income and family size. Submit a new IDR Plan Request at StudentAid.gov right away and call your servicer. Ask what you owe while the request is processed.'],
  ['How early can I recertify my IDR plan?', 'Federal Student Aid recommends submitting 90 days before your date. If you gave consent to use IRS data, the automatic process starts 120 days before. You can also ask for a new payment at any time if your income drops or your family grows.'],
  ['How long does IDR recertification take to process?', 'Federal Student Aid says servicers process most applications within a few weeks, though some take longer. A servicer can place you in a processing forbearance while it works, and that forbearance cannot last more than 60 days.'],
  ['Can I recertify the SAVE plan?', 'No. A court order ended SAVE. You must choose a different repayment plan by the deadline your loan servicer gives you.'],
  ['Does recertification count as applying for forgiveness?', 'No. It only updates your payment. Forgiveness depends on your plan, your qualifying payments and program rules.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2026-10-07" modified="2026-12-23" image={image} alt={alt} faqs={faqs}
      answer={<>Your recertification date is the <strong>yearly deadline to update your income and family size</strong> for an income-driven repayment (IDR) plan. Find it under My Loans at StudentAid.gov and submit your update about <strong>90 days before</strong> that date. If you already missed it, send a new IDR Plan Request today and call your loan servicer.</>}
    >
      <div className="not-prose my-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-slate-900"><p className="font-bold">Key takeaways</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm"><li>Miss the date and your payment can jump, because it stops being based on your income.</li><li>Giving consent to use IRS data turns on automatic recertification. Check that it actually finished.</li><li>PAYE and ICR end no later than July 1, 2028. SAVE has already ended.</li><li>If your income fell since your last tax return, send current pay stubs instead of relying on IRS data.</li></ul></div>
      <RecertificationDates />

      <h2>Where do I find my recertification date?</h2>
      <p>Log in to StudentAid.gov and open My Loans. The date is listed there and on your account Dashboard. Then check the latest notice from your loan servicer. If the two dates differ, ask the servicer in writing which one it will use. The site can take 7 to 14 days to show a recent change, according to <a href="https://studentaid.gov/articles/faqs-idr-plan/">Federal Student Aid</a>.</p>

      <h2>How do I recertify, step by step?</h2>
      <ol className="list-decimal pl-5">
        <li>Open the <a href="https://studentaid.gov/idr/">IDR Plan Request</a> and choose Manage Your Plan.</li>
        <li>Approve the use of IRS tax data, or upload your own proof of income. Pay stubs must be no more than 90 days old when you sign. A tax return can be up to a year old.</li>
        <li>Update your family size or number of dependents.</li>
        <li>Submit it and save the confirmation as a PDF.</li>
        <li>Check My Activity until the status says Completed. &ldquo;Action Required&rdquo; means you still have to sign or send something.</li>
        <li>Compare your next bill with the new amount. A servicer must send an updated bill at least 21 days before the payment is due when automatic recertification changes it.</li>
      </ol>

      <h2>I missed my recertification date. What now?</h2>
      <p>Act the same day if you can. Borrowers in student loan forums often describe the same shock: a small payment turns into a very large one overnight. It is usually fixable.</p>
      <ol className="list-decimal pl-5">
        <li>Submit a new IDR Plan Request online now. Do not wait for a letter.</li>
        <li>Call your servicer. Ask whether it can pause the higher bill while it processes your request.</li>
        <li>If you use auto pay, ask about the next withdrawal date so a large payment does not surprise you.</li>
        <li>Write down the date, the name of the person you spoke with and any case number.</li>
      </ol>
      <p>If you are working toward Public Service Loan Forgiveness, ask how each month will be counted before you accept a forbearance. A pause can help your budget and still slow your progress.</p>

      <h2>My automatic recertification did not work. Why?</h2>
      <p>Consent on file is not the same as a finished recertification. Federal Student Aid starts the process 120 days ahead and emails you about its status. When it is done, a PDF appears under My Activity. If your date is close and there is no PDF, submit a manual request.</p>
      <p>To check your consent, open Settings, then Financial Information Access. You should see &ldquo;Consent on file&rdquo; under Income-Driven Repayment. Automatic recertification uses your latest tax return, so it can also produce a payment that is too high if you lost a job or changed to lower pay.</p>

      <h2>Why was my PAYE recertification denied?</h2>
      <p>PAYE has an income test. Federal Student Aid says your PAYE payment must be less than what you would pay on the 10-year Standard plan. If your income rose enough to fail that test, a request for PAYE can be turned down.</p>
      <p>Ask your servicer for the reason in writing, then compare your other choices. On Income-Based Repayment (IBR), your payment is never more than the 10-year Standard amount. The Repayment Assistance Plan (RAP) has no such cap. Our <Link href="/blog/student-loan-rap-vs-tiered-standard-2026">RAP comparison</Link> shows how that plan sets a payment.</p>

      <h2>Which IDR plans can I still use?</h2>
      <div className="overflow-x-auto"><table className="min-w-[560px] text-sm [&_caption]:text-left [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]"><caption>Income-driven plans and what changes next</caption><thead><tr><th scope="col">Plan</th><th scope="col">Payment is based on</th><th scope="col">What to know</th></tr></thead><tbody>
<tr><th scope="row">IBR</th><td>15% of discretionary income, or 10% for new borrowers</td><td>Never above the 10-year Standard payment</td></tr>
<tr><th scope="row">RAP</th><td>1% to 10% of adjusted gross income</td><td>At least $10 a month, minus $50 for each dependent</td></tr>
<tr><th scope="row">PAYE</th><td>10% of discretionary income</td><td>Ends no later than July 1, 2028</td></tr>
<tr><th scope="row">ICR</th><td>20% of discretionary income, or a 12-year fixed formula if less</td><td>Ends no later than July 1, 2028</td></tr>
<tr><th scope="row">SAVE</th><td>Not available</td><td>Ended by court order; choose another plan</td></tr>
</tbody></table></div>
      <p>IBR, PAYE and ICR are for loans paid out before July 1, 2026. If you were on SAVE, use our <Link href="/blog/save-plan-borrowers-repayment-options-2026">SAVE repayment options guide</Link>.</p>

      <h2>What if my income changed before my date?</h2>
      <p>You do not have to wait. If your pay fell or your family grew, choose Manage Your Plan and ask for a new payment now. If your pay went up, you normally report it at your next recertification, and your payment may rise then. Test a few incomes in the <Link href="/calculators/student-loan">student loan calculator</Link> and check your <Link href="/calculators/budget">monthly budget</Link> before the new bill arrives.</p>

      <h2>What if my servicer gets it wrong?</h2>
      <p>Start with a written message to the servicer that lists your submission date, confirmation number and the correct payment. If that fails, file a complaint through StudentAid.gov feedback or the <a href="https://www.consumerfinance.gov/complaint/">Consumer Financial Protection Bureau</a>. Help with federal loans is free, so never pay a company to recertify for you.</p>

      <h2>Sources</h2>
      <p>Plan rules, processing times and recertification steps: <a href="https://studentaid.gov/articles/faqs-idr-plan/">Federal Student Aid IDR FAQs</a>, checked December 23, 2026. SAVE status: <a href="https://studentaid.gov/articles/save/">Federal Student Aid SAVE page</a>. We chose some of the questions from titles and previews of public forum posts shown in search results. They are not a source for any rule on this page.</p>
    </ReviewedGuide>
  );
}
