import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import MileageEstimate2027 from './MileageEstimate2027';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/irs-standard-mileage-rate-2027';
const url = 'https://usfinnexus.com' + path;
const title = 'IRS Mileage Rate 2027: 76.5¢ for Business Driving';
const description = 'The 2027 IRS business mileage rate is 76.5¢ per mile. Estimate your deduction with parking and tolls, compare other rates and use the right tax year.';
const image = '/images/irs-standard-mileage-rate-2027.webp';
const alt = 'Open mileage logbook, pen and car key on the passenger seat of a parked car';
const release = 'https://www.irs.gov/newsroom/irs-sets-an-increase-in-the-business-standard-mileage-rate-to-76-point-5-cents-per-mile-for-2027';
const notice = 'https://www.irs.gov/pub/irs-drop/n-27-02.pdf';
const topic = 'https://www.irs.gov/taxtopics/tc510';
const records = 'https://www.irs.gov/publications/p463';
const medical = 'https://www.irs.gov/taxtopics/tc502';
const priorGuide = '/blog/irs-standard-mileage-rate-2026';
const published = '2026-12-29';

export const metadata: Metadata = completeEditorialMetadata({
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
        type: 'article', title, description, url,
        publishedTime: published, modifiedTime: published,
        images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['https://usfinnexus.com' + image] },
});

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const rates = [
    ['Business', '72.5¢', '76¢', '76.5¢', '+0.5¢'],
    ['Medical', '20.5¢', '23.5¢', '22.5¢', '−1¢'],
    ['Eligible moving', '20.5¢', '23.5¢', '22.5¢', '−1¢'],
    ['Charitable service', '14¢', '14¢', '14¢', 'No change'],
];
const examples = [1000, 6000, 12000].map(miles => ({
    miles,
    oldAmount: miles * 760 / 1000,
    newAmount: miles * 765 / 1000,
    difference: miles * 5 / 1000,
}));

const faqs: [string, string][] = [
    ['What is the IRS standard mileage rate for 2027?', 'The optional IRS rate for eligible 2027 business driving is 76.5 cents per mile beginning January 1. The rates are 22.5 cents for qualifying medical or moving miles and 14 cents for qualifying charitable miles.'],
    ['Which rate applies to December 2026 miles reimbursed in January 2027?', 'Use the late-2026 rates when calculating a standard mileage amount for a December 2026 trip. Notice 2027-2 specifies that the payment and expense dates must both be on or after January 1 for the covered charitable-volunteer and qualifying moving reimbursements. Check your employer’s policy for an ordinary business expense report.'],
    ['Can a W-2 employee claim 76.5 cents per mile on a tax return?', 'Most employees cannot deduct unreimbursed job mileage on their federal return. Certain occupations have limited exceptions. Ask your employer separately whether it reimburses documented work travel and which policy applies.'],
    ['Can I add gas or charging costs to standard mileage?', 'No. The business standard mileage method already accounts for operating costs. Eligible business parking and tolls can generally be deducted separately under either the standard mileage or actual expense method.'],
    ['Do EVs and hybrids qualify?', 'Yes. The IRS mileage rates cover eligible electric, hybrid, gasoline and diesel cars, vans, pickups and panel trucks. The trip purpose and your eligibility determine whether miles qualify.'],
    ['Does the 2027 rate apply to a 2026 return filed in 2027?', 'No. Qualifying 2026 trips use the rates for the dates they occurred. The fact that you submit your return in 2027 does not change the mileage rate for a 2026 trip.'],
];

