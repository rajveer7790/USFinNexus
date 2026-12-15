import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import InsuranceChecker from './InsuranceChecker';
import ReserveCoverage from './ReserveCoverage';

const path = '/blog/are-stablecoins-fdic-insured';
const url = 'https://usfinnexus.com' + path;
const title = 'Are Stablecoins FDIC Insured? What the 2027 FDIC Rule Means';
const description = 'No. Under the FDIC’s final rule, stablecoin reserves are not insured to holders. Check whether your cash is a deposit, tokenized deposit or stablecoin.';
const image = '/images/are-stablecoins-fdic-insured.webp';
const alt = 'Chart showing which balances are FDIC insured: bank deposits and tokenized deposits yes, app cash maybe, stablecoins and crypto no';
const date = '2026-12-15';
const rule = 'https://www.govinfo.gov/content/pkg/FR-2026-12-14/html/2026-25361.htm';
const press = 'https://www.fdic.gov/news/press-releases/2026/fdic-board-approves-final-rule-implementing-genius-act';
const notInsured = 'https://www.fdic.gov/resources/deposit-insurance/financial-products-not-insured';
const insured = 'https://www.fdic.gov/resources/deposit-insurance/financial-products-insured';

export const metadata: Metadata = completeEditorialMetadata({
  title, description, alternates: { canonical: url },
  openGraph: { type: 'article', url, title, description, publishedTime: date, modifiedTime: date, images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [{ url: 'https://usfinnexus.com' + image, alt }] },
});

const faqs: [string, string][] = [
  ['Are stablecoins FDIC insured?', 'No. The GENIUS Act says payment stablecoins are not subject to FDIC deposit insurance, and the FDIC’s final rule, effective January 18, 2027, confirms that bank deposits backing stablecoins are not insured to stablecoin holders on a pass-through basis.'],
  ['Is USDC FDIC insured?', 'No. No stablecoin is FDIC insured, including USDC. Deposit insurance covers deposits at FDIC-insured banks, and stablecoins are not deposits.'],
  ['Is PayPal USD (PYUSD) FDIC insured?', 'No. PayPal USD is a stablecoin, and stablecoins are not FDIC insured. A U.S. dollar balance held in a payment app is a separate question that depends on whether the provider holds it at an insured bank under pass-through rules.'],
  ['Is my crypto exchange account FDIC insured?', 'Crypto and stablecoins held on an exchange are not FDIC insured. A U.S. dollar cash balance can be eligible for pass-through coverage only if the exchange keeps it at an FDIC-insured bank with records that meet FDIC rules, and that coverage applies only if the bank fails, not the exchange.'],
  ['What is a tokenized deposit, and is it FDIC insured?', 'A tokenized deposit is a bank deposit recorded with blockchain or other digital-ledger technology. The final rule says the technology used to record deposits does not change whether they are deposits, so a tokenized deposit that meets the legal definition of a deposit is insured like any other deposit, up to the normal limits.'],
  ['What is the difference between a tokenized deposit and a stablecoin?', 'A tokenized deposit is a claim on an insured bank and counts as a deposit. A payment stablecoin is a claim on its issuer, backed by reserve assets, and the law defining payment stablecoins excludes deposits. Only the first can be FDIC insured.'],
  ['When does the FDIC stablecoin rule take effect?', 'The FDIC Board approved the final rule on December 10, 2026. It was published in the Federal Register on December 14, 2026, and takes effect January 18, 2027, the same day as the GENIUS Act’s effective date.'],
  ['If the bank holding a stablecoin’s reserves fails, does the FDIC pay holders?', 'No. Reserve deposits are treated as corporate deposits of the stablecoin issuer. They are added to the issuer’s other corporate deposits at that bank and insured to the issuer for up to $250,000 in total.'],
  ['How fast must a stablecoin issuer redeem my coins?', 'An FDIC-supervised issuer must redeem within two business days of a request, once you are onboarded and there is no legal impediment such as a sanctions hold. The FDIC can extend that timeline if an issuer faces a significant redemption request.'],
  ['What protects stablecoin holders if the issuer fails?', 'Issuers must hold reserves at least equal to the coins outstanding, in assets such as cash, demand deposits and Treasury bills maturing in 93 days or less, and holders have a priority claim on those reserves if the issuer becomes insolvent. That is a different protection from deposit insurance.'],
  ['Do stablecoins pay interest?', 'A payment stablecoin issuer may not pay holders interest or yield solely for holding, using or keeping the coins. Rewards offered by a third party are a separate arrangement and are not deposit interest.'],
];

