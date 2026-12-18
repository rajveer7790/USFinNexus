import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/retirement-savings-lost-and-found';
const url = 'https://usfinnexus.com' + path;
const title = 'Find an Old 401(k) With Retirement Savings Lost and Found';
const description = 'Find an old 401(k) or pension through the Labor Department’s database. Learn what a match means, where to look next and what H.R. 11373 would change.';
const image = '/images/retirement-savings-lost-and-found.webp';
const alt = 'Hands sorting archived retirement statements beside a file folder and laptop';
const date = '2026-12-18';
const database = 'https://lostandfound.dol.gov/';
const help = 'https://www.askebsa.dol.gov/WebIntake/home.aspx/optout';
const senate = 'https://www.finance.senate.gov/chairmans-news/crapo-wyden-applaud-unanimous-senate-passage-of-bipartisan-finance-committee-reforms/';
const provision = 'https://www.finance.senate.gov/wp-content/uploads/2026/12/HR-11373-Section-by-Section.pdf';
const pbgc = 'https://www.pbgc.gov/workers-retirees/learn/find-your-retirement-benefits';
const irs = 'https://www.irs.gov/retirement-plans/plan-participant-employee/rollovers-of-retirement-plan-and-ira-distributions';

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
  ['Can I find an old 401(k) with my Social Security number?', 'Yes. After identity verification through Login.gov, the Labor Department’s Retirement Savings Lost and Found can search reported private-sector employer and union plans tied to your Social Security number. Ask the plan administrator to confirm whether a balance or benefit is still payable.'],
  ['Who can I call for help finding an old retirement plan?', 'Call an EBSA Benefits Advisor at 1-866-444-3272 if you need help finding a former employer, union or plan administrator. EBSA staff can help you look for the right contact. The online database search itself requires your own verified Login.gov account.'],
  ['Can I look up my late spouse’s old 401(k) online?', 'The current Labor Department website searches only your own Social Security number. Contact your spouse’s former employer or union and ask for the plan’s survivor benefits or beneficiary claims process. H.R. 11373 addresses beneficiary access, but use the steps the department currently publishes.'],
  ['Does the federal database show my current balance?', 'A match identifies a plan connected to your work history. The administrator can confirm whether money is still held, was transferred or was paid out. Ask for a recent statement, transfer details or payment records based on which answer you receive.'],
];

