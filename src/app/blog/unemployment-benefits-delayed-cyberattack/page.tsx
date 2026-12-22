import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import BenefitGapEstimator from './BenefitGapEstimator';

const path = '/blog/unemployment-benefits-delayed-cyberattack';
const url = `https://usfinnexus.com${path}`;
const title = 'Unemployment Benefits Delayed by Cyberattack? What to Do';
const description = 'Cyberattacks took state unemployment systems offline in December 2026. See official status for CT, ME, MD and KS, how back pay works and how to spot fraud.';
const image = '/images/unemployment-benefits-delayed-cyberattack.webp';
const alt = 'Bar chart of days state unemployment systems were offline through December 21, 2026: Kansas 14, Connecticut 9, Maine 8';
const date = '2026-12-22';

const dol = 'https://www.dol.gov/newsroom/releases/osec/osec20261211-0';
const ctPay = 'https://portal.ct.gov/dol/communications/press-room/2026/ct-dept-of-labor-reemployct-cyberattack-update-claimant-payment-date';
const ctData = 'https://portal.ct.gov/dol/communications/press-room/2026/ct-dept-of-labor-reemployct-cyberattack-update';
const ctLive = 'https://portal.ct.gov/dol/communications/press-room/2026/ct-dept-of-labor-reemployct-cyberattack-update-go-live';
const meOffline = 'https://www.maine.gov/labor/news_events/article.shtml?id=13370159';
const mePay = 'https://www.maine.gov/labor/news_events/article.shtml?id=13370213';
const meUi = 'https://www.maine.gov/unemployment/';
const mdFaq = 'https://labor.maryland.gov/unemployment-insurance/beacon-cybersecurity-faqs.shtml';
const ks = 'https://content.govdelivery.com/accounts/KSOG/bulletins/4368105';
const ksOrder = 'https://content.govdelivery.com/attachments/KSOG/2026/12/21/file_attachments/3905562/EO%2026-08%20KDOL%20Cyberattack%20Response%20Executed.pdf';
const ksNews = 'https://www.wibw.com/2026/12/21/gov-kelly-issues-disaster-declaration-executive-order-response-kdol-ai-cyberattack/';
const ksCertify = 'https://www.dol.ks.gov/unemployment/file-weekly-certification';
const irs = 'https://www.irs.gov/identity-theft-fraud-scams/identity-theft-and-unemployment-benefits';
const cnbc = 'https://www.cnbc.com/2026/12/17/cyberattacks-unemployment-benefits.html';
const ap = 'https://www.pbs.org/newshour/nation/cyberattacks-hit-unemployment-claims-and-government-payroll-systems-in-multiple-states';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: {
    type: 'article', title, description, url, publishedTime: date, modifiedTime: date,
    images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [{ url: 'https://usfinnexus.com' + image, alt }] },
});

const offline: [string, string, number][] = [
  ['Kansas', 'Public access off Dec. 8', 14],
  ['Connecticut', 'Shut down Dec. 13', 9],
  ['Maine', 'Offline Dec. 14, 1:30 a.m.', 8],
];

const faqs: [string, string][] = [
  ['Will I lose unemployment benefits because my state system was down?', 'The states covered here say no. Kansas says claimants will not lose benefits they are otherwise eligible for because the system is offline, Maine says claimants will not lose benefits for eligible weeks, and Maryland says residents will receive all the benefits they qualify for. You still need to certify for each week once your state opens a way to do it, by phone, a temporary portal or the restored system.'],
  ['When will Connecticut unemployment payments arrive?', 'On December 20, 2026, the Connecticut Department of Labor said it had submitted 9,700 held payments, totaling $5.1 million, for continuing claims filed December 11 to 13, with money reaching bank accounts starting Monday, December 21. It estimated that ReEmployCT would go live on Tuesday, December 22, for filers with an existing claim. After the system is back, deposits can take 24 to 48 hours to appear.'],
  ['Can I file a new unemployment claim during the outage?', 'It depends on the state. Maine is taking claims by phone at 1-800-593-7660. Maryland said it could not accept new claims while BEACON is offline, and new claims were still closed in Kansas as of December 21. Connecticut said new applications are waiting on a verification process because the Social Security Administration verification system is down. Check your own state labor department website before you assume you cannot apply.'],
  ['How do I know if someone filed an unemployment claim in my name?', 'Warning signs listed by the IRS include mail about an unemployment claim you did not file, an unexpected payment or debit card, and a Form 1099-G showing benefits you did not receive. Report it to the state agency that issued the form and ask for a corrected 1099-G. When you file taxes, report only the unemployment income you actually received.'],
  ['Should I freeze my credit after an unemployment data breach?', 'Connecticut recommends that affected filers notify their bank and place a freeze with Experian, TransUnion and Equifax. A freeze is free and stops most new credit accounts from being opened in your name until you lift it. If your state notifies you that your data was exposed, accept the credit monitoring it offers and watch your bank account for changes you did not make.'],
];

