import type { Metadata } from 'next';
import Link from 'next/link';
import ArticleSchema from '@/components/ArticleSchema';
import Breadcrumbs from '@/components/Breadcrumbs';
import CalculatorFAQ from '@/components/CalculatorFAQ';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';

const url = 'https://usfinnexus.com/blog/sipc-vs-fdic-protection-2026';
const image = 'https://usfinnexus.com/images/sipc-vs-fdic-protection-2026.webp';
const title = 'SIPC vs. FDIC Insurance 2026: What Each One Covers';
const metaTitle = title;
const description = 'Compare SIPC and FDIC protection, including coverage limits, brokerage cash sweeps, money market funds, multiple accounts and losses that are not covered.';
const faqs = [
  { question: 'Is SIPC the same as FDIC insurance?', answer: 'No. FDIC insurance protects eligible deposits at an insured bank if that bank fails. SIPC works in a brokerage liquidation to restore missing cash and securities held for customers, subject to limits. SIPC does not insure investment performance.' },
  { question: 'How much does SIPC protect?', answer: 'SIPC protection is generally limited to $500,000 per customer capacity at a member brokerage, including a $250,000 limit for cash held in connection with buying or selling securities. The limits do not reimburse market losses.' },
  { question: 'How much does the FDIC insure?', answer: 'The standard FDIC insurance amount is $250,000 per depositor, per insured bank, per ownership category. Different ownership categories can qualify for separate coverage when FDIC requirements are met.' },
  { question: 'Is cash in a brokerage account protected by SIPC or FDIC?', answer: 'It depends on where the cash is held. A free credit balance may receive SIPC protection, while cash swept to eligible deposits at partner banks may receive pass-through FDIC coverage. A money market mutual fund is a security and may receive SIPC protection, not FDIC insurance.' },
  { question: 'Does SIPC protect stocks that fall in value?', answer: 'No. SIPC does not reimburse losses caused by a decline in the market value of stocks, bonds, funds or other investments.' },
  { question: 'Are crypto assets or stablecoins covered by FDIC or SIPC?', answer: 'Generally no. FDIC insurance covers deposits at insured banks, not crypto assets, and SIPC protects customers of member brokerages against missing cash and securities, not crypto assets that are not securities. A crypto company is not a bank because it says so. Verify any claim with the FDIC and SIPC directly.' },
  { question: 'Can I have more than $250,000 insured at one bank?', answer: 'Yes, if the money is in different ownership categories, such as a single account, a joint account and a retirement account, each category can be insured up to the limit when FDIC rules are met. Separate banks also have separate limits. Use the FDIC’s electronic deposit insurance estimator to check your own mix.' },
  { question: 'How can I check whether a brokerage is a SIPC member?', answer: 'Use the member search at SIPC.org and verify the legal broker-dealer name shown on your account statement. A brand may offer several products through different legal entities.' }
];

export const metadata: Metadata = {
  title: metaTitle,
  description,
  alternates: { canonical: url },
  openGraph: { type: 'article', title: metaTitle, description, url, siteName: 'USFinNexus', images: [{ url: image, width: 1200, height: 630, alt: 'Investor comparing brokerage protection with bank deposit insurance' }] },
  twitter: { card: 'summary_large_image', title: metaTitle, description, images: [image] }
};