const rows: [string, string, string, string][] = [
  ['Bank deposit', 'Yes, to $250,000 per depositor, per bank, per ownership category', 'The bank', 'Withdraw under account terms'],
  ['Tokenized deposit', 'Yes, as a deposit, combined with your other deposits at that bank', 'The bank', 'Under account terms'],
  ['App or exchange cash balance', 'Only on a pass-through basis, and only if the partner bank fails', 'The app, or the bank if pass-through applies', 'Under the app’s terms'],
  ['Payment stablecoin', 'No', 'The issuer', 'Within 2 business days for FDIC-supervised issuers'],
  ['Bitcoin or other crypto', 'No', 'No one owes a fixed dollar amount', 'Sell at market price'],
];

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published={date} modified={date} image={image} alt={alt} faqs={faqs}
      answer={<><strong>No, stablecoins are not FDIC insured.</strong> The FDIC’s final rule, effective <strong>January 18, 2027</strong>, says bank deposits that back a stablecoin are insured only to the issuer, as one corporate depositor capped at <strong>$250,000 per bank</strong>. Nothing passes through to you as a holder. A <strong>tokenized deposit</strong> issued by a bank is different: it stays a deposit and is insured like one.</>}>

      <h2 id="check">Check your own money in 30 seconds</h2>
      <p>Most confusion comes from apps that show stablecoins, crypto and dollar cash on the same screen. The checker below sorts your balance into the right bucket and tells you what protects it.</p>
      <InsuranceChecker />

      <h2 id="what-changed">What the FDIC’s December 2026 rule changed</h2>
      <p>The FDIC Board approved the rule on December 10, 2026, and it was <a href={rule}>published in the Federal Register</a> on December 14. It mainly sets up how banks can issue payment stablecoins through subsidiaries, but two parts matter for anyone holding digital dollars:</p>
      <ul>
        <li><strong>Reserve deposits are insured to the issuer, not to you.</strong> A new provision, 12 CFR 330.11(a)(3), treats bank deposits held as reserves for a payment stablecoin or any other stablecoin as corporate deposits of the issuer. They are aggregated with the issuer’s other corporate deposits at the same bank and insured up to $250,000 in total.</li>
        <li><strong>Tokenized deposits are still deposits.</strong> A new rule, 12 CFR 330.3(k), says the technology a bank uses to record deposit liabilities does not affect whether they are deposits.</li>
      </ul>
      <p>The FDIC explained that giving holders pass-through coverage would conflict with the GENIUS Act, which says payment stablecoins are not subject to FDIC deposit insurance and makes it unlawful to say otherwise. The rule takes effect January 18, 2027, the same day as the GENIUS Act, according to the <a href={press}>FDIC’s announcement</a>.</p>

      <h2 id="reserves">Why a fully backed stablecoin still isn’t insured</h2>
      <p>A stablecoin can be backed dollar for dollar and still leave holders without deposit insurance. Issuers must keep reserves at least equal to the coins outstanding, and those reserves can sit partly as bank deposits. But the deposit belongs to the issuer, so the $250,000 limit applies once, to the issuer, at each bank. Try it:</p>
      <ReserveCoverage />

      <h2 id="compare">Deposit vs. tokenized deposit vs. stablecoin vs. app cash</h2>
      <div className="overflow-x-auto">
        <table className="min-w-[640px]" style={{ overflowWrap: 'normal', wordBreak: 'normal' }}>
          <caption>How common digital-dollar balances are protected after January 18, 2027</caption>
          <thead><tr><th scope="col">Balance</th><th scope="col">FDIC insured?</th><th scope="col">Who owes you the money</th><th scope="col">Getting dollars back</th></tr></thead>
          <tbody>{rows.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td></tr>)}</tbody>
        </table>
      </div>

      <h2 id="examples">Three examples with real dollar amounts</h2>
      <h3>1. $8,000 in checking and $3,000 of USDC on an exchange</h3>
      <p>The $8,000 checking balance is insured. The $3,000 of USDC is not. If the exchange or the stablecoin issuer runs into trouble, deposit insurance pays nothing on the USDC; your protection is the issuer’s reserves and your right to redeem.</p>
      <h3>2. $5,000 of dollar cash in a payment app</h3>
      <p>If the app keeps customer cash in a custodial account at a named FDIC-insured bank and the records identify your share, the $5,000 may be insured on a pass-through basis, but only against that bank failing. If the app itself fails, deposit insurance does not apply. If you converted the cash to the app’s stablecoin, it would not be insured at all.</p>
      <h3>3. $300,000 in a single account, part of it tokenized</h3>
      <p>Say you hold $200,000 in a regular account and $100,000 as a tokenized deposit at the same bank, both in your name alone. They are the same ownership category, so they are added together: $250,000 is insured and $50,000 is not. Moving $50,000 to a different insured bank, or to a different ownership category such as a joint account, can bring all of it under coverage.</p>

      <h2 id="before-you-buy">Five checks before you hold digital dollars</h2>
      <ol>
        <li><strong>Read the label.</strong> The GENIUS Act makes it unlawful to market a payment stablecoin as FDIC insured, and FDIC-supervised issuers must state that their coins are not deposits and not insured. A bank deposit product will name the insured bank.</li>
        <li><strong>Find who owes you.</strong> A deposit is owed by a bank. A stablecoin is owed by its issuer; FDIC-supervised issuers must name themselves as the party obligated to redeem.</li>
        <li><strong>Check redemption terms.</strong> FDIC-supervised issuers must publish a redemption policy, their fees and a link to a monthly reserve report, and give at least seven days’ notice before raising fees.</li>
        <li><strong>Separate spending cash from savings.</strong> Keep money you can’t afford to have tied up in an insured deposit account.</li>
        <li><strong>Count your coverage.</strong> Use our <Link href="/blog/fdic-deposit-insurance-limits-2026">FDIC insurance limits guide</Link> to add up balances at each bank, and see <Link href="/blog/sipc-vs-fdic-protection-2026">SIPC vs. FDIC protection</Link> for brokerage cash.</li>
      </ol>
      <p>If you sell crypto or stablecoins at a gain, the sale can be taxable; see our <Link href="/blog/crypto-tax-guide-2026">crypto tax guide</Link>. Use the <Link href="/calculators/crypto-tax">crypto capital gains tax calculator</Link> to estimate the federal tax on an illustrative taxable sale.</p>
      <p>Sources: <a href={rule}>FDIC final rule, 91 FR 82356 (December 14, 2026)</a>; <a href={press}>FDIC press release, December 10, 2026</a>; <a href={insured}>FDIC: Are my deposit accounts insured?</a>; <a href={notInsured}>FDIC: Financial products that are not insured</a>.</p>
    </ReviewedGuide>
  );
}
