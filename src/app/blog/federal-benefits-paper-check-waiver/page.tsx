import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/federal-benefits-paper-check-waiver';
const url = 'https://usfinnexus.com' + path;
const title = 'Can You Still Get Federal Benefits by Paper Check?';
const description = 'See what Treasury’s 2027 paper-check waiver changes mean for Social Security and other federal benefits, and who to contact if you need an exception.';
const image = '/images/federal-benefits-paper-check-waiver.webp';
const alt = 'Older adult reviewing a mailed envelope beside a phone and notebook';
const date = '2026-12-18';
const rule = 'https://www.govinfo.gov/content/pkg/FR-2026-12-18/pdf/2026-25864.pdf';
const prior = 'https://www.ssa.gov/blog/en/posts/2026-06-02.html';
const ssa = 'https://www.ssa.gov/deposit/';
const treasury = 'https://godirect.gov/gpw/';
const security = 'https://www.ssa.gov/scam/';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: {
    type: 'article', title, description, url, siteName: 'USFinNexus',
    publishedTime: date, modifiedTime: date,
    images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [{ url: 'https://usfinnexus.com' + image, alt }] },
});

const faqs: [string, string][] = [
  ['Do I have to change an electronic payment I already receive?', 'You generally have no reason to change a working direct deposit or Direct Express arrangement because of this waiver rule. Check with your paying agency separately if you have a new account, an official card replacement notice, or a missing payment.'],
  ['Is there still an automatic federal paper-check waiver based on age?', 'The Treasury final rule removes the old standalone age category. An agency may request Treasury’s approval for certain groups, and individuals can ask about the retained hardship criteria. Ask the paying agency how the transition affects an existing waiver.'],
  ['Where do I apply for a Social Security paper-check waiver in 2027?', 'Under the final rule, the paying agency handles individual hardship requests and sets the application process under Treasury guidance. For Social Security or SSI, verify the current instructions with SSA. The rule takes effect January 19, and agencies that grant hardship waivers have through June 30 to implement procedures.'],
  ['Does this rule change how the IRS sends tax refunds?', 'Payments made under the Internal Revenue Code are outside Part 208. The hardship process in this guide applies to covered federal payments. Follow IRS instructions for a federal tax refund.'],
];

