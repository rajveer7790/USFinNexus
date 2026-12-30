import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/new-years-eve-2026-stock-market-hours-settlement';
const url = `https://usfinnexus.com${path}`;
const title = 'New Year’s Eve 2026 Market Hours and Stock Settlement';
const description = 'Check Dec. 31 NYSE and Nasdaq hours, the 2 p.m. bond-market recommendation, and why a Dec. 31 stock sale can settle Jan. 4 while counting for 2026 taxes.';
const image = '/images/new-years-eve-2026-stock-market-hours-settlement.webp';
const alt = 'Analog clock and open desk planner beside a window overlooking a financial district';
const nyse = 'https://www.nyse.com/trade/hours-calendars';
const nasdaq = 'https://www.nasdaq.com/market-activity/stock-market-holiday-schedule';
const sifma = 'https://www.sifma.org/news/press-releases/sifma-fixed-income-market-close-recommendations-in-the-u-s-the-u-k-and-japan-for-new-years-day-holiday-2026';
const sec = 'https://www.investor.gov/introduction-investing/investing-basics/glossary/settling-securities-transactions-t1';
const dtcc = 'https://www.dtcc.com/-/media/Files/Downloads/Institutional-Trade-Processing/TradeSuite-ID/Holiday-Processing-B1P3.pdf';
const irs = 'https://www.irs.gov/publications/p550';
const form = 'https://www.irs.gov/instructions/i1099b';

export const metadata: Metadata = completeEditorialMetadata({
    title, description, alternates: { canonical: url },
    openGraph: { type: 'article', title, description, url, publishedTime: '2026-12-30', modifiedTime: '2026-12-30',
        images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: `https://usfinnexus.com${image}`, alt }] },
});

const examples = [
    { trade: 'Wed., Dec. 30, 2026', settlement: 'Thu., Dec. 31, 2026', taxYear: 2026, days: 1 },
    { trade: 'Thu., Dec. 31, 2026', settlement: 'Mon., Jan. 4, 2027', taxYear: 2026, days: 4 },
    { trade: 'Mon., Jan. 4, 2027', settlement: 'Tue., Jan. 5, 2027', taxYear: 2027, days: 1 },
];

const faqs: [string, string][] = [
    ['Is the stock market open on New Year’s Eve 2026?', 'Yes. The regular NYSE and Nasdaq stock sessions on Thursday, December 31, are scheduled for 9:30 a.m. to 4 p.m. Eastern. The exchanges are closed Friday, January 1, and regular stock trading resumes Monday, January 4.'],
    ['Do U.S. bonds close early on December 31?', 'SIFMA recommends a 2 p.m. Eastern close on December 31 for covered U.S. dollar fixed-income trading. Ask your broker about its order cutoff for the specific security. Listed bond ETFs generally follow their stock exchange’s trading session.'],
    ['When does a December 31 stock sale settle?', 'For a standard T+1 stock trade executed Thursday, December 31, 2026, expected settlement is Monday, January 4, 2027. The New Year’s Day holiday and the weekend do not count as settlement business days. Confirm the date on your brokerage trade confirmation.'],
    ['Does a December 31 fill count for 2026 taxes if it settles in January?', 'Generally yes for an ordinary long stock sale on an established market by a calendar-year, cash-method taxpayer in a taxable account. The trade date identifies the year. Verify the actual fill, the account type, and any special treatment of the transaction.'],
    ['Can I withdraw the money to my bank on January 4?', 'January 4 is the expected settlement date for a standard December 31 stock sale. Your withdrawal eligibility and your bank’s receipt date also depend on your account and the broker’s transfer method, cutoff and holds. Check the available-to-withdraw balance and the transfer estimate.'],
];

