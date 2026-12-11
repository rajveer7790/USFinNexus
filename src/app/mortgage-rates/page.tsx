import { DEFAULT_SOCIAL_IMAGE } from '@/lib/social-image';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';

import { PMMS } from '@/lib/market-data';
import { calcMonthlyPI } from '@/lib/formulas';
const SOURCE_DATE = PMMS.label;

export const metadata: Metadata = {
    title: 'Current U.S. Mortgage Rates | Freddie Mac Weekly Averages',
    description: 'See Freddie Mac’s weekly 30- and 15-year U.S. mortgage averages, the survey date and sample payments by loan amount. Compare the figures with your own quote.',
    alternates: { canonical: '/mortgage-rates' },
    openGraph: {
        type: 'article',
        url: 'https://usfinnexus.com/mortgage-rates',
        title: 'Current U.S. Mortgage Rates | Freddie Mac Weekly Averages',
        description: 'Freddie Mac PMMS weekly averages, methodology and calculator links.',
    images: [DEFAULT_SOCIAL_IMAGE],},
};

export default function MortgageRatesPage() {
    return (
        <div className="fn-report-page max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
            <Breadcrumbs items={[{ name: 'Mortgage Rates', item: '/mortgage-rates' }]} />
            <article className="prose prose-slate max-w-none">
                <header className="fn-inner-intro not-prose mt-5">
                    <span className="fn-card-topic">Freddie Mac snapshot · {SOURCE_DATE}</span>
                    <h1 className="text-4xl font-black text-navy-900 mt-2">Current U.S. Mortgage Rates</h1>
                    <p className="text-lg text-gray-600 mt-3">National weekly averages are context, not a personalized lender quote.</p>
                </header>

                <div className="not-prose grid sm:grid-cols-2 gap-4 my-8">
                    <section className="fn-news-utility p-5">
                        <p className="text-sm text-gray-600">30-year fixed average</p>
                        <p className="text-4xl font-black text-navy-900">{PMMS.thirtyYear.toFixed(2)}%</p>
                        <p className="text-sm text-gray-600">Freddie Mac PMMS, {SOURCE_DATE}</p>
                    </section>
                    <section className="fn-news-utility p-5">
                        <p className="text-sm text-gray-600">15-year fixed average</p>
                        <p className="text-4xl font-black text-navy-900">{PMMS.fifteenYear.toFixed(2)}%</p>
                        <p className="text-sm text-gray-600">Freddie Mac PMMS, {SOURCE_DATE}</p>
                    </section>
                </div>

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

                <h2>What the December 10 change means for a $400,000 loan</h2>
                <p>The <a href="https://www.freddiemac.com/pmms/pmms_archives">Freddie Mac archive</a> shows that the 30-year average rose from 7.21% on December 3 to 7.23% on December 10. On the same $400,000 30-year loan, that changes monthly principal and interest from ${Math.round(calcMonthlyPI(400000, 7.21, 30)).toLocaleString('en-US')} to ${Math.round(calcMonthlyPI(400000, 7.23, 30)).toLocaleString('en-US')}, rounded. This is a comparison of two survey rates, not a change to an existing fixed-rate loan.</p>
                <h2>How a rate change affects a payment</h2>
                <p>
                    A higher rate increases principal-and-interest expense for the same balance and term. Taxes, homeowners insurance, mortgage insurance and HOA fees must be added separately. Use the <Link href="/calculators/mortgage">mortgage calculator</Link> to test a quoted rate and the <Link href="/calculators/affordability">affordability calculator</Link> to keep debt and cash assumptions visible.
                </p>

                <h2>Monthly principal and interest by loan amount</h2><p>Illustrative fixed 30-year loans, rounded to the nearest dollar. Taxes, insurance, mortgage insurance, HOA and closing costs are excluded. These are not lender quotes.</p><div className="overflow-x-auto"><table><thead><tr><th scope="col">Rate</th>{[300000,400000,500000].map(p => <th scope="col" key={p}>{p.toLocaleString("en-US")} dollar loan</th>)}</tr></thead><tbody>{[5.75,6,6.25,6.5,6.75,7,7.25,7.5].map(rate => <tr key={rate}><th scope="row">{rate.toFixed(2)}%</th>{[300000,400000,500000].map(p => <td key={p}>{Math.round(calcMonthlyPI(p,rate,30)).toLocaleString("en-US")} dollars</td>)}</tr>)}</tbody></table></div><h2>When a refinance deserves a closer look</h2>
                <p>
                    A lower proposed rate is only one input. Compare closing costs, points, payment savings, remaining loan term and how long you expect to keep the loan. The <Link href="/calculators/refinance">refinance calculator</Link> estimates a simple break-even month from your own quote and cost assumptions.
                </p>

                <h2>Source and update policy</h2>
                <p>
                    Source: <a href="https://www.freddiemac.com/pmms" rel="nofollow external">Freddie Mac Primary Mortgage Market Survey</a>. PMMS is generally published weekly. This page shows the source date prominently and should be refreshed after each new release; it does not predict future rates or represent an offer to lend.
                </p>
            </article>
        </div>
    );
}
