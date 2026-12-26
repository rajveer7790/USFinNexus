import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import FdicCoverageCalculator from './FdicCoverageCalculator';

const path = '/blog/fdic-insurance-limit';
const url = 'https://usfinnexus.com' + path;
const title = 'FDIC Insurance Limit 2027: $250K Rules, Chart & Calculator';
const description = 'The FDIC limit is $250,000 per depositor, per bank, per ownership category. See the coverage chart, joint and trust rules, limit history and a calculator.';
const image = '/images/fdic-deposit-insurance-2026.webp';
const alt = 'Family reviewing savings and checking accounts protected by FDIC insurance';
const published = '2026-09-10';
const modified = '2026-12-26';

const glance = 'https://www.fdic.gov/resources/deposit-insurance/brochures/deposits-at-a-glance';
const products = 'https://www.fdic.gov/resources/deposit-insurance/financial-products-insured';
const understanding = 'https://www.fdic.gov/resources/deposit-insurance/understanding-deposit-insurance';
const aba = 'https://bankingjournal.aba.com/2026/03/lawmakers-introduce-deposit-insurance-reform-bills/';

export const metadata: Metadata = completeEditorialMetadata({
    title, description, alternates: { canonical: url },
    openGraph: { type: 'article', url, title, description, publishedTime: published, modifiedTime: modified, images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }] },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: 'https://usfinnexus.com' + image, alt }] },
});

const faqs: [string, string][] = [
    ['Is the FDIC limit $250,000 per account or per person?', 'Neither exactly. It is $250,000 per depositor, per FDIC-insured bank, per ownership category. Two savings accounts and a CD in your name alone at the same bank are added together and share one $250,000 limit, while a joint account or an IRA at that bank is a separate category with its own limit.'],
    ['Is the FDIC insurance limit changing in 2027?', 'As of December 26, 2026, the FDIC’s published standard maximum remains $250,000 per depositor, per insured bank, per ownership category. A bill or proposal does not change insured coverage unless it becomes law and takes effect. Check the FDIC’s current Deposit Insurance at a Glance guide before moving deposits.'],
    ['Are joint accounts insured up to $500,000?', 'A joint account with two co-owners is generally insured up to $500,000, because each co-owner’s share of all joint accounts at the same bank is insured up to $250,000. Each owner must have equal withdrawal rights and the bank’s records must show both owners.'],
    ['How much FDIC coverage can a married couple get at one bank?', 'Using common categories, $1.5 million: $250,000 for each spouse’s single accounts, $500,000 for a joint account and $250,000 for each spouse’s IRA deposits. Adding a trust account owned by both spouses with two children as beneficiaries adds up to $1 million more.'],
    ['Can I be FDIC insured with $1,000,000?', 'Yes, even at one bank, if the money sits in different ownership categories. One person could have $250,000 in single accounts, a $250,000 share of a joint account with a spouse, $250,000 in IRA deposits and $250,000 in a trust account naming one beneficiary. Or keep $250,000 at each of four separately chartered FDIC-insured banks.'],
    ['How do I insure more than $250,000?', 'Spread deposits across separate FDIC-insured banks, use ownership categories that match how you actually own the money (joint, retirement or trust accounts), or ask about an insured cash-sweep program. Check that two brand names are not the same bank before you count them twice.'],
    ['How much does the FDIC insure for business accounts?', 'A corporation, partnership or unincorporated association, including an LLC treated that way, is insured up to $250,000 per bank, separately from the owners’ personal accounts. A sole proprietorship’s account is not separate: it counts as the owner’s single account.'],
    ['When did the FDIC limit become $250,000?', 'The Emergency Economic Stabilization Act raised it from $100,000 to $250,000 temporarily on October 3, 2008, and the Dodd-Frank Act made $250,000 permanent on July 21, 2010, retroactive to January 1, 2008.'],
    ['Are CDs and money market accounts FDIC insured?', 'CDs and money market deposit accounts at an FDIC-insured bank are insured deposits, counted with your other accounts in the same ownership category. A money market mutual fund is an investment, not a deposit, and is not FDIC insured.'],
];

const categories: { cat: string; limit: string; note: string; color: string }[] = [
    { cat: 'Single accounts', limit: '$250,000 per owner', note: 'All accounts in one person’s name at the bank are added together', color: '#0f766e' },
    { cat: 'Joint accounts', limit: '$250,000 per co-owner', note: '$500,000 for two owners, $750,000 for three', color: '#2563eb' },
    { cat: 'Certain retirement accounts', limit: '$250,000 per owner', note: 'IRAs, self-directed 401(k), Keogh and 457 plan deposits', color: '#7c3aed' },
    { cat: 'Trust accounts', limit: '$250,000 per beneficiary', note: 'Up to $1,250,000 per owner (five or more beneficiaries)', color: '#d97706' },
    { cat: 'Corporation, partnership, unincorporated association', limit: '$250,000 per entity', note: 'Separate from the owners’ personal accounts', color: '#475569' },
    { cat: 'Employee benefit plan', limit: '$250,000 per participant', note: 'For each participant’s non-contingent interest', color: '#0891b2' },
    { cat: 'Government accounts', limit: '$250,000 per official custodian', note: 'More coverage possible under specific conditions', color: '#be123c' },
];

