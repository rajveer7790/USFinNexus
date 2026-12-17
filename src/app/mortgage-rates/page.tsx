import { DEFAULT_SOCIAL_IMAGE } from '@/lib/social-image';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';

import { PMMS } from '@/lib/market-data';
import { calcMonthlyPI } from '@/lib/formulas';
import CalculatorFAQ from '@/components/CalculatorFAQ';
import RateImpactExplorer from './RateImpactExplorer';
import RateHistory from './RateHistory';
import styles from './rates.module.css';
import ArticleSchema from '@/components/ArticleSchema';
const SOURCE_DATE = PMMS.label;

const RATE_FAQS = [
    {
        question: 'What is the current 30-year mortgage rate?',
        answer: `Freddie Mac's weekly survey put the average 30-year fixed rate at ${PMMS.thirtyYear.toFixed(2)}% for the week of ${PMMS.label}, compared with ${PMMS.priorWeek.thirtyYear.toFixed(2)}% the week before and ${PMMS.yearAgo.thirtyYear.toFixed(2)}% a year earlier. It is a national average for conventional purchase loans, not a quote.`,
    },
    {
        question: 'What is the current 15-year mortgage rate?',
        answer: `The 15-year fixed average was ${PMMS.fifteenYear.toFixed(2)}% for the week of ${PMMS.label}, compared with ${PMMS.priorWeek.fifteenYear.toFixed(2)}% the week before and ${PMMS.yearAgo.fifteenYear.toFixed(2)}% a year earlier, according to Freddie Mac.`,
    },
    {
        question: 'Why is my quoted mortgage rate different from the average?',
        answer: 'Lenders price each loan by credit score, down payment, loan size, property type, occupancy, points and lock period. FHA, VA, jumbo and refinance loans are priced differently from the conventional purchase loans in the Freddie Mac survey.',
    },
    {
        question: 'How often do mortgage rates change?',
        answer: 'Lenders can reprice daily or even within a day as bond markets move. Freddie Mac publishes its survey weekly, usually on Thursday, so the average here changes once a week.',
    },
    {
        question: 'Should I choose a 15-year or 30-year mortgage?',
        answer: 'A 15-year loan usually has a lower rate and far less total interest, but a much higher monthly payment. A 30-year loan keeps the payment lower and leaves room in the budget. Compare both payments for your loan amount before deciding.',
    },
    {
        question: 'Is 5.25% a good mortgage rate?',
        answer: 'A rate on its own does not tell you whether the offer is good. Compare same-day Loan Estimates for the same loan and lock period, including points, APR and closing costs. A low advertised rate can require a large upfront payment.',
    },
    {
        question: 'How much is a $100,000 mortgage at 6% for 30 years?',
        answer: 'About $599.55 per month in principal and interest on a fully amortizing fixed loan. Property taxes, insurance, mortgage insurance, HOA dues and closing costs are not included.',
    },
    {
        question: 'Should I lock my rate or wait for the Fed?',
        answer: 'Compare the lock period, extension fees and your planned closing date. A Fed move does not automatically move your mortgage rate in the same direction. Ask whether the offer has a float-down option and what it costs.',
    },
    {
        question: 'Does this national average apply to FHA, VA or jumbo loans?',
        answer: 'No. This benchmark is for conventional, conforming purchase loans. Request quotes for your actual program, loan size and property; it may price differently from the national benchmark.',
    },
];

export const metadata: Metadata = {
    title: 'Current Mortgage Rates: 30-Year & 15-Year Fixed',
    description: 'See current U.S. 30- and 15-year mortgage rates, Freddie Mac’s weekly trend, an interactive payment estimate and how to compare lender offers.',
    alternates: { canonical: '/mortgage-rates' },
    openGraph: {
        type: 'article',
        url: 'https://usfinnexus.com/mortgage-rates',
        title: 'Current Mortgage Rates: 30-Year & 15-Year Fixed',
        description: 'Freddie Mac PMMS weekly averages, methodology and calculator links.',
    images: [DEFAULT_SOCIAL_IMAGE],},
};

