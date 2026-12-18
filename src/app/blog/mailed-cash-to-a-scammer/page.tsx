import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/mailed-cash-to-a-scammer';
const url = 'https://usfinnexus.com' + path;
const title = 'Mailed Cash to a Scammer? What to Do Now';
const description = 'Mailed cash after a fake FTC or bank call? Find the Postal Inspection Service number, check USPS intercept eligibility and report a delivered package.';
const image = '/images/mailed-cash-to-a-scammer.webp';
const alt = 'Illustration of a mailed parcel beside a phone with a location pin and a stop symbol';
const date = '2026-12-18';
const recovery = 'https://consumer.ftc.gov/articles/what-do-if-you-were-scammed';
const alert = 'https://consumer.ftc.gov/consumer-alerts/2026/12/scammers-are-still-pretending-be-chairman-andrew-ferguson';
const intercept = 'https://www.usps.com/manage/package-intercept.htm';

export const metadata: Metadata = completeEditorialMetadata({
  title, description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', title, description, url, siteName: 'USFinNexus', publishedTime: date, modifiedTime: date, images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [{ url: 'https://usfinnexus.com' + image, alt }] },
});

const faqs: [string, string][] = [
  ['Can I stop a USPS package after it says out for delivery?', 'USPS Package Intercept is not available once an item is out for delivery or delivered. If you mailed cash, call the U.S. Postal Inspection Service at 1-877-876-2455 anyway. Save the tracking history and your mailing receipt even if an intercept is unavailable.'],
  ['Does “intercept requested” mean I will get my cash back?', 'No. The request asks USPS to try stopping or redirecting an eligible item. It does not guarantee an intercept or confirm what is inside a returned package. Keep checking the carrier status and save any confirmation, return scan and report number.'],
  ['What if the caller already knows my bank or the amount I withdrew?', 'That is not verification. End the conversation and use your official banking app or the number on your card to explain what happened, including anything you disclosed. Do not use contact information sent by the caller.'],
  ['What if I already reported it to the FTC?', 'Still contact the carrier or Postal Inspection Service as applicable. An FTC report documents the scam but does not initiate a carrier intercept. Save both reference numbers if you made both reports.'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2026-12-18" modified="2026-12-18"
      image={image} alt={alt} faqs={faqs}
      answer={<>Mailed cash through USPS after a suspicious call? Call the U.S. Postal Inspection Service now at <a href="tel:18778762455">1-877-876-2455</a>. Have the tracking number handy, but don’t delay the call to find it. If you used a private carrier, call that carrier. If you still have the box, don’t send it. See the <a href={recovery}>FTC recovery instructions</a>.</>}
    >
      <h2>Choose the next step by where the package is</h2>
      <div className="overflow-x-auto">
        <table>
          <caption>First steps for a package containing cash sent because of a scam</caption>
          <thead><tr><th scope="col">Where it is</th><th scope="col">What to do first</th></tr></thead>
          <tbody>
            <tr><th scope="row">Still with you, even with a printed label</th><td>Keep it, end contact and verify the story using an official number.</td></tr>
            <tr><th scope="row">Handed to USPS</th><td>Call the Postal Inspection Service immediately, then check if you can request a Package Intercept.</td></tr>
            <tr><th scope="row">Handed to another carrier</th><td>Call that carrier with the tracking number and ask what it can still do.</td></tr>
            <tr><th scope="row">Already delivered</th><td>Report it anyway, save the scans and ask for a case number. Don’t go to the delivery address.</td></tr>
          </tbody>
        </table>
      </div>
      <h2>Why someone asked you to mail cash in a shoebox</h2>
      <p>On December 17, 2026, the <a href={alert}>Federal Trade Commission warned about an impersonation scam</a> that uses FTC Chairman Andrew Ferguson’s name. Scammers were asking people to put cash in a shoebox and mail it for supposed protection. The conversation might start with a phone call, text or a fake bank alert. The part to pay attention to is the demand that you take money out of your control to keep it safe. The FTC says it won’t contact you unexpectedly to ask for money, financial information or your Social Security number. A real official’s name on a screen doesn’t verify the caller.</p>
      <p>If you printed a label but still have the box, there is nothing for the carrier to intercept. Stop communicating with the caller even if you promised to send it. If the story involved your bank, use the number on your card or in your banking app to verify any alert. Don’t call a number provided by the person who told you to ship cash, and don’t follow a link they send to supposedly cancel the transaction.</p>
      <h2>USPS: report the fraud, then check intercept eligibility</h2>
      <p>Start with the Postal Inspection Service. Explain that you are the sender, that the parcel contains cash and why you believe it was a scam. Share the tracking number, mailing date, origin and destination if you have them. If someone you trust is with you, ask them to find the receipt and check the carrier’s tracking page while you make the call. Save the latest status and timestamps. A scan from the carrier is more useful than what the caller tells you.</p>
      <p><a href={intercept}>USPS Package Intercept</a> is a separate carrier service, not a fraud report or an automatic stop. The sender or an authorized representative can check whether a domestic piece with an eligible barcode qualifies. Retail senders request the intercept online with a USPS.com account. The service is not available once the item is out for delivery or has been delivered. Eligible retail items may be returned to the sender or held at a Post Office under USPS rules.</p>
      <p>If USPS accepts your request, keep the confirmation and monitor the tracking history. A request does not mean the parcel was stopped. USPS lists an intercept fee plus applicable postage if the intercept succeeds; check the official page for the current amount. If the item has no tracking number or the checker says it’s ineligible, still make the fraud report. Save the receipt, the mailing location and roughly when you handed it over. Do not pay a caller or an unfamiliar site that promises to stop delivery.</p>
      <h2>UPS, FedEx or another private carrier: ask what can still be changed</h2>
      <p>Find the carrier on your original receipt or label, especially if you bought shipping through a store or online service. Use contact details from the carrier’s official website or app. Explain that you sent a parcel under false pretenses and ask whether it can still be stopped, held or returned. The carrier may need whoever bought the label or is listed as the shipper to make the request. If you paid a packing store or label service, keep its receipt so you can identify the shipper of record. Don’t assume USPS forms, fees or rules apply. The <a href={recovery}>FTC advises contacting the delivery service promptly</a>.</p>
      <h2>If the package was delivered, make one timeline and report it</h2>
      <p>Save the label, mailing receipt, tracking scans, withdrawal record, dollar amount and any texts, emails or voicemails that show how the scam began. Record when the caller made contact, when you withdrew and shipped the cash, and what the last carrier scan showed. For each call or report, note the time, organization and reference number. Don’t post tracking numbers, account details or addresses publicly. Report the scam at <a href="https://reportfraud.ftc.gov/">ReportFraud.ftc.gov</a> whether or not the box is returned. If you used U.S. Mail, keep the Postal Inspection Service report separate from any USPS intercept confirmation.</p>
      <h3>Tell your bank about separate account activity</h3>
      <p>Cash shipped in a box is not an electronic charge your bank can reverse. If someone also made a separate debit, wire or payment-app transaction, report that transaction to the appropriate provider on its own facts. If you shared a password, a card number or your Social Security number, follow the FTC’s separate steps for exposed identities and accounts. Our <Link href="/blog/bank-impersonation-scam-2026">bank impersonation guide</Link> explains why how the money moved matters when you talk to your bank.</p>
      <h3>Plan your next bills without assuming a refund</h3>
      <p>After you’ve called and reported the scam, list the bills that fall due before your next income arrives. Work with the cash you actually have rather than hoping a shipment will be returned. The <Link href="/calculators/budget">monthly budget calculator</Link> can help organize essentials such as rent, utilities and groceries. It cannot estimate what you might get back. Be wary of someone who contacts you unexpectedly and asks for a fee to recover your cash. Verify follow-up through the official contact you used before. See the <a href="https://consumer.ftc.gov/articles/refund-and-recovery-scams">FTC’s refund and recovery scam guidance</a>.</p>
    </ReviewedGuide>
  );
}