function OfflineChart() {
  const max = 14;
  const w = (d: number) => (d / max) * 220;
  return (
    <figure className="not-prose my-6 rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
      <figcaption className="font-bold">Calendar days without online unemployment access, through December 21, 2026</figcaption>
      <svg viewBox="0 0 360 186" role="img" aria-label="Kansas: 14 days since public access was disabled on December 8. Connecticut: 9 days since its system shut down on December 13. Maine: 8 days since it went offline on December 14." className="mt-3 h-auto w-full max-w-xl">
        {offline.map(([state, start, days], i) => (
          <g key={state} transform={`translate(0 ${i * 60})`}>
            <text x="0" y="14" fontSize="14" fontWeight="700" fill="#0f172a">{state}</text>
            <text x="102" y="14" fontSize="12" fill="#475569">{start}</text>
            <path d={`M0 22H${w(days) - 4}q4 0 4 4v14q0 4 -4 4H0Z`} fill={i === 0 ? '#b91c1c' : '#1d4ed8'}><title>{`${state}: ${days} days`}</title></path>
            <text x={w(days) + 8} y="39" fontSize="14" fontWeight="700" fill="#0f172a">{days} days</text>
          </g>
        ))}
        <line x1="0.5" x2="0.5" y1="20" y2="168" stroke="#475569" />
      </svg>
      <p className="mt-2 text-sm text-slate-600">Sources: <a className="underline" href={ks}>Kansas Department of Labor (Dec. 15)</a>, <a className="underline" href={ksNews}>WIBW (Dec. 21)</a>, <a className="underline" href={ctData}>Connecticut DOL (Dec. 16)</a>, <a className="underline" href={meOffline}>Maine DOL (Dec. 14)</a>. Counts include the start date. Maryland is left out because its notices do not give a start date. Bars start at zero.</p>
    </figure>
  );
}