export default function NewYearsMarketSettlementPage() {
    return <ReviewedGuide title={title} description={description} path={path} published="2026-12-30" modified="2026-12-30" image={image} alt={alt} faqs={faqs}
        answer={<>The NYSE and Nasdaq are scheduled to trade regular hours on <strong>December 31, 2026, from 9:30 a.m. to 4 p.m. Eastern</strong>. SIFMA recommends a 2 p.m. close for covered bond trading. A standard stock sale executed December 31 is expected to settle <strong>January 4, 2027</strong>. An ordinary taxable stock sale generally belongs to the year it executes.</>}>
        <h2>When do stocks and bonds trade around New Year’s Day?</h2>
        <p>Thursday, December 31 is a regular session for stocks on the <a href={nyse}>NYSE</a> and <a href={nasdaq}>Nasdaq</a>. Both exchanges list Friday, January 1 as a holiday. The next regular stock session after Thursday is Monday, January 4. These are scheduled exchange hours in Eastern time. Your brokerage can have separate cutoffs for accepting orders, and extended-hours access varies by broker and order type.</p>
        <p>Individual bonds run on a separate schedule. The <a href={sifma}>December 11 SIFMA notice</a> recommends that trading in covered dollar-denominated fixed-income securities end at 2 p.m. Eastern on December 31 and close for the full day January 1. The recommendation covers markets such as U.S. government debt, municipal bonds and covered corporate bonds. Ask the broker’s fixed-income desk when it will stop taking or executing orders in a particular bond. A displayed quote may not be executable by the time you place the order.</p>
        <p>If your account holds a bond ETF, check the exchange schedule for its ticker. The listed fund shares trade on the exchange, even when the market for the individual bonds inside the fund winds down earlier. Your concern depends on the security you can actually sell. A Treasury note in a brokerage account and shares in a Treasury ETF can each appear under “fixed income” on a portfolio screen, but their trading arrangements differ.</p>

        <h2>What day does a December 31 stock sale settle?</h2>
        <p>Start with the day the trade actually executes. The <a href={sec}>SEC’s Investor.gov settlement explanation</a> says most U.S. securities trades use T+1, the next settlement business day. <a href={dtcc}>DTCC holiday processing guidance</a> confirms that a regular holiday such as New Year’s Day cannot be the settlement date for its covered confirmations. Skip Friday’s holiday and the weekend. For an ordinary stock trade filled Thursday, December 31, the next business day is Monday, January 4.</p>
        <p>Here are three examples for ordinary executed U.S. stock sales using standard T+1 and the exchange holiday calendar. The tax-year column assumes a calendar-year, cash-method investor selling an existing long position in a taxable brokerage account. The broker’s actual trade confirmation gives you the dates for your own transaction.</p>
        <div className="overflow-x-auto">
            <table>
                <caption>Illustrative stock sales around New Year’s Day, based on SEC T+1 and the exchange holiday schedule, reviewed December 30, 2026</caption>
                <thead><tr><th scope="col">Trade executes</th><th scope="col">Expected settlement</th><th scope="col">Elapsed calendar days</th><th scope="col">General federal tax year</th></tr></thead>
                <tbody>{examples.map(example => <tr key={example.trade}><th scope="row">{example.trade}</th><td>{example.settlement}</td><td>{example.days}</td><td>{example.taxYear}</td></tr>)}</tbody>
            </table>
        </div>
        <figure className="my-6">
            <figcaption className="mb-3 font-semibold">Calendar days from stock sale to expected settlement</figcaption>
            <div aria-hidden="true" className="space-y-2 text-sm">{examples.map(example => <div key={example.trade}>
                {example.trade} · {example.days} {example.days === 1 ? 'day' : 'days'}
                <div className="h-3 rounded bg-blue-700" style={{ width: `${example.days * 25}%` }} />
            </div>)}</div>
            <p className="mt-2 text-sm">Source: USFinNexus calculations using the SEC settlement cycle and NYSE/Nasdaq holiday calendars, December 30, 2026. The table gives the same dates and day counts.</p>
        </figure>
        <p>Notice the four calendar days in the middle row. The settlement cycle is still one business day. The extra calendar time comes from the holiday and weekend. If you place a limit order on Thursday and it sits unfilled, Thursday does not become your trade date. Check the executed quantity too. An order can fill in pieces, and fills recorded on different days should be checked individually.</p>

        <h2>Can the sale belong to 2026 even if settlement is in 2027?</h2>
        <p>Yes, for the ordinary taxable stock sale described above. <a href={irs}>IRS Publication 550</a> uses a prior-year example with a December 31 stock sale and payment in January. It assigns the gain or loss to the December trade year. It also uses the trade date to determine when the holding period ends for securities traded on an established market. If a December order first executes January 4, the same reasoning places that ordinary sale in 2027.</p>
        <p>Keep the confirmation, which identifies the trade date, the security, the number of shares filled and the settlement date. Reconcile it with your cost basis and the broker’s tax form when it arrives. The IRS <a href={form}>Form 1099-B instructions</a> describe the sale date a broker generally reports for broker transactions and discuss special reporting situations. A bank deposit record shows cash movement. For the sale itself, begin with the broker’s confirmation and tax records. If the documents disagree, ask the broker or your tax preparer before filing.</p>
        <p>If you are selling at a loss, also review the <Link href="/blog/tax-loss-harvesting-wash-sale-2026">tax-loss harvesting and wash-sale guide</Link> before replacing the shares. Completing a trade in December answers the timing question, while the wash-sale rules can still affect whether the loss is deductible. The examples here assume a conventional sale in a taxable account. Retirement-account distributions, short sales and other specialized transactions can follow different rules.</p>

        <h2>Settlement, buying power and spendable cash have different dates</h2>
        <p>A broker may display the proceeds soon after a fill. Look at the label next to that number. “Available to trade” can reflect what the firm lets you use for an order. “Available to withdraw” is the number to look for if you need to move cash out. Account settings, a recent deposit, a hold or another obligation can change how much is withdrawable even when a sale has settled. Review the broker’s transfer estimate before committing to a payment date.</p>
        <p>For example, suppose you sell shares on December 31 to cover a bill due January 4. The table gives January 4 as the expected settlement day. If the money becomes withdrawable that day, you still need to request a transfer and wait for the bank to receive and post it. The maturity of a security, the return of a payroll deposit and a brokerage withdrawal are separate events. If missing the due date would cost money, confirm the bank deadline and identify another source of cash before relying on a same-day transfer.</p>
        <p>Reinvesting also raises a different question. Before spending proceeds on another security, review your brokerage’s rules for unsettled funds and your account type. If you are weighing what to do with money you plan to keep invested, the <Link href="/calculators/investment">investment growth calculator</Link> can compare longer-term balances under different contribution and return assumptions. Use the broker’s balances and confirmations to plan the immediate withdrawal.</p>

        <h2>What to check if timing matters this week</h2>
        <ol>
            <li><strong>Identify what you hold.</strong> Find the ticker or bond identifier and verify its venue or desk. Use the exchange calendar for listed shares and the fixed-income desk’s cutoff for individual bonds.</li>
            <li><strong>Open the trade confirmation.</strong> Read the executed date, filled shares and settlement date. Check whether an outstanding order is still open, partly filled or canceled, especially near a session cutoff.</li>
            <li><strong>Verify the cash path.</strong> Check the withdrawable total, the transfer channel and the arrival estimate. Ask whether a hold, review or cutoff can change the date for your account.</li>
            <li><strong>Keep the tax trail.</strong> Save the confirmation and cost-basis records together. Review the eventual Form 1099-B against the transaction before relying on a year-end estimate.</li>
        </ol>
        <p>Use whichever date matches the decision in front of you. To see whether the sale belongs on your 2026 return, check the trade confirmation. To pay a bill, check the bank’s posting date. For a trade you have yet to make, start with the venue’s hours and the broker’s cutoff for that security.</p>
    </ReviewedGuide>;
}