export default function Page() { return <>
  <ArticleSchema title={title} description={description} url={url} datePublished="2026-10-12" dateModified="2026-12-28" authorName="USFinNexus Editorial Team" image={image} keywords={['SIPC vs FDIC', 'SIPC protection limits 2026', 'FDIC insurance limits', 'brokerage cash sweep protection', 'is brokerage account insured']} />
  <main className="max-w-4xl mx-auto px-4 py-8"><Breadcrumbs items={[{ name: 'Blog', item: '/blog' }, { name: title, item: '/blog/sipc-vs-fdic-protection-2026' }]} />
    <article className="prose prose-slate max-w-none">
      <p className="text-sm font-bold uppercase tracking-wider text-blue-700">Banking & Investing · Updated December 28, 2026</p>
      <h1>{title}</h1>
      <p className="lead"><strong>Answer first:</strong> FDIC insurance and SIPC protection solve different failures. FDIC insurance generally covers eligible bank deposits up to $250,000 per depositor, per insured bank, per ownership category. SIPC generally protects up to $500,000 per customer capacity at a member brokerage, including up to $250,000 for cash held to buy securities, when customer assets are missing during a brokerage liquidation. Neither program protects an investment from losing market value.</p>
      <div className="not-prose my-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100"><img src="/images/sipc-vs-fdic-protection-2026.webp" alt="Investor comparing brokerage protection with bank deposit insurance" width="1200" height="630" className="h-auto w-full" /></div>
      <aside className="not-prose my-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950"><strong>Important:</strong> Coverage depends on the legal institution, account ownership, product and records—not the logo on an app. Verify the bank through FDIC BankFind and the brokerage through SIPC before relying on a stated limit.</aside>

      <h2>Which protection applies to your money?</h2><div className="overflow-x-auto"><table><thead><tr><th scope="col">Where the money is</th><th scope="col">Program</th><th scope="col">Standard limit</th></tr></thead><tbody><tr><th scope="row">Checking, savings or CD at an FDIC-insured bank</th><td>FDIC</td><td>$250,000 per depositor, per bank, per ownership category</td></tr><tr><th scope="row">Securities and cash at a failed SIPC-member broker</th><td>SIPC</td><td>$500,000, including up to $250,000 for cash</td></tr><tr><th scope="row">Market value falls</th><td>Neither</td><td>Losses are not covered</td></tr><tr><th scope="row">Crypto held as a bank product</th><td>Not FDIC</td><td>Not a covered deposit</td></tr></tbody></table></div><h2>SIPC vs. FDIC at a glance</h2>
      <div className="not-prose overflow-x-auto my-6"><table className="min-w-full border-collapse text-sm"><thead><tr className="bg-slate-100"><th className="border p-3 text-left">Question</th><th className="border p-3 text-left">FDIC</th><th className="border p-3 text-left">SIPC</th></tr></thead><tbody>
        <tr><td className="border p-3">Main purpose</td><td className="border p-3">Protect eligible deposits when an insured bank fails</td><td className="border p-3">Restore missing customer cash and securities when a member brokerage fails</td></tr>
        <tr><td className="border p-3">Basic limit</td><td className="border p-3">$250,000 per depositor, per insured bank, per ownership category</td><td className="border p-3">$500,000 per customer capacity, including a $250,000 cash limit</td></tr>
        <tr><td className="border p-3">Typical products</td><td className="border p-3">Checking, savings, bank money market deposit accounts and CDs</td><td className="border p-3">Stocks, bonds, mutual funds and qualifying cash held for securities transactions</td></tr>
        <tr><td className="border p-3">Market losses</td><td className="border p-3">Not applicable to investments</td><td className="border p-3">Not covered</td></tr>
        <tr><td className="border p-3">Where to verify</td><td className="border p-3">FDIC BankFind Suite</td><td className="border p-3">SIPC member database</td></tr>
      </tbody></table></div>
      <p>The dollar limits look similar, which causes confusion, but the trigger and protected property are different. FDIC coverage follows deposits and ownership categories at an insured bank. SIPC protection is part of a legal process designed to return customer property when a brokerage is liquidated and securities or cash are missing.</p>

      <h2>What FDIC insurance covers</h2>
      <p>The FDIC says the standard amount is $250,000 per depositor, per insured bank, per ownership category. Eligible products include checking and savings accounts, bank money market deposit accounts and certificates of deposit. Stocks, bonds, mutual funds, crypto assets, life insurance and annuities are not FDIC-insured products—even if a bank sells them.</p>
      <p>Accounts in the same ownership category at the same bank are generally added together. Opening three single-owner savings accounts at one bank does not create three separate $250,000 limits. A joint account, certain trust accounts and retirement deposit accounts may fall into different categories, but each category has detailed rules. Use the FDIC's Electronic Deposit Insurance Estimator for a personalized review rather than relying on a simple account count.</p>
      <p>Bank brands can also be misleading after mergers or when one banking organization operates several websites. The relevant question is whether the deposits are held at the same FDIC certificate number. If two apps place deposits at the same underlying bank in the same ownership category, aggregation may reduce the amount insured.</p>

      <p><strong>Example:</strong> If your app labels $15,000 as cash, check the statement for where it is actually held. A deposit swept to a participating bank may be counted with your other deposits at that bank for qualifying FDIC coverage. A money market mutual fund is an investment, not an FDIC-insured deposit, even if the brokerage displays it next to cash.</p>
      <h2>What SIPC protection covers</h2>
      <p>SIPC protects customers of a member broker-dealer if the firm fails financially and customer cash or securities are missing. The general limit is $500,000 per customer capacity, including a $250,000 limit for cash held in connection with buying or selling securities. SIPC usually works first to return registered securities to customers; the protection limit matters when property cannot be located or returned.</p>
      <p>SIPC identifies stocks, bonds, Treasury securities, certificates of deposit, mutual funds, money market mutual funds and certain other registered instruments as securities for its purposes. It does not cover every financial product. Commodity futures, many foreign-exchange positions, fixed annuity contracts and unregistered investment contracts can fall outside protection.</p>
      <p>Most importantly, SIPC is not protection against a bad investment. If a stock falls 60%, a bond defaults or a fund's net asset value declines, SIPC does not restore the lost market value. It also does not generally cover losses from poor advice or a trade that you authorized but later regretted.</p>

      <h2>The brokerage cash-sweep question</h2>
      <p>Uninvested brokerage cash may sit in several places, and the answer changes by program. A brokerage “free credit balance” may be treated as cash under SIPC. A money market mutual fund is a security, so shares may fall under the overall $500,000 SIPC limit rather than the $250,000 cash sublimit. A bank sweep can send cash to deposit accounts at one or more participating banks, where eligible balances may receive pass-through FDIC insurance.</p>
      <p>The SEC's cash-sweep bulletin warns investors to read the program terms. Ask where the cash is held, which legal institution is the custodian, whether it is a deposit or security, how many banks participate, what interest rate is paid and how existing deposits at those banks affect coverage. Your direct savings and swept brokerage cash at the same bank can be aggregated.</p>
      <p><strong>Example:</strong> If you hold $200,000 directly at an insured bank and your broker sweeps $100,000 to the same bank in the same ownership category, the combined balance is $300,000. Assuming the sweep qualifies for pass-through coverage and ignoring accrued interest, $250,000 is insured and $50,000 exceeds the standard limit.</p>
      <p>Do not assume a high advertised “cash balance” limit is guaranteed in every circumstance. Pass-through FDIC coverage depends on recordkeeping and ownership requirements. Some brokers also offer more than one sweep choice, such as a bank deposit sweep and a money market fund, with different yields, risks and protections.</p>

      <h2>How multiple brokerage accounts are treated</h2>
      <p>SIPC uses “separate capacity,” not simply the number of account numbers. Two individual taxable accounts in the same name at the same failed brokerage are generally combined for the limit. An individual account, a qualifying joint account and an eligible retirement account may be treated as different capacities. Creating duplicate account numbers in the same capacity does not multiply protection.</p>
      <p>Coverage is also applied at each SIPC member brokerage. But a financial brand can include an introducing broker, a clearing broker, a bank and an adviser. Read the statement to find the legal broker-dealer that carries the account. Verify that exact entity in the SIPC member database.</p>

      <h2>Four situations these protections do not fix</h2>
      <h3>1. Normal investment losses</h3>
      <p>A lower account value caused by market prices is not missing property. Use the <Link href="/calculators/investment">investment calculator</Link> to model returns conservatively, but remember that projections are not guaranteed.</p>
      <h3>2. Concentration risk</h3>
      <p>Deposit or brokerage protection does not make a concentrated portfolio safe. Holding one stock, one sector or one uninsured issuer can create losses even when the custodian remains healthy.</p>
      <h3>3. Fraud you authorize outside the institution</h3>
      <p>If a scammer persuades you to transfer money to a fake investment, neither acronym should be treated as a reimbursement promise. Verify the recipient, pause urgent requests and read our <Link href="/blog/bank-impersonation-scam-2026">bank impersonation scam response guide</Link>.</p>
      <h3>4. Products outside the definitions</h3>
      <p>Crypto assets, commodity interests, annuities and private investments require product-specific analysis. A platform saying it is “regulated” does not mean every asset receives SIPC or FDIC protection.</p>

      <h2>A five-minute protection audit</h2>
      <ol><li><strong>Name the product:</strong> deposit, money market mutual fund, security, annuity, crypto asset or something else.</li><li><strong>Name the legal institution:</strong> copy the bank or broker-dealer name from the statement.</li><li><strong>Verify membership:</strong> use <a href="https://banks.data.fdic.gov/bankfind-suite/bankfind">FDIC BankFind</a> or the <a href="https://www.sipc.org/list-of-members">SIPC member list</a> independently.</li><li><strong>Group ownership correctly:</strong> total balances at the same bank or brokerage under the applicable category or capacity.</li><li><strong>Save records:</strong> retain statements and trade confirmations. SIPC claim deadlines can matter in a liquidation.</li></ol>
      <p>For a broader safety review, use our <Link href="/blog/resilient-investor-checklist-2026">resilient investor checklist</Link>. If cash reserves are the priority, compare liquidity, yield and insurance rather than chasing the highest displayed rate. Our <Link href="/calculators/budget">budget calculator</Link> can help estimate the monthly essentials that need immediate access.</p>

      <h2>Worked example: how much of $1.4 million is protected?</h2>
      <p>Suppose a couple holds the following. These are hypothetical numbers meant to show the method, so confirm the categories with the FDIC and SIPC before relying on them.</p>
      <div className="overflow-x-auto"><table><caption>Hypothetical coverage check at one bank and one brokerage</caption><thead><tr><th scope="col">Account</th><th scope="col">Balance</th><th scope="col">Protection rule used</th><th scope="col">Protected</th><th scope="col">Exposed</th></tr></thead><tbody>
      <tr><th scope="row">Joint savings at Bank A</th><td>$520,000</td><td>FDIC joint category, $250,000 per co-owner</td><td>$500,000</td><td>$20,000</td></tr>
      <tr><th scope="row">Single checking at Bank A (one spouse)</th><td>$180,000</td><td>FDIC single category, $250,000</td><td>$180,000</td><td>$0</td></tr>
      <tr><th scope="row">Traditional IRA CD at Bank A</th><td>$300,000</td><td>FDIC retirement category, $250,000</td><td>$250,000</td><td>$50,000</td></tr>
      <tr><th scope="row">Brokerage securities (member firm)</th><td>$400,000</td><td>SIPC, up to $500,000 per customer capacity for missing assets</td><td>$400,000 if assets are missing</td><td>Market losses are never covered</td></tr>
      </tbody></table></div>
      <p>Bank A: $520,000 + $180,000 + $300,000 = $1,000,000 on deposit. Protected: $500,000 + $180,000 + $250,000 = $930,000. Exposed: $20,000 + $50,000 = $70,000, which could be moved to another bank or a different ownership category. The brokerage line is different in kind. SIPC only steps in when a member firm fails and customer assets are missing, so a market decline is not a covered event. For deeper detail, see our <Link href="/blog/fdic-insurance-limit">FDIC insurance limit guide</Link>, the explainer on <Link href="/blog/are-stablecoins-fdic-insured">whether stablecoins are FDIC insured</Link>, and how <Link href="/blog/brokered-cd-vs-bank-cd">brokered CDs differ from bank CDs</Link>. If you are choosing where to hold cash, compare <Link href="/blog/treasury-bills-vs-high-yield-savings-2026">Treasury bills and high-yield savings</Link> and size your reserve with the <Link href="/blog/emergency-fund-how-much-2026">emergency fund guide</Link>.</p>
      <h2>What happens if a bank or brokerage fails?</h2>
      <p>When an FDIC-insured bank fails, the FDIC typically works to transfer insured deposits to another bank or pays insured amounts. Uninsured balances may become claims against the failed bank's receivership and may not be recovered in full. Customers should not have to buy deposit insurance or pay a stranger to release insured funds.</p>
      <p>In a SIPC liquidation, a court-appointed trustee reviews customer records and claims, transfers accounts when possible and returns customer property. If you receive a claim notice, follow the official trustee instructions and deadline. Be alert for recovery scammers who contact victims and demand an upfront fee.</p>

      <h2>Official sources</h2>
      <ul>
        <li><a href="https://www.sipc.org/for-investors/what-sipc-protects" target="_blank" rel="noopener noreferrer">SIPC: What SIPC Protects</a></li>
        <li><a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/investor-bulletin-sipc-protection-part-1-sipc-basics" target="_blank" rel="noopener noreferrer">SEC Investor.gov: SIPC Protection Basics</a></li>
        <li><a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/cash-sweep-programs-uninvested-cash-your-investment-accounts-investor-bulletin" target="_blank" rel="noopener noreferrer">SEC Investor.gov: Cash Sweep Programs</a></li>
        <li><a href="https://www.fdic.gov/resources/deposit-insurance/understanding-deposit-insurance" target="_blank" rel="noopener noreferrer">FDIC: Understanding Deposit Insurance</a></li>
      </ul>

<CalculatorFAQ faqs={faqs} title="SIPC and FDIC Protection FAQs" />
      <h2>Disclaimer</h2><p>This article is general educational information, not legal, investment or insurance advice. Coverage depends on current law, account records, ownership, institution membership and product terms. Confirm your situation directly with the FDIC, SIPC and the regulated institution.</p>
    </article>
  </main>
<ContextualInternalLinks currentSlug="sipc-vs-fdic-protection-2026" showBlogs showCalculators /></>; }