const history: [string, number, string][] = [
    ['1934', 2_500, 'https://www.fdic.gov/history/1930-1939'],
    ['1934', 5_000, 'https://www.fdic.gov/history/1930-1939'],
    ['1950', 10_000, 'https://www.fdic.gov/history/1950-1959'],
    ['1966', 15_000, 'https://www.fdic.gov/history/1960-1969'],
    ['1969', 20_000, 'https://www.fdic.gov/history/1960-1969'],
    ['1974', 40_000, 'https://www.fdic.gov/history/1970-1979'],
    ['1980', 100_000, 'https://www.fdic.gov/history/1980-1989'],
    ['2008', 250_000, 'https://www.fdic.gov/history/2000-2009'],
];

const couple: [string, string, number][] = [
    ['Spouse A’s single accounts', 'Single', 250_000],
    ['Spouse B’s single accounts', 'Single', 250_000],
    ['Joint account (A and B)', 'Joint', 500_000],
    ['Spouse A’s IRA deposits', 'Retirement', 250_000],
    ['Spouse B’s IRA deposits', 'Retirement', 250_000],
    ['Trust owned by A and B, naming 2 children', 'Trust', 1_000_000],
];
const coupleTotal = couple.reduce((s, r) => s + r[2], 0);
const usd = (n: number) => '$' + n.toLocaleString('en-US');