export default function Page() {
  return (
    <ReviewedGuide
      title={title} description={description} path={path} published="2026-12-18" modified="2026-12-18"
      image={image} alt={alt} faqs={faqs}
      answer={<>Some federal benefit recipients may still qualify for a paper-check waiver. A <a href={rule}>Treasury rule effective January 19, 2027</a> moves individual hardship decisions to the agency that pays the benefit. Agencies that grant such waivers have through June 30 to put procedures in place. If you rely on a check, ask your agency how to apply and what to expect for your next payment.</>}
    >
      <h2>What Treasury changed on December 18</h2>
      <p>Treasury’s Bureau of the Fiscal Service published its final rule on December 18, 2026. Electronic payment was already the default for covered federal disbursements. The new rule changes how exceptions work. Previously, for example, <a href={prior}>Social Security’s June 2026 guidance</a> directed hardship applicants to Treasury. Under the final rule, the agency that issues the benefit will decide individual hardship requests. The agency will set its own submission method within Treasury’s guidance.</p>
      <p>Keep two dates separate. January 19, 2027, is when the rule takes effect. June 30, 2027, is the latest date for agencies that grant individual hardship waivers to implement procedures that comply with Treasury guidance. That transition gives agencies time to set up their processes. It does not establish how any given check will be paid while a case is pending. Call the paying agency before relying on an older form, mailing address, or general phone instruction.</p>
      <p>The rule deals with the method of sending a payment, so use the <Link href="/blog/social-security-payment-schedule-2027">2027 Social Security and SSI payment calendar</Link> to check the program’s scheduled date. A missed payment and a request to change the payment method are separate issues. If the scheduled date passes without a payment you expected, ask the paying agency to check issuance and destination while you work on the waiver or electronic setup.</p>

      <h2>Who can request an individual hardship waiver?</h2>
      <p>The new version of section 208.4 keeps two grounds for individual requests. One applies when a mental impairment prevents a person from managing an account at a bank or a Treasury-sponsored account and electronic payment would impose a hardship. The other applies when where the person lives lacks infrastructure to support electronic transfers and they cannot manage one of those accounts. When you call, explain the actual obstacle to using the payment, for instance whether you can reliably access the funds rather than just whether there is a bank branch nearby.</p>
      <p>Age alone no longer falls under the old standalone category once the final rule takes effect. The previous category was narrowly tied to a birthdate and prior receipt of checks. Agencies can still ask Treasury to approve exceptions for certain groups that have a reasonable need for checks. A personal preference for mail does not meet the retained hardship criteria. If you already have an approved waiver, ask whether it continues during the handoff and whether the agency needs a separate request or updated information.</p>

      <h3>What to ask when you call the paying agency</h3>
      <p>Find the agency name on a benefit letter, account page, or the most recent check. Start with the official contact for that agency. For Social Security retirement, disability, or SSI, use <a href={ssa}>SSA’s official payment guidance</a> to find the right contact. For a different federal benefit, start with the agency that pays it. If two different agencies pay you, confirm both arrangements separately.</p>
      <ol>
        <li>Ask who is handling individual hardship requests now and which form or channel is in use.</li>
        <li>Ask what information supports your request and how the agency accepts sensitive documents safely.</li>
        <li>Ask what payment method is on file for the next scheduled payment and what to do if it does not arrive.</li>
        <li>Write down the date, any reference number, and when the agency says to follow up.</li>
      </ol>
      <p>If you are helping someone else, ask how the agency handles assistance and what authority it needs before discussing private details. If you are their appointed representative payee, ask which payment arrangements are available for that role. Keep case information in a private place. During a handoff, a record of the first contact will help you describe what you already submitted and avoid sending identical paperwork to multiple offices.</p>

      <h2>Choose a backup payment method you can actually use</h2>
      <h3>Direct deposit into an account</h3>
      <p>If you have a bank or credit union account, use official program instructions to set up a deposit. Verify routing and account numbers with the institution. Ask which payment is the first one expected to go to the new destination and keep access to the previous account, if possible, until the change is confirmed. If the agency reports that it sent a payment, check the stated destination before concluding that the payment itself is late.</p>
      <h3>Direct Express for eligible recipients without a bank account</h3>
      <p><a href={treasury}>Treasury’s Go Direct site</a> describes Direct Express, a prepaid debit card used for eligible federal benefits. Before selecting a payment option, think through where you can get cash, which bills accept your card, how you would handle a replacement and whether any routine transactions would incur fees. Use official card terms for current fees. A card can work well for someone who can reliably use it, while an applicant who cannot safely access or manage the funds should tell the paying agency about that specific hardship.</p>

      <h2>Make a plan for the next bill before changing anything</h2>
      <p>List the bills due before and just after your next scheduled payment. Separate rent, utilities, groceries and other essentials from bills with flexible timing. The <Link href="/calculators/budget">monthly budget calculator</Link> can help you compare those expenses with money already available. Keep an expected federal payment out of the available balance until it posts or your agency confirms a usable payment method. If a bill may come due first, check whether the provider offers a different due date or a payment arrangement.</p>
      <p>If someone unexpectedly calls claiming they need your password, sign-in code, or a fee to keep benefits coming, end the conversation. Reopen the official agency website yourself and verify the request using the contact listed there. <a href={security}>SSA’s scam guidance</a> explains how to recognize and report government impersonation. Save any genuine agency confirmation for your own records, and use the agency’s secure channel to submit private information.</p>
    </ReviewedGuide>
  );
}
