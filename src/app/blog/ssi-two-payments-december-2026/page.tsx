import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/ssi-two-payments-december-2026';
const url = `https://usfinnexus.com${path}`;
const title = 'SSI Two Payments in December 2026: Dates and Why';
const description = 'SSI arrives December 1 and December 31, 2026. See why the January payment comes early, the 2027 amount and how to budget until February 1.';
const image = '/images/ssi-two-payments-december-2026.webp';
const alt = 'Graphic showing SSI deposit dates of December 1 and December 31, 2026, and the next on February 1, 2027';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, siteName: 'USFinNexus', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['Why are there two SSI payments in December 2026?', 'SSI is normally paid on the first of the month. January 1, 2027 is a federal holiday, so the January payment is issued early, on December 31, 2026.'],
  ['Is the December 31 payment an extra or bonus payment?', 'No. It is the January 2027 payment arriving early. The number of monthly SSI payments does not increase.'],
  ['Will there be an SSI payment in January 2027?', 'No separate SSI deposit is scheduled during January 2027, because the January benefit is paid on December 31. The next scheduled SSI date is February 1, 2027.'],
  ['How much is the maximum federal SSI payment in 2027?', 'The federal payment standard is $1,029 a month for an eligible individual and $1,544 for an eligible couple. Your actual payment can be lower or can include a state supplement.'],
];

export default function Page() {
  return (
    <ReviewedGuide
      title="Why SSI Pays Twice in December 2026"
      description={description}
      path={path}
      published="2026-11-29"
      modified="2026-11-29"
      image={image}
      alt={alt}
      answer={<>SSI recipients are scheduled to be paid on <strong>Tuesday, December 1</strong> and <strong>Thursday, December 31, 2026</strong>. The second deposit is the January 2027 benefit, sent early because January 1 is a federal holiday. The next scheduled SSI payment is <strong>Monday, February 1, 2027</strong>.</>}
      faqs={faqs}
    >
      <h2>Which dates matter from December to February?</h2>
      <div className="overflow-x-auto">
        <table>
          <thead><tr><th scope="col">Scheduled date</th><th scope="col">What it pays</th><th scope="col">Maximum federal SSI, individual</th></tr></thead>
          <tbody>
            <tr><th scope="row">December 1, 2026</th><td>December 2026 SSI</td><td>$994</td></tr>
            <tr><th scope="row">December 31, 2026</th><td>January 2027 SSI, paid early</td><td>$1,029</td></tr>
            <tr><th scope="row">January 2027</th><td>No separate SSI deposit</td><td>Not applicable</td></tr>
            <tr><th scope="row">February 1, 2027</th><td>February 2027 SSI</td><td>$1,029</td></tr>
          </tbody>
        </table>
      </div>
      <p>Amounts are federal maximums. Countable income, living arrangements and state supplements change what an individual receives.</p>

      <h2>Why does the January payment include the raise?</h2>
      <p>The <a href="https://www.ssa.gov/news/en/cola/factsheets/2027.html">Social Security Administration&apos;s 2027 fact sheet</a> lists a 3.6% cost-of-living adjustment. The individual federal payment standard moves from $994 to $1,029, and the couple standard moves from $1,491 to $1,544. SSA says <a href="https://www.ssa.gov/faqs/en/questions/KA-01951.html">increased SSI payments begin December 31, 2026</a>.</p>

      <h2>Do regular Social Security dates change too?</h2>
      <p>Retirement, survivor and disability benefits follow a different calendar. In December 2026, birthdays on the 1st through 10th map to Wednesday, December 9; the 11th through 20th to December 16; and the 21st through 31st to December 23. People who started benefits before May 1997, or who receive both SSI and Social Security, are generally paid on the 3rd. Because January 3, 2027 is a Sunday and January 1 is a holiday, that January payment is expected on December 31. Confirm your own date in the <a href="https://www.ssa.gov/pubs/EN-05-10031-2027.pdf">SSA payment calendar</a> and see our <Link href="/blog/social-security-payment-schedule-2027">2027 payment schedule</Link>.</p>

      <h2>How should you budget the December 31 deposit?</h2>
      <p>Label it as January money on the day it arrives. From December 31 to February 1 is 32 days with no new SSI deposit.</p>
      <ol>
        <li>Move January rent, utilities and prescriptions into a separate list before New Year&apos;s spending.</li>
        <li>Divide what is left into weekly amounts for the weeks until February 1.</li>
        <li>Check autopay dates for bills that fall in late January.</li>
        <li>Keep a small cushion for bank posting delays.</li>
      </ol>
      <p>Example: if $1,029 arrives and January fixed bills total $700, then $329 remains, or roughly $72 a week over 32 days. Replace these numbers with your own. The <Link href="/calculators/budget">budget calculator</Link> can help you lay them out.</p>

      <p><strong>Simple budget check:</strong> Label the December 31 SSI deposit as January income in your budget app or ledger so it is not counted twice. If a utility or rent payment is due before the February deposit, reserve that amount first. Use <a href="https://www.ssa.gov/pubs/calendar.htm">SSA’s official calendars</a> to identify your benefit category and the next expected date.</p>
        <h2>What if a payment is missing?</h2>
      <p>Check your bank or Direct Express account and any SSA notice first, then contact the bank or SSA through official channels. SSA does not charge a fee to release a payment, so do not pay a caller who asks for one.</p>
    </ReviewedGuide>
  );
}