export default function Page() {
    return (
        <ReviewedGuide title={title} description={description} path={path} published={published} modified={modified} image={image} alt={alt} faqs={faqs}
            answer={<>The FDIC insurance limit for 2027 is <strong>$250,000 per depositor, per FDIC-insured bank, per ownership category</strong>. It is not $250,000 per account: accounts in the same category at the same bank are added together. Using different ownership categories, such as joint, retirement and trust accounts, one household can insure well over $1 million at a single bank.</>}>

            <div className="not-prose my-6 overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-teal-900 to-emerald-800 p-5 text-white shadow-lg sm:p-7">
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-300">FDIC coverage at a glance · 2027</p>
                <p className="mt-2 text-2xl font-black leading-tight sm:text-3xl">The limit is per category, not per account</p>
                <dl className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {[
                        ['$250K', 'per depositor, per bank, per category'],
                        ['$500K', 'joint account with two co-owners'],
                        ['$1.25M', 'trust coverage cap per owner'],
                        ['Since 2008', '$250,000 standard, permanent in 2010'],
                    ].map(([n, l]) => (
                        <div key={l} className="rounded-xl bg-white/10 p-3 ring-1 ring-white/15 sm:p-4">
                            <dt className="sr-only">{l}</dt>
                            <dd className="m-0 text-2xl font-black text-white sm:text-3xl">{n}</dd>
                            <dd className="m-0 mt-1 text-xs text-slate-200 sm:text-sm">{l}</dd>
                        </div>
                    ))}
                </dl>
                <p className="mt-4 text-xs text-slate-300">Source: <a className="underline" style={{ color: '#6ee7b7' }} href={glance}>FDIC, Deposit Insurance at a Glance</a>; checked December 17, 2026.</p>
            </div>

            <nav aria-label="On this page" className="not-prose my-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
                <p className="mb-2 font-bold text-slate-900">On this page</p>
                <ul className="grid gap-1 sm:grid-cols-2">
                    {[['change-2027', 'Is the limit changing in 2027?'], ['chart', 'Coverage chart by account type'], ['calculator', 'Coverage calculator'], ['couple', 'Married couple example: $2.5M at one bank'], ['history', 'FDIC limit history since 1934'], ['covered', 'What is and isn’t covered'], ['more', 'How to insure more than $250,000']].map(([id, l]) => (
                        <li key={id}><a className="text-teal-800 underline" href={`#${id}`}>{l}</a></li>
                    ))}
                </ul>
            </nav>

            <h2 id="change-2027">Is the FDIC insurance limit changing in 2027?</h2>
            <p><strong>No change has taken effect.</strong> On December 17, 2026, the FDIC’s <a href={understanding}>deposit insurance pages</a> still state a standard maximum of $250,000. The figure has not moved since the Dodd-Frank Act made it permanent in 2010.</p>
            <p>Congress is debating changes. On March 25, 2026, lawmakers introduced four bills, <a href={aba}>the ABA Banking Journal reported</a>. The Main Street Depositor Protection Act would raise coverage for <em>noninterest-bearing transaction accounts</em>, the kind businesses use for payroll, to $5 million at certain banks and credit unions. Others would set up emergency guarantees, update the inflation adjustment or order a study. None changes your coverage unless it becomes law and the FDIC applies it, so plan around $250,000.</p>

            <h2 id="chart">FDIC coverage chart by ownership category</h2>
            <p>Each ownership category has its own limit at each bank. Here is how the FDIC sets them:</p>
            <div className="not-prose my-5 grid gap-3 sm:grid-cols-2">
                {categories.map(c => (
                    <div key={c.cat} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm" style={{ borderLeft: `6px solid ${c.color}` }}>
                        <p className="text-sm font-bold text-slate-900">{c.cat}</p>
                        <p className="mt-1 text-xl font-black" style={{ color: c.color }}>{c.limit}</p>
                        <p className="mt-1 text-sm text-slate-600">{c.note}</p>
                    </div>
                ))}
            </div>
            <p>Source: <a href={glance}>FDIC Deposit Insurance at a Glance</a> and <a href={products}>Financial Products That Are Insured by the FDIC</a>. For each trust owner, count distinct eligible beneficiaries across that owner’s trust deposits at the bank. The limit is $250,000 per eligible beneficiary, up to $1,250,000 for that owner. Multiplying by the number of owners is only a shortcut when each owner has the same eligible beneficiary count; pooled deposits can still overstate coverage when owners have unequal balances. The rule took effect April 1, 2024.</p>

            <h2 id="calculator">FDIC coverage calculator</h2>
            <p>The estimator withholds an insured-total result until you confirm that the simplified joint-account and trust-account assumptions fit. It cannot safely aggregate unlike co-owner groups or trust arrangements from a single combined balance. If your ownership, trust beneficiaries or account records are mixed or uncertain, leave the estimate unconfirmed and use the FDIC’s <a href="https://edie.fdic.gov/">Electronic Deposit Insurance Estimator (EDIE)</a> or ask the bank to identify the charter and ownership records it reports.</p>
            <p>Enter your balances at one bank to see how much is insured and how much sits above the limit. Run it again for each bank you use.</p>
            <FdicCoverageCalculator />
            <h3>Why three co-owners do not always mean $750,000 is insured</h3>
            <p>In <a href="https://www.fdic.gov/deposit-insurance/your-insured-deposits-brochure-english#page=10">the FDIC’s joint-account example</a>, Mary and John share two accounts totaling $480,000. They also share a separate $270,000 CD with Robert. At the same bank, Mary and John each have $330,000 in joint deposits, and Robert has $90,000. That leaves $80,000 uninsured for Mary and $80,000 for John: <strong>$590,000 insured and $160,000 uninsured</strong>. Robert’s unused limit cannot cover someone else’s deposits.</p>

            <h2 id="couple">Example: how a married couple can insure $2.5 million at one bank</h2>
            <p>The categories stack. A married couple with two children could hold these accounts at one FDIC-insured bank and be fully covered:</p>
            <div className="overflow-x-auto">
                <table style={{ overflowWrap: 'normal', wordBreak: 'normal' }}>
                    <caption>Couple’s maximum at one bank</caption>
                    <thead><tr><th scope="col">Account</th><th scope="col">Type</th><th scope="col">Insured up to</th></tr></thead>
                    <tbody>
                        {couple.map(([a, c, n]) => <tr key={a}><th scope="row">{a}</th><td>{c}</td><td className="whitespace-nowrap">{usd(n)}</td></tr>)}
                        <tr><th scope="row">Total</th><td></td><td className="whitespace-nowrap"><strong>{usd(coupleTotal)}</strong></td></tr>
                    </tbody>
                </table>
            </div>
            <p>The trust line assumes the spouses have equal shares and each names the same two eligible beneficiaries. The example uses $500,000 of trust coverage per spouse. If the couple skips the trust, the total is $1.5 million. Each spouse’s single accounts are added together, so a third savings account in Spouse A’s name would not add coverage.</p>

            <h2 id="history">FDIC insurance limit history since 1934</h2>
            <p>The limit has risen seven times. The last increase was in 2008, during the financial crisis:</p>
            <figure className="not-prose my-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                <figcaption className="text-base font-bold text-slate-900">Standard FDIC coverage limit by year it took effect</figcaption>
                <ul className="mt-3 space-y-2">
                    {history.map(([y, n, src], i) => (
                        <li key={`${y}-${n}`} className="grid items-center gap-2 text-sm" style={{ gridTemplateColumns: '3rem minmax(0,1fr)' }}>
                            <a href={src} className="font-semibold text-slate-700 underline">{y}</a>
                            <span className="flex items-center gap-2">
                                <span className="h-4 rounded-full" style={{ width: `${Math.max(2, (n / 250_000) * 72)}%`, background: i === history.length - 1 ? '#0f766e' : '#5eead4' }} />
                                <span className="whitespace-nowrap font-bold text-slate-900">{usd(n)}</span>
                            </span>
                        </li>
                    ))}
                </ul>
                <p className="mt-3 text-xs text-slate-500">Each year links to the FDIC history page for that decade. The 2008 increase was temporary at first; the Dodd-Frank Act made it permanent on July 21, 2010.</p>
            </figure>

            <h2 id="covered">What FDIC insurance covers, and what it doesn’t</h2>
            <div className="not-prose my-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                    <p className="font-black text-emerald-900">✓ Insured deposits</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-emerald-950">
                        <li>Checking and NOW accounts</li><li>Savings accounts</li><li>Money market deposit accounts</li><li>CDs and other time deposits</li><li>Cashier’s checks and money orders issued by the bank</li>
                    </ul>
                </div>
                <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
                    <p className="font-black text-rose-900">✗ Not insured by the FDIC</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-rose-950">
                        <li>Stocks, bonds and mutual funds, including money market funds</li><li>Crypto assets</li><li>Annuities and life insurance</li><li>Safe deposit box contents</li><li>Treasury bills, notes and bonds (backed by the US government instead)</li>
                    </ul>
                </div>
            </div>
            <p>Investments held at a brokerage can have a different protection, SIPC, which works very differently. Our <Link href="/blog/sipc-vs-fdic-protection-2026">SIPC vs. FDIC guide</Link> compares them. If you use a fintech app, find the partner bank that actually holds your money and check it in <a href="https://banks.data.fdic.gov/bankfind-suite/">FDIC BankFind</a>. If the app itself fails, FDIC insurance does not cover that.</p>

            <h2 id="more">How to insure more than $250,000</h2>
            <div className="not-prose my-5 grid gap-3 sm:grid-cols-2">
                {[
                    ['1', 'Use more than one bank', 'Each separately chartered FDIC-insured bank gets its own limits. Two brand names can belong to one bank, so check BankFind.'],
                    ['2', 'Use real ownership categories', 'Joint, retirement and trust accounts each add coverage, but only when they match how you actually own the money.'],
                    ['3', 'Ask about insured cash sweeps', 'Some banks spread a large balance across partner banks. Read how funds are placed and whether you already bank at a partner.'],
                    ['4', 'Recheck after big events', 'A home sale, inheritance or a beneficiary’s death can change your coverage. Rerun the calculator when balances change.'],
                ].map(([n, h, t]) => (
                    <div key={n} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-700 text-sm font-black text-white">{n}</span>
                        <div><p className="font-bold text-slate-900">{h}</p><p className="mt-1 text-sm text-slate-600">{t}</p></div>
                    </div>
                ))}
            </div>

            <h2 id="united-fidelity">What United Fidelity depositors can verify after the transfer</h2>
            <p>On November 27, 2026, the OCC closed United Fidelity Bank, fsb, and appointed the FDIC as receiver. First-Citizens Bank &amp; Trust Company assumed substantially all deposits, with exceptions for certain brokered deposits and other excluded accounts. Check the receiving bank’s notice for your balance, interest terms and CD maturity, and keep your last statement. <a href="https://comptrollerofthecurrency.gov/news-issuances/news-releases/2026/nr-occ-2026-106.html">OCC closure notice</a> · <a href="https://www.fdic.gov/bank-failures/failed-bank-list/united-fidelity-bank-fsb">FDIC depositor information</a></p>

            <h2 id="tools">Related guides and tools</h2>
            <ul>
                <li>Compare savings options with the <Link href="/blog/high-yield-savings-vs-cd-2026">high-yield savings vs. CD guide</Link> and check renewal dates in the <Link href="/blog/cd-maturity-grace-period-auto-renewal-2026">CD maturity guide</Link>.</li>
                <li>Holding stablecoins? Read <Link href="/blog/are-stablecoins-fdic-insured">whether stablecoins are FDIC insured</Link>.</li>
                <li>Plan cash for a home purchase with the <Link href="/calculators/down-payment">down payment calculator</Link> and the <Link href="/calculators/budget">budget calculator</Link>.</li>
            </ul>
            <p className="text-sm text-slate-600">This guide is educational and does not guarantee coverage. Coverage depends on the bank’s records and FDIC rules; confirm complex trust, business or fiduciary accounts with your bank or the <a href="https://edie.fdic.gov">FDIC’s EDIE estimator</a>.</p>
        </ReviewedGuide>
    );
}