export default function IrsStandardMileageRate2027Page() {
    return <ReviewedGuide title={title} description={description} path={path} published="2026-12-29" modified="2026-12-29"
        image={image} alt={alt} faqs={faqs}
        answer={<>Beginning January 1, 2027, the optional IRS standard mileage rate is <strong>76.5 cents per eligible business mile</strong>, up from 76 cents in the second half of 2026. Qualifying medical and moving mileage is 22.5 cents per mile, and qualifying charitable mileage remains 14 cents. Use the date and purpose of each trip to choose the rate.</>}>
        <h2>IRS mileage rates for 2027 at a glance</h2>
        <p>The IRS announced the 2027 rates on December 28, 2026, in its <a href={release}>newsroom release</a>. <a href={notice}>Notice 2027-2</a> sets the effective date and explains how the rates apply to deductible expenses and mileage allowances. For someone using the standard method, the basic calculation is eligible miles multiplied by the applicable dollar rate. Keep separate totals for each trip purpose.</p>
        <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
            <table className="my-0 w-full text-sm">
                <caption className="px-3 py-3 text-left">IRS standard mileage rates, in cents per mile, by trip period</caption>
                <thead><tr>{['Use', 'Jan–Jun 2026', 'Jul–Dec 2026', 'From Jan 1, 2027', 'Change from late 2026'].map(column => <th key={column} scope="col" className="px-3 py-2">{column}</th>)}</tr></thead>
                <tbody>{rates.map(([use, ...values]) => <tr key={use}><th scope="row" className="px-3 py-2">{use}</th>{values.map((value, index) => <td key={index} className="px-3 py-2">{value}</td>)}</tr>)}</tbody>
            </table>
        </div>
        <p>The business rate rose by half a cent from the late-2026 rate. That is <strong>$5 more per 1,000 eligible business miles</strong>. A half-cent change rarely matters as much as capturing all qualifying trips and excluding personal miles. For a 2026 return or an expense report that crosses the year boundary, use the <Link href={priorGuide}>2026 split-rate guide and calculator</Link> for the older trip dates.</p>

        <h2>How much is the 2027 business mileage deduction?</h2>
        <p>Assume the standard method is available, every mile in the example qualifies for business use, and no separate parking or tolls are included. At 76.5 cents per mile, 6,000 miles produces a $4,590 expense. Driving the same number of eligible miles at the late-2026 rate would produce $4,560. The difference is $30 in deductible expense. The change in tax depends on your return.</p>
        <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
            <table className="my-0 w-full text-sm">
                <caption className="px-3 py-3 text-left">Illustrative business deductions at 76¢ and 76.5¢ per mile</caption>
                <thead><tr>{['Business miles', 'Late-2026 rate', '2027 rate', '2027 increase'].map(column => <th key={column} scope="col" className="px-3 py-2">{column}</th>)}</tr></thead>
                <tbody>{examples.map(row => <tr key={row.miles}><th scope="row" className="px-3 py-2">{row.miles.toLocaleString('en-US')}</th><td className="px-3 py-2">{currency.format(row.oldAmount)}</td><td className="px-3 py-2">{currency.format(row.newAmount)}</td><td className="px-3 py-2">{currency.format(row.difference)}</td></tr>)}</tbody>
            </table>
        </div>
        <MileageEstimate2027 />
        <p>With $120 in eligible business parking and $85 in eligible tolls, the 6,000-mile example totals $4,795 ($4,590 + $120 + $85). <a href={topic}>IRS Topic 510</a> explains which parking and tolls are separately deductible. The example does not include other separately reported business expenses.</p>
        <figure className="my-6 rounded-xl border border-slate-200 p-4" aria-labelledby="mileage-chart-caption">
            <figcaption id="mileage-chart-caption" className="font-semibold">How much the new rate adds to the deduction</figcaption>
            <ul className="!my-3 !list-none !space-y-3 !p-0">
                {examples.map(row => <li key={row.miles} className="!p-0">
                    <div className="flex justify-between gap-3 text-sm"><span>{row.miles.toLocaleString('en-US')} business miles</span><span>{currency.format(row.difference)} more</span></div>
                    <div aria-hidden="true" className="mt-1 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                        <div className="h-full rounded-full bg-sky-700 dark:bg-sky-400" style={{ width: row.difference / examples[2].difference * 100 + '%' }} />
                    </div>
                </li>)}
            </ul>
            <p className="!my-0 text-sm">Scale is $0 to $60 in additional deductible expenses. Calculations apply the half-cent increase announced by the IRS on December 28, 2026 to the same miles.</p>
        </figure>
        <p>If you are updating a quarterly tax plan, enter an estimate of business income after eligible expenses into the <Link href="/calculators/income-tax">income tax calculator</Link> to compare federal income tax scenarios. Check separately for self-employment taxes, state taxes and any adjustments your return requires. A mileage expense also does not tell you how much to charge a client or how much cash to set aside for a replacement vehicle.</p>

        <h2>Which trips count, and which rate should you record?</h2>
        <h3>Business trips and ordinary commuting</h3>
        <p>A self-employed designer who leaves one client’s office to meet another client can usually log the business leg between the two locations. A regular drive from home to an established workplace generally counts as personal commuting. A home office that qualifies as a principal place of business, or travel to certain temporary work sites, can change the analysis. Use the transportation examples in <a href={records}>IRS Publication 463</a> before treating every trip from home as eligible.</p>
        <p>For gig work, label the actual purpose of each segment. A delivery, a drive between work locations and a detour for groceries can all appear on the same app history. Subtract personal miles and support any business portion with records such as shift logs or delivery receipts. If you also have a W-2 job, keep the travel from that job separate from your independent business activity. The IRS restricts deductions for unreimbursed employee travel, with limited exceptions described in the rate notice.</p>
        <h3>Medical, charitable and qualifying moving mileage</h3>
        <p>For 2027, 240 qualifying medical miles equal $54 using the standard rate. Whether that amount helps on a federal return depends on the rules for itemizing medical expenses, including the <a href={medical}>7.5% of adjusted gross income threshold</a> for qualifying unreimbursed expenses. Keep documentation showing the trip was for eligible medical care. A separate 240 miles driven in service of a qualifying charity produces $33.60 at the charitable mileage rate. See <a href="https://www.irs.gov/publications/p526">IRS Publication 526</a> for rules on deducting unreimbursed volunteer expenses.</p>
        <p>The moving rate applies only if the move qualifies. The IRS lists certain active-duty Armed Forces members moving under orders for a permanent change of station and certain intelligence community employees or new appointees whose change of assignment requires relocation. A household moving for an ordinary private-sector job should not assume the 22.5-cent rate is available. The rate is the same for qualifying medical and moving miles, but the eligibility tests differ.</p>

        <h2>Standard mileage or actual expenses?</h2>
        <p>Check whether you can use the standard rate before comparing the dollar amounts. For an owned vehicle, selecting standard mileage in the first year the car is available for business use generally preserves the option to use it later. If you use standard mileage for a leased vehicle, the IRS generally requires you to keep using it for the entire lease, including renewals. Some depreciation elections and using five or more cars at the same time can also make the method unavailable. See <a href={topic}>IRS Topic 510</a> for the conditions.</p>
        <p>When both methods are available, compare the mileage amount with the business share of eligible actual costs. For example, if you drive 4,000 business miles out of 10,000 total miles, business use is 40%. Standard mileage yields $3,060 before eligible business parking and tolls. If eligible actual costs total $7,000, the 40% business share is $2,800. If they total $8,500 instead, the business share is $3,400. These examples assume otherwise eligible costs and the same business-use share. Actual expenses may involve depreciation, lease costs and additional limits.</p>
        <p>With standard mileage, you generally cannot also claim the gas, charging, insurance or repairs covered by the rate. Keep track of qualifying business parking and tolls separately, since those can generally be deductible under either method. If you expect to sell the car or change methods later, keep the mileage records and ask about basis adjustments. Notice 2027-2 specifies a 36-cent depreciation component for each business mile using the 2027 rate.</p>

        <h2>How to close your 2026 log and start 2027</h2>
        <ol>
            <li><strong>Sort by trip date.</strong> If a client visit was on December 31, keep it with late-2026 travel even if the expense report is submitted in January. Record a January 1 client trip in the 2027 log.</li>
            <li><strong>Record what makes the trip eligible.</strong> Write down the date, destination, purpose and distance as close to the trip as practical. For delivery or service work, retain related dispatch, calendar or invoice records.</li>
            <li><strong>Reconcile the vehicle totals.</strong> Keep the opening and closing odometer readings or other reliable total-mileage records. Separate eligible business, commuting and other personal miles. Keep medical and charitable miles labeled with their own purposes.</li>
            <li><strong>Confirm your employer’s policy.</strong> The IRS rate is an optional federal rate. Your employer’s policy and any applicable reimbursement rules determine what it pays. Ask which form to submit and how it treats expenses across year-end.</li>
        </ol>
        <p>For a simple year-end check, put 100 eligible business miles driven in December on a $76 line and 100 eligible business miles driven in January on a $76.50 line. Preserve those amounts separately. If you need to reconstruct the 2026 side, start with the vehicle’s actual records and apply the proper half-year rate to each dated trip. A trip described only as “work” with an annual mileage estimate is harder to substantiate than a dated record that shows who you visited and why.</p>
    </ReviewedGuide>;
}
