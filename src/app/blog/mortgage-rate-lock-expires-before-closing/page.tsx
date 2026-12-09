import type { Metadata } from 'next';
import Link from 'next/link';
import ArticleSchema from '@/components/ArticleSchema';
import EditorialImage from '@/components/EditorialImage';

const title = 'Mortgage Rate Lock Expired Before Closing? What to Do';
const description = 'Compare a mortgage rate lock extension with a new quote, check your closing deadline, and see how a rate change affects your monthly payment.';
const url = 'https://usfinnexus.com/blog/mortgage-rate-lock-expires-before-closing';
const image = '/images/mortgage-rate-lock-expires-before-closing.webp';
const alt = 'A model house beside a calendar, watch, and mortgage closing folder';
const faqs = [
  { question: 'What happens if you don’t close before your rate lock expires?', answer: 'Contact the lender immediately. Ask whether the lender can extend or reinstate the lock, what rate and points apply to a new quote, and whether the change affects cash to close or loan approval.' },
  { question: 'Can you relock a mortgage rate before closing?', answer: 'Ask the lender for its policy and the actual rate, points, and credits it can offer in writing. An expired lock does not guarantee that you can obtain the latest advertised rate.' },
  { question: 'Should I pay the mortgage rate lock extension fee?', answer: 'Compare the separate fee and the difference in monthly principal and interest, then check the balance at your likely sale or refinance date. Confirm the extension covers the lender’s required closing or funding milestone.' },
];
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { type: 'article', title, description, url, publishedTime: '2026-12-04', modifiedTime: '2026-12-09', images: [{ url: image, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [{ url: image, alt }] },
};
export default function Page() {
  return <main className="mx-auto max-w-4xl px-4 py-8">
    <ArticleSchema title={title} description={description} url={url} image={`https://usfinnexus.com${image}`} datePublished="2026-12-04" dateModified="2026-12-09" authorName="USFinNexus Editorial Team" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }) }} />
    <article className="prose prose-slate max-w-none">
      <p>Published December 4, 2026 · USFinNexus Editorial Team</p>
      <h1>{title}</h1>
      <EditorialImage src={image} width={1200} height={630} alt={alt} priority className="h-auto w-full rounded-2xl" />
      <p>If your mortgage rate lock could expire before closing, ask the lender for an extension quote and a new rate quote in writing. Compare the rate, points, lender credits, cash due at closing, and the deadline each offer covers. If the lock has already expired, ask what pricing is available before making commitments about a new closing date.</p>

      <h2>Find the deadline that matters for your loan</h2>
      <p>The first page of your Loan Estimate tells you whether the lender locked your interest rate. If it did, federal disclosure rules call for the date, time, and time zone when the lock ends. Estimated closing costs have a separate expiration field. Read both, then pull out the lender’s lock agreement or confirmation for additional terms. <a href="https://www.govinfo.gov/content/pkg/CFR-2026-title12-vol9/xhtml/CFR-2026-title12-vol9-chapX.html">Federal Loan Estimate disclosure rules</a></p>
      <p>Send your loan officer the date you expect to sign and ask which event must occur before the deadline. The lender can tell you whether its policy uses signing, closing, or funding and whether the projected date leaves enough room for the remaining work. Ask for the date as a calendar day and the cutoff in the relevant time zone. A tentative appointment is less useful than a status update that identifies who still needs to act.</p>
      <p>The <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-a-lock-in-or-rate-lock-en-143/">Consumer Financial Protection Bureau’s rate lock guide</a> explains that the protection depends on timely closing and an unchanged application. Even with time left on the lock, a material change to the loan or application can affect the terms. Ask the lender to separate any change in your application from any change driven by the expiration itself.</p>

      <h2>What to ask today</h2>
      <div className="overflow-x-auto"><table>
        <caption>Two paths when the lock deadline is close</caption>
        <thead><tr><th scope="col">Lock status</th><th scope="col">First request</th><th scope="col">Confirm in writing</th></tr></thead>
        <tbody><tr><th scope="row">Expires today</th><td>Ask for an extension before the lender’s cutoff.</td><td>Fee, retained terms, acceptance cutoff and new deadline.</td></tr>
        <tr><th scope="row">Already expired</th><td>Ask whether reinstatement is offered and request a fresh same-scenario quote.</td><td>Rate, points, credits, cash to close and actual lock term. Do not assume prior terms still apply.</td></tr></tbody>
      </table></div>
      <blockquote>Please confirm my rate-lock expiration, including the time zone and required closing or funding milestone. For the same loan amount and term, please send the terms and cash to close for any available extension or reinstatement and for a new lock, along with the latest time each offer can be accepted.</blockquote>
      <h2>Get two quotes that you can compare</h2>
      <h3>Quote one covers an extension</h3>
      <p>Ask which terms remain in place, how many days are included, how the lender calculated the fee, and when you must accept. Then ask whether the quoted amount is due up front or at closing, what happens if the deal falls through, and whether an additional delay could trigger another charge. If the lender quotes the fee as part of a point, ask it to show the dollar amount and confirm the loan amount it used.</p>
      <p>Ask who can cover the charge and how that would appear in your disclosures. If you think somebody else caused the delay, share the dates and the outstanding item. A lender waiver or seller contribution depends on the actual arrangement, applicable loan requirements, and agreement from the relevant parties. Keep the fee in your budget until the lender confirms the revised terms.</p>
      <h3>Quote two shows what the lender can offer if the lock expires</h3>
      <p>Ask for the rate, points, credits, and expiration of the offer the lender can actually provide for your loan. A falling market rate may still leave you with different points, smaller credits, or other terms under the lender’s relock policy. Use the written quote for the same loan amount and term so you can tell which differences come from pricing and which come from switching products.</p>
      <p>On December 3, 2026, <a href="https://www.freddiemac.com/pmms">Freddie Mac’s weekly mortgage survey</a> reported that the average 30-year fixed rate held at 7.21% from the prior week. A national average provides context when you see new headlines during a delay. Your comparison should use the rates and costs that your own lender can offer on the same day.</p>

      <h2>A $360,000 example with three relock quotes</h2>
      <p>Assume a 30-year fixed mortgage with an original 7.00% note rate. An extension keeps that rate for an illustrative $540 paid in cash. Compare it with three hypothetical relock offers, each with no separate relock fee and the same points, lender credits, loan term, and principal. These rates and fees are examples. Real quotes can differ on every line.</p>
      <table>
        <caption>Monthly principal and interest for a $360,000 fixed loan over 30 years</caption>
        <thead><tr><th scope="col">Option</th><th scope="col">Note rate</th><th scope="col">Monthly principal and interest</th><th scope="col">Change versus extension</th><th scope="col">Cash-flow crossover</th></tr></thead>
        <tbody>
          <tr><th scope="row">Extend for $540</th><td>7.00%</td><td>$2,395.09</td><td>$0.00</td><td>Baseline</td></tr>
          <tr><th scope="row">Relock lower</th><td>6.875%</td><td>$2,364.94</td><td>−$30.15</td><td>Relock costs less from closing</td></tr>
          <tr><th scope="row">Relock slightly higher</th><td>7.125%</td><td>$2,425.39</td><td>+$30.30</td><td>About 18 payments</td></tr>
          <tr><th scope="row">Relock higher</th><td>7.25%</td><td>$2,455.83</td><td>+$60.74</td><td>About 9 payments</td></tr>
        </tbody>
      </table>
      <p>The monthly payment uses standard fixed-rate amortization, with the annual note rate divided by 12 and 360 monthly payments. The cash-flow comparison divides the fee difference by the monthly payment savings. At 7.125%, eighteen monthly savings of about $30.30 add up to roughly $545, just above the $540 extension charge. That estimate addresses cash flow. The loan balance at month 18 can be different under the two offers.</p>
      <p>Use the <Link href="/calculators/mortgage">mortgage calculator to compare payments at both quoted rates</Link>. Keep the loan balance, term, and non-rate inputs consistent as you compare the two. The sample table shows principal and interest only. Add property taxes and homeowners insurance to estimate PITI, then include any applicable mortgage insurance and HOA dues separately in your budget. Read the <Link href="/blog/lender-quote-vs-online-calculator">guide to comparing a lender quote with a calculator estimate</Link> when reconciling your lender’s paperwork with your estimate.</p>
      <h3>What changes if you expect to sell or refinance early?</h3>
      <p>Compare the payment difference up to your expected exit month, then check the remaining balance under both offers because that balance would be due at payoff. Also compare the actual upfront price after accounting for points and credits. A simple crossover can be a useful first screen when the term and initial principal match. If the lender finances a fee, run the calculation again with the correct new loan amount.</p>
      <p>A higher payment can also affect approval. Before deciding that you can comfortably absorb the difference, ask whether the new quote requires an underwriting review and whether it changes the cash you need to close. Keep a separate estimate of your post-closing reserves so an extension payment or change in credits does not surprise you at settlement.</p>

      <h2>What to do if the closing date moves again</h2>
      <p>Find out what is still outstanding, who owns it, and when the lender expects it to clear. An appraisal correction and a seller signature call for different follow-up. Ask the lender and the closing team to email the next checkpoint. If the new date is uncertain, request prices for two plausible extension lengths and confirm whether paying for a shorter one could leave you facing a second fee.</p>
      <p>If you have a purchase contract, look for any separate deadlines governing financing or closing. Ask your real estate agent or attorney how a delay affects those dates and what needs to be documented. The lender’s rate-lock extension and the seller’s agreement to move the closing date are separate conversations. Save the written approvals with the updated quotes so you can reconcile the final paperwork.</p>

      <h2>Could a government shutdown delay your mortgage closing?</h2>
      <p>Current federal funding runs through Friday, December 11, 2026. As of December 9, the House Appropriations Committee has <a href="https://appropriations.house.gov/news/press-releases/committee-releases-bipartisan-measure-keep-government-open-enact-two-full-year">proposed a bill</a> that would extend funding to March 19, 2027. It is not law until both chambers pass it and the President signs it. Most closings with private lenders keep moving during a shutdown, but a step that depends on a federal office can slow down. If your closing is near that date, ask your lender two questions:</p>
      <ol>
        <li><strong>Which step in my file could be held up by a shutdown?</strong> In past funding gaps, the steps that slowed most often were IRS tax transcript checks, USDA loan guarantee approvals, new flood insurance policies through the National Flood Insurance Program, and employment checks for federal workers.</li>
        <li><strong>If that step stalls, what would a lock extension cost?</strong> Ask for the price of a 7-day and a 15-day extension in writing, and who pays if the delay is not your fault.</li>
      </ol>
      <p>If none of those steps applies to your loan, a shutdown is unlikely to be the reason your closing moves. Check <a href="https://www.congress.gov/">Congress.gov</a> for the bill&apos;s status before your closing week.</p>

      <h2>Frequently asked questions</h2>
      {faqs.map(({ question, answer }) => <div key={question}><h3>{question}</h3><p>{answer}</p></div>)}
      <p>This article is for general U.S. educational purposes. Confirm current pricing, eligibility, deadlines, and disclosures with your lender. Consult your own real estate attorney about contract questions.</p>
    </article>
  </main>;
}