export default function Page() {
  return (
    <ReviewedGuide
      title={title} description={description} path={path} published="2026-12-18" modified="2026-12-18"
      image={image} alt={alt} faqs={faqs}
      answer={<>Start with the <a href={database}>Labor Department’s Retirement Savings Lost and Found</a> for a missing private-sector 401(k) or pension. Verify your identity through Login.gov, then contact any plan administrator the search lists. Ask whether the benefit is still held, was moved to another provider or was already paid. Congress passed a bill that would improve the contacts the database can provide.</>}
    >
      <h2>What Congress passed on December 16</h2>
      <p>The <a href={senate}>Senate Finance Committee announced</a> that the Senate passed H.R. 11373 by unanimous consent on December 16, 2026. The House had passed the package 355–9. One part of the bill addresses what happens when a former employer’s plan distributed a benefit into a covered IRA or annuity contract. The <a href={provision}>committee’s section-by-section summary</a> says the bill would allow relevant trustee or issuer information to be searched and provided. It also clarifies that information can be provided to a participant’s beneficiary or former beneficiary.</p>
      <p>Legislative passage and website availability are separate dates. As of this review, the latest action verified here is congressional passage. The Labor Department’s current instructions still say the site searches your own Social Security number and cannot locate individual IRAs. The proposed change is about tracing specified destinations of workplace benefits and does not turn the database into a directory of every IRA. If your paperwork already shows a transfer, ask for the new provider’s name now. You can pursue that lead while any website changes are pending.</p>

      <h2>What to do after your search</h2>
      <div className="overflow-x-auto">
        <table>
          <caption>Where to ask for proof of a former workplace retirement benefit</caption>
          <thead><tr><th scope="col">What you find</th><th scope="col">Who to contact</th><th scope="col">What to request</th></tr></thead>
          <tbody>
            <tr><th scope="row">A match with working contact details</th><td>The plan administrator</td><td>A current vested balance or benefit statement</td></tr>
            <tr><th scope="row">A match with a disconnected number</th><td>Former employer, successor, union or EBSA</td><td>The current plan name and verified administrator</td></tr>
            <tr><th scope="row">A transfer to an IRA or an annuity</th><td>The former plan, then the receiving provider</td><td>Transfer date, provider name and a reference or contract number</td></tr>
            <tr><th scope="row">No match or a terminated pension</th><td>Former plan, EBSA or PBGC where applicable</td><td>Plan status and any record of where the benefit went</td></tr>
          </tbody>
        </table>
      </div>
      <h3>Start with one former job at a time</h3>
      <p>Find the employer’s name as it appeared on an old statement, your approximate employment dates and the address you used at the time. A tax form or pay stub may help establish the employer’s name. A retirement statement is more likely to identify the plan and recordkeeper. Save these identifiers in your own records before you log in. When you get a result, note the plan name exactly so you can distinguish two plans from employers with similar names.</p>
      <p>Begin from the official Labor Department site, which routes you to Login.gov for identity verification. A plan entry means you participated at some point. It may still appear even if you previously received the money, moved it to another account or were issued an annuity. Ask the administrator which of those outcomes its records show. If the benefit remains in the plan, request the statement date and the vested amount, or ask for the pension benefit record if there is no individual account balance. See the <a href={help}>Labor Department’s search and support instructions</a>.</p>
      <h3>Follow the money after a transfer or payout</h3>
      <p>“Distributed” describes money leaving the plan. Ask whether it was sent to another provider or paid to you, and request the date, destination and amount recorded at the time. If it was a provider transfer, ask what name and address were on file and for a reference number you can pass to the receiving institution. Get that institution’s contact details independently. If the old plan says it mailed you a check, ask whether the payment cleared, was returned or remained outstanding. Confirm the former address and ask how to request payment records securely.</p>
      <p>If you had both employee contributions and employer contributions, ask the administrator to itemize the vested, forfeited and distributed amounts when those words appear on the same notice. A single transaction label may tell you very little about what happened to the rest of the balance. An old statement helps you ask specific questions. Use the administrator’s written transaction details to reconcile what left the plan before asking a new provider about today’s value.</p>
      <h3>Try another route when the search comes up empty</h3>
      <p>The Labor Department says historical filings can contain expired addresses or phone numbers after a merger or administrator change. If your search returns nothing useful, ask the former employer or union who administers the plan today. If the company disappeared, use the <Link href="/blog/employer-closed-401k-what-to-do">guide to tracking a 401(k) after an employer closes</Link> for the separate abandoned-plan route. An Employee Benefits Security Administration advisor can help locate a contact at <a href="tel:18664443272">1-866-444-3272</a>. The advisor cannot run the private database search for you.</p>
      <p>For some terminated plans, the <a href={pbgc}>Pension Benefit Guaranty Corporation’s Missing Participants Program</a> is another route. A plan may have transferred some unpaid benefits to PBGC or reported that it bought annuities. Find out which list the plan appears on and whether PBGC or an insurer is the next contact. A listing for an employer still needs an individual benefits check. For a government pension, start with that plan’s own administrator.</p>

      <h2>If you’re looking for a deceased spouse’s or relative’s benefit</h2>
      <p>Start with the former employer or union and request its beneficiary or survivor benefits process. Tell the administrator whether you have a benefit statement, policy notice or only a job history. Ask how it verifies entitlement, what documents it requires and how to send them securely. When a terminated plan is listed with PBGC, the agency also describes a process for assisting a surviving spouse or other relative. The administrator or relevant agency needs to verify the claim before you can rely on a possible benefit.</p>
      <p>Keep any death certificate, account records or identification out of ordinary email unless the administrator gives you a verified secure method. The Labor Department warns that it will never call, text or email to ask for a password or a one-time sign-in code. If someone unexpectedly offers to recover old benefits for a fee, end the conversation and contact the agency or plan using a number you obtained yourself.</p>

      <h2>Once you have a verified amount, update your retirement plan</h2>
      <p>Enter the confirmed balance in the <Link href="/calculators/retirement">retirement savings calculator</Link> and compare the projection with your previous estimate. If the same dollars were already included under a current IRA, count them only once. Keep a monthly pension estimate separate from account principal and confirm the starting date before including that income in a plan.</p>
      <p>If you decide to move an eligible workplace account, ask about costs, investment options and whether the receiving plan accepts the money. The <a href={irs}>IRS rollover guide</a> explains how a direct rollover differs from a distribution paid to you and how tax treatment can depend on the type of account and destination. Ask for the written distribution choices before you give instructions. Beneficiaries should confirm which options apply to their claim before requesting any payment.</p>
    </ReviewedGuide>
  );
}