export default function MortgageRatesPage() {
    return (
        <div className={styles.shell}>
            <ArticleSchema title="Current Mortgage Rates: 30-Year & 15-Year Fixed" description="Freddie Mac weekly 30-year and 15-year fixed mortgage rate averages with prior-week and year-ago comparisons." url="https://usfinnexus.com/mortgage-rates" datePublished="2026-08-09" dateModified={PMMS.date > "2026-12-15" ? PMMS.date : "2026-12-15"} authorName="USFinNexus Editorial Team" />
            <Breadcrumbs items={[{ name: 'Mortgage Rates', item: '/mortgage-rates' }]} />
            <article className={styles.dash}>
                <header className={styles.hero}>
                    <div>
                        <p className={styles.eyebrow}>U.S. mortgage dashboard</p>
                        <h1>Current U.S. mortgage rates</h1>
                        <p>See the national benchmark, then compare it with the rate a lender quoted you.</p>
                        <div className={styles.actions}><a className={styles.primary} href="#payment">Estimate my payment</a><a href="#trend">See rate history ↓</a></div>
                    </div>
                    <div className={styles.ratePanel} aria-label="Latest weekly rates">
                        <p><a href="https://www.freddiemac.com/pmms">Freddie Mac PMMS</a> · <time dateTime={PMMS.date}>{SOURCE_DATE}</time></p>
                        <div className={styles.cards}>
                            {[[30,PMMS.thirtyYear,PMMS.priorWeek.thirtyYear],[15,PMMS.fifteenYear,PMMS.priorWeek.fifteenYear]].map(([term,rate,prior])=>{
                                const delta=Math.round((rate-prior)*100);
                                return <div key={term} className={styles.rateCard}><span>{term}-year fixed</span><strong>{rate.toFixed(2)}%</strong><small>{delta===0?'Unchanged':(delta>0?'Up ':'Down ')+Math.abs(delta)+' '+(Math.abs(delta)===1?'bp':'bps')} vs. prior week</small></div>;
                            })}
                        </div>
                        <small>National purchase averages, not personal quotes. 1 bp = 0.01 percentage point.</small>
                    </div>
                </header>
                <nav className={styles.jump} aria-label="On this page"><a href="#trend">Rate trend</a><a href="#payment">Payment tool</a><a href="#quotes">Compare offers</a><a href="#outlook">2027 outlook</a><a href="#questions">Common questions</a></nav>
                <div className={styles.overview}>
                    <section id="trend" className={styles.panel} aria-labelledby="trend-heading">
                        <p className={styles.kicker}>01 · Rate trend</p><h2 id="trend-heading">How mortgage rates have moved</h2>
                        <RateHistory list={PMMS.observations} />
                        <details className={styles.disclosure}><summary>Compare last week and last year</summary><table><thead><tr><th scope="col">Term</th><th scope="col">This release</th><th scope="col">Prior week</th><th scope="col">Year ago</th></tr></thead><tbody>
                           <tr><th scope="row">30 years</th><td>{PMMS.thirtyYear.toFixed(2)}%</td><td>{PMMS.priorWeek.thirtyYear.toFixed(2)}%</td><td>{PMMS.yearAgo.thirtyYear.toFixed(2)}%</td></tr>
                           <tr><th scope="row">15 years</th><td>{PMMS.fifteenYear.toFixed(2)}%</td><td>{PMMS.priorWeek.fifteenYear.toFixed(2)}%</td><td>{PMMS.yearAgo.fifteenYear.toFixed(2)}%</td></tr>
                        </tbody></table></details>
                    </section>
                    <div id="payment" className={styles.payment}><RateImpactExplorer benchmarkRate={PMMS.thirtyYear} benchmark15={PMMS.fifteenYear} benchmarkDate={SOURCE_DATE}/><Link className={styles.more} href="/calculators/mortgage-calculator">Include taxes, insurance and HOA in the full calculator →</Link></div>
                </div>
                <section id="quotes" className={styles.panel}>
                    <p className={styles.kicker}>02 · Loan Estimates</p>
                    <h2>Compare lender offers without guessing</h2>
                    <p>Get written Loan Estimates on the same day. Match the loan amount, program, term and lock period before you compare numbers.</p>
                    <div className={styles.steps}>
                        <div><b>01 · Rate &amp; lock</b><p>Find the interest rate and lock status on page 1. Use that interest rate in the payment tool, not APR.</p></div>
                        <div><b>02 · Upfront costs</b><p>Use page 2 to compare points and origination charges. Check cash to close separately from the cost of borrowing.</p></div>
                        <div><b>03 · Five-year cost</b><p>On page 3, compare APR and the “In 5 Years” figures for matched terms. Subtract principal paid from the first five-year figure to compare borrowing cost.</p></div>
                    </div>
                    <div className={styles.actions}><Link className={styles.light} href="/blog/loan-estimate-comparison-checklist-2026">Open the free comparison worksheet</Link><a href="https://www.consumerfinance.gov/owning-a-home/compare/review-loan-estimates/">CFPB guide ↗</a></div>
                </section>
                <section id="questions" className={styles.panel}>
                    <p className={styles.kicker}>03 · Quick answers</p>
                    <CalculatorFAQ faqs={RATE_FAQS} title="Common mortgage rate questions" />
                    <section aria-labelledby="compare-arm">
                        <h2 id="compare-arm">How do I compare a fixed mortgage with an ARM?</h2>
                        <p>The rates and payment comparison above are for fixed loans. An adjustable-rate mortgage (ARM) can start lower, but the rate and payment can change after the initial period. Compare same-day Loan Estimates for the same loan amount. Check upfront costs, the first adjustment date and caps, and the highest disclosed payment before you count on selling or refinancing.</p>
                        <p>See the <Link href="/blog/adjustable-rate-mortgage-trends-2026">ARM guide and worked example</Link>, test a reset in the <Link href="/calculators/arm">ARM calculator</Link>, or check <a href="https://www.freddiemac.com/research/indices/adjustable-rate-mortgage">Freddie Mac&apos;s separate ARM series</a>.</p>
                    </section>
                </section>
                <div className={styles.reading}>
                <h2>Why another site can show a different mortgage rate today</h2>
                <div className="overflow-x-auto"><table><thead><tr><th scope="col">Number you see</th><th scope="col">What it means</th><th scope="col">How to use it</th></tr></thead><tbody>
                    <tr><th scope="row">Freddie Mac PMMS</th><td>Weekly national interest-rate average from conventional, conforming purchase applications.</td><td>Track the market over time.</td></tr>
                    <tr><th scope="row">Daily rate survey</th><td>A separate source can track a different set of loans, borrowers or lenders and report rate, APR or both.</td><td>Check the date and the column label before comparing it with a weekly benchmark.</td></tr>
                    <tr><th scope="row">Lender quote or advertised sample</th><td>Pricing tied to a scenario: credit, down payment, ZIP code, property, points and lock period.</td><td>Get written Loan Estimates for the same scenario. FHA, VA, jumbo and refinance quotes are separate markets.</td></tr>
                </tbody></table></div>
                <p>Browse the historical <a href="https://fred.stlouisfed.org/series/MORTGAGE30US">30-year chart</a> and <a href="https://fred.stlouisfed.org/series/MORTGAGE15US">15-year chart</a> at FRED. Both series use Freddie Mac data; they are not independent quotes.</p>

                <h2>15-year vs. 30-year payment on a $400,000 loan</h2>
                <p>At this week&apos;s averages, a $400,000 30-year loan at {PMMS.thirtyYear.toFixed(2)}% costs about ${Math.round(calcMonthlyPI(400000, PMMS.thirtyYear, 30)).toLocaleString('en-US')} a month in principal and interest, with about ${Math.round(calcMonthlyPI(400000, PMMS.thirtyYear, 30) * 360 - 400000).toLocaleString('en-US')} of interest over the full term. The same loan over 15 years at {PMMS.fifteenYear.toFixed(2)}% costs about ${Math.round(calcMonthlyPI(400000, PMMS.fifteenYear, 15)).toLocaleString('en-US')} a month, with about ${Math.round(calcMonthlyPI(400000, PMMS.fifteenYear, 15) * 180 - 400000).toLocaleString('en-US')} of interest. Taxes, insurance and mortgage insurance are extra. Try your own numbers in the <Link href="/calculators/mortgage-calculator">mortgage calculator</Link> or see the full schedule in the <Link href="/calculators/amortization">amortization calculator</Link>.</p>

                <h2>How to compare mortgage offers</h2>
                <ul>
                    <li>Raise your credit score before you apply; pricing usually improves at higher score bands.</li>
                    <li>Put more down. A lower loan-to-value ratio can change pricing; mortgage insurance rules depend on the loan program.</li>
                    <li>Get Loan Estimates from at least three lenders on the same day, for the same loan amount and lock period. Our <Link href="/blog/loan-estimate-comparison-checklist-2026">Loan Estimate comparison worksheet</Link> helps line them up.</li>
                    <li>Compare the cost of points with the payment savings before you buy the rate down.</li>
                    <li>Check your debt-to-income ratio with the <Link href="/calculators/dti">DTI calculator</Link> and your price range with the <Link href="/calculators/affordability">affordability calculator</Link>.</li>
                </ul>

                <h3>Worked example: Is a lower rate worth one point?</h3>
                <p>On a $400,000 fixed 30-year loan, 7.25% with no points costs about $2,729 a month in principal and interest. A hypothetical 7.00% quote with one point costs about $2,661 a month and $4,000 upfront. Assuming other fees are equal, the roughly $68 monthly savings recover the point after about 59 payments on a cash-flow basis. This is not a guarantee that one point buys a 0.25-point rate reduction. If you may sell or refinance earlier, compare the remaining balance and full cost over your own time horizon.</p>
                <p>Try the <Link href="/calculators/points-buydown">discount-points calculator</Link>, compare <Link href="/blog/30-year-vs-15-year-mortgage-2026">15- and 30-year loan trade-offs</Link>, or check <Link href="/blog/mortgage-rate-lock-expires-before-closing">what to do if your rate lock expires</Link>.</p>

                <h2>What these mortgage-rate averages mean</h2>
                <p>
                    Freddie Mac&apos;s Primary Mortgage Market Survey uses mortgage-rate information from thousands of conventional, conforming purchase applications submitted through Loan Product Advisor. The published figure is a national weekly average. It is not a 30-year FHA, VA, jumbo or refinance rate. Your quote can differ based on credit, loan-to-value ratio, property, occupancy, loan size, points, lender and lock period.
                </p>
                <p>
                    Freddie Mac&apos;s {SOURCE_DATE} weekly average was {PMMS.thirtyYear.toFixed(2)}% for a 30-year fixed loan and {PMMS.fifteenYear.toFixed(2)}% for a 15-year fixed loan. A one-week move is not a forecast. Compare Loan Estimates with the same loan amount, term and lock status. An offer with a lower note rate can still cost more upfront if it requires points.
                </p>
                <p>
                    See the <a href="https://www.freddiemac.com/pmms" target="_blank" rel="noopener noreferrer">Freddie Mac Primary Mortgage Market Survey</a> for the latest weekly release; this page reflects the source-dated weekly data available when reviewed.
                </p>

                <h2>Why is a lender’s APR different from this rate?</h2>
                <p>Freddie Mac reports a weekly national interest-rate benchmark. A lender&apos;s annual percentage rate (APR) is a different measure that includes the interest rate and certain borrowing charges. Use the note rate to calculate principal and interest. For competing offers, compare the interest rate on page 1, points and fees on page 2, and APR on page 3 of each Loan Estimate. Check that the loan type, term and lock status match. See the <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-mortgage-interest-rate-and-an-apr-en-135/">CFPB explanation of interest rate versus APR</a>.</p>
                <h2>How a rate change affects a payment</h2>
                <p>
                    A higher rate increases principal-and-interest expense for the same balance and term. Taxes, homeowners insurance, mortgage insurance and HOA fees must be added separately. Use the <Link href="/calculators/mortgage-calculator">mortgage calculator</Link> to test a quoted rate and the <Link href="/calculators/affordability">affordability calculator</Link> to keep debt and cash assumptions visible.
                </p>

                <h2>Monthly principal and interest by loan amount</h2><p>Illustrative fixed 30-year loans, rounded to the nearest dollar. Taxes, insurance, mortgage insurance, HOA and closing costs are excluded. These are not lender quotes.</p><div className="overflow-x-auto"><table><thead><tr><th scope="col">Rate</th>{[300000,400000,500000].map(p => <th scope="col" key={p}>{p.toLocaleString("en-US")} dollar loan</th>)}</tr></thead><tbody>{[5.75,6,6.25,6.5,6.75,7,7.25,7.5].map(rate => <tr key={rate}><th scope="row">{rate.toFixed(2)}%</th>{[300000,400000,500000].map(p => <td key={p}>{Math.round(calcMonthlyPI(p,rate,30)).toLocaleString("en-US")} dollars</td>)}</tr>)}</tbody></table></div><h2>When a refinance deserves a closer look</h2>
                <p>
                    A lower proposed rate is only one input. Compare closing costs, points, payment savings, remaining loan term and how long you expect to keep the loan. The <Link href="/calculators/refinance">refinance calculator</Link> estimates a simple break-even month from your own quote and cost assumptions.
                </p>

                <h2 id="outlook">What is the mortgage rate outlook for 2027?</h2>
                <p>In its <a href="https://www.fanniemae.com/media/58686/display">December 9, 2026 forecast</a>, Fannie Mae projected the U.S. 30-year fixed mortgage rate to average <strong>7.2% in 2027</strong>, with 7.2% in the first and second quarters and 7.1% in the third and fourth quarters (rounded). This is one forecast, not a live quote or a promise. The <a href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm">Fed’s December 9 decision</a> raised its own policy range by 0.25 percentage points; it did not set mortgage rates.</p>
                <p>If you’re planning a 2027 purchase, compare payments at your current quote and again at a rate 0.5 percentage points higher. Use a budget you could afford without depending on a future refinance. For an existing loan, use the <Link href="/blog/should-i-refinance-2026">refinance decision guide</Link> to compare costs against how long you expect to keep it.</p>

                <h2>Source and update policy</h2>
                <p>
                    Source: <a href="https://www.freddiemac.com/pmms" >Freddie Mac Primary Mortgage Market Survey</a>. PMMS is generally published weekly. This page shows the source date prominently and should be refreshed after each new release; it does not predict future rates or represent an offer to lend.
                </p>
                </div>
            </article>
        </div>
    );
}