function StatCards() {
  const cards: [string, string, string][] = [
    ['17+', 'states reported attacks on unemployment systems', 'AP, via CNBC, Dec. 17'],
    ['66,399', 'Connecticut filers had personal and banking data exposed', 'CTDOL, Dec. 16'],
    ['$5.1M', 'in held Connecticut payments released to 9,700 claims', 'CTDOL, Dec. 20'],
    ['14 days', 'Kansas public access had been off as of Dec. 21', 'KDOL, via WIBW, Dec. 21'],
  ];
  return (
    <div className="not-prose my-6 grid gap-3 sm:grid-cols-2">
      {cards.map(([n, t, s]) => (
        <div key={n} className="rounded-xl border border-slate-200 bg-white p-4 text-slate-900">
          <p className="text-3xl font-black text-blue-800">{n}</p>
          <p className="mt-1 text-sm font-semibold">{t}</p>
          <p className="mt-1 text-xs text-slate-600">{s}</p>
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published={date} modified={date}
      image={image} alt={alt} faqs={faqs}
      answer={<>If a December 2026 cyberattack froze your state&apos;s unemployment system, keep certifying through whatever channel your state opens. In the states reviewed here, eligible weeks are paid later rather than lost. Change your password when the portal returns, check that your direct deposit details were not altered, and watch for a Form 1099-G for a claim you never filed.</>}
    >
      <p className="text-sm font-bold uppercase tracking-wider text-blue-700">Benefits · Status checked December 22, 2026</p>
      <p>Since early December, attackers have hit state unemployment insurance systems across the country. The <a href={dol}>U.S. Department of Labor said on December 11</a> that its Office of Inspector General is leading a criminal investigation and that no federal systems were compromised. Several states shut their claim portals to protect data, so some people could not file, certify or get paid in the weeks before Christmas.</p>
      <StatCards />
      <div className="not-prose my-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-slate-900">
        <p className="font-bold">Key takeaways</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          <li>Kansas, Maine and Maryland say an outage does not cost you benefits for weeks you were eligible.</li>
          <li>Connecticut planned to reopen ReEmployCT on December 22 for existing claims, with a required password change.</li>
          <li>New claims are the hardest part: Maryland and Kansas were not accepting them, and Connecticut was waiting on Social Security verification.</li>
          <li>Connecticut says it does not do claims or account work by text or social media. In any state, do not click a link offering to &ldquo;fix&rdquo; your claim.</li>
          <li>A 1099-G for benefits you never got is a sign of identity theft. Ask the state for a corrected form.</li>
        </ul>
      </div>

      <h2>Which state unemployment systems are down?</h2>
      <p>The table lists what each labor department said in its own notices. Status can change daily, so open the linked page before you act. CNBC reported on December 17 that Texas, Missouri and Mississippi had also limited online access. Its report also listed Arizona, Colorado, Indiana, Louisiana, Michigan, New Jersey, Oregon, South Carolina, Virginia and Wisconsin as states that saw suspicious activity but stayed online. The table covers only the four states whose official notices we read. The official pages for Texas, Missouri and Mississippi would not load for us, and we did not check the other states&apos; pages.</p>
      <div className="overflow-x-auto">
        <table className="min-w-[640px] text-sm [&_caption]:text-left [&_td:last-child]:whitespace-nowrap [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]">
          <caption>Official unemployment system status in four states, December 2026</caption>
          <thead><tr><th scope="col">State</th><th scope="col">What the agency says</th><th scope="col">How to certify or file now</th><th scope="col">Latest notice</th></tr></thead>
          <tbody>
            <tr><th scope="row">Connecticut</th><td>ReEmployCT shut Dec. 13. Go-live estimated for Tue., Dec. 22, for existing claims. Held payments for Dec. 11–13 claims released.</td><td>Existing claims: sign in after go-live and change your password. New claims: waiting on a verification process.</td><td><a href={ctPay}>Dec. 20</a></td></tr>
            <tr><th scope="row">Maine</th><td>ReEmployME offline since Dec. 14. Dec. 13 claims reviewed and paid. Later claims still delayed.</td><td>Phone 1-800-593-7660 (TTY 711). In person Thursdays, 9 a.m.–1 p.m., at five CareerCenters.</td><td><a href={mePay}>Dec. 19</a></td></tr>
            <tr><th scope="row">Maryland</th><td>BEACON offline. Continuing claimants can certify the week ending Dec. 19. Dec. 5 and Dec. 12 weeks to be added.</td><td>Temporary certification portal or 667-207-6520: 7 a.m.–7 p.m. Dec. 21–23, 8 a.m.–4 p.m. Dec. 24, closed Dec. 25. New claims are not accepted yet.</td><td><a href={mdFaq}>FAQ page</a></td></tr>
            <tr><th scope="row">Kansas</th><td>Public access off since Dec. 8, with no date for full return. A Dec. 21 order lets the state accept backdated claims.</td><td>Existing claims: file weekly certifications at <a href={ksCertify}>dol.ks.gov</a>. New claims still could not be filed as of Dec. 21.</td><td><a href={ksOrder}>Dec. 21</a></td></tr>
          </tbody>
        </table>
      </div>
      <OfflineChart />

      <h2>Will I still get paid for the weeks I missed?</h2>
      <p>For eligible claimants, the official answer so far is yes. <a href={ks}>Kansas</a> says that, in accordance with the law, claimants will not lose benefits they are otherwise eligible to receive because the system is offline. <a href={meUi}>Maine</a> says claimants will not lose benefits for eligible weeks. <a href={mdFaq}>Maryland</a> says residents will receive all the benefits they qualify for and plans to add earlier weeks to its temporary certification portal.</p>
      <p>&ldquo;Not lost&rdquo; does not mean automatic. In most states you still have to certify each week, answer the work search questions and confirm your identity. Write down every week you could not certify, the dates you tried and any confirmation numbers from phone calls. That record helps if a week is later flagged as late.</p>
      <p>Expect a short lag even after a state releases money. Connecticut says deposits can take 24 to 48 hours to appear. Maine says the timing depends on your bank. Payments for held weeks may arrive together, which is a good moment to recheck any tax withholding you chose, since unemployment benefits are taxable federal income.</p>

      <h2>How much cash do you need until the deposit lands?</h2>
      <p>The estimator below shows two numbers: how much in benefits is waiting for you, and whether your cash covers the bills due before it arrives. Use your weekly benefit amount from your state notice, not a guess.</p>
      <BenefitGapEstimator />
      <p>If there is a shortfall, call billers before the due date. Ask your landlord or <Link href="/blog/forbearance-deferment-loan-modification-2026">mortgage servicer about a short-term arrangement</Link>, ask utilities about a payment plan, and ask card issuers about a hardship program. Keep a screenshot or copy of your state&apos;s outage notice to show the delay is not of your making. Our <Link href="/calculators/budget">budget calculator</Link> can help you rank which bills come first, and the <Link href="/blog/emergency-fund-how-much-2026">emergency fund guide</Link> covers how to rebuild a buffer once payments return.</p>

      <h2>What to check when your state portal comes back</h2>
      <ol className="list-decimal pl-5">
        <li><strong>Go to the site yourself.</strong> Type your state labor department&apos;s address or find it from a .gov search result. Connecticut warns that it does not do claims or account work over text or social media.</li>
        <li><strong>Change your password.</strong> Connecticut requires it at first sign-in. Use a password you have not used anywhere else.</li>
        <li><strong>Check your payment details.</strong> State officials told the AP that the attacks included <a href={ap}>an unusual number of changes to claimants&apos; email and banking information</a>. Confirm the bank account, mailing address and email on file match yours.</li>
        <li><strong>Review your payment history.</strong> Compare each certified week with what reached your bank. Report a missing or redirected payment to the agency right away.</li>
        <li><strong>Watch your mail.</strong> If your state says your data was exposed, accept the credit monitoring it offers.</li>
      </ol>

      <h2>What if your data was exposed in the attack?</h2>
      <p>Connecticut said the attack exposed personal and banking information for 66,399 people, about 3% of its 2.2 million past and present filers, most of them without an open claim. It is notifying them, offering credit monitoring and recommending that they <a href={ctLive}>tell their bank and freeze their credit files</a> with Experian, TransUnion and Equifax. Our guide to a <Link href="/blog/credit-freeze-vs-fraud-alert-2026">credit freeze vs. a fraud alert</Link> explains the difference and how to lift a freeze when you need new credit.</p>
      <p>Kansas now says an AI agent obtained some personal information, and that anyone who filed a claim there between July 1, 2018, and December 9, 2026, <a href={ksNews}>may have had information accessed</a>. The state is mailing letters to people who may be affected and offering free credit and identity monitoring.</p>
      <p>Tax season adds one more check. The <a href={irs}>IRS says</a> a Form 1099-G showing unemployment pay you did not receive, or more than you received, can be a sign that someone filed a claim in your name. Report it to the state agency that issued the form and ask for a corrected 1099-G. When you file, report only the benefits you actually received, even if the corrected form has not arrived. The IRS says you do not need Form 14039 for this unless your e-filed return is rejected as a duplicate, and it suggests victims consider an <Link href="/blog/irs-ip-pin-2027">IRS Identity Protection PIN</Link>.</p>

      <h2>Why new claims are taking longer</h2>
      <p>Unemployment agencies verify identity partly by checking Social Security numbers with the Social Security Administration. Connecticut said that, with the SSA verification system down, it is still working on a way to verify new applications. CNBC reported that the SSA confirmed it had <a href={cnbc}>temporarily suspended connections with state unemployment systems</a> to protect its data. Until that is resolved, people who just lost a job may wait longer to start a claim than people who already had one. If that is you, write down the date you first tried to apply and ask the agency how it will treat that date once filing reopens. Our explainer on <Link href="/blog/initial-vs-continuing-jobless-claims">initial vs. continuing jobless claims</Link> covers the difference.</p>

      <h2>Sources</h2>
      <p>U.S. Department of Labor <a href={dol}>statement, Dec. 11, 2026</a>. Connecticut Department of Labor updates of <a href={ctData}>Dec. 16</a> and <a href={ctPay}>Dec. 20</a>. Maine Department of Labor notices of <a href={meOffline}>Dec. 14</a> and <a href={mePay}>Dec. 19</a>, and its <a href={meUi}>unemployment page</a>. Maryland Department of Labor <a href={mdFaq}>BEACON cybersecurity FAQ</a>. Kansas Department of Labor <a href={ks}>update of Dec. 15</a>. Kansas <a href={ksOrder}>Executive Order 26-08, Dec. 21</a>, with details reported by <a href={ksNews}>WIBW</a>. IRS, <a href={irs}>identity theft and unemployment benefits</a>. News coverage: <a href={cnbc}>CNBC, Dec. 17</a> and <a href={ap}>AP via PBS NewsHour</a>.</p>
    </ReviewedGuide>
  );
}
