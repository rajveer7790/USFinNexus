import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/major-richard-star-act-retired-pay-2027';
const url = `https://usfinnexus.com${path}`;
const title = 'Major Richard Star Act: Who Qualifies for 2027 Retired Pay?';
const description = 'See who qualifies for full military retired pay and VA disability under the Major Richard Star Act, why January 2027 matters, and what to check on your statement.';
const image = '/images/major-richard-star-act-retired-pay-2027.webp';
const alt = 'Hands comparing two paper statements at a kitchen table beside a calendar';
const date = '2026-12-29';
const law = 'https://www.govinfo.gov/content/pkg/BILLS-119hr9237enr/html/BILLS-119hr9237enr.htm';
const signing = 'https://www.whitehouse.gov/briefings-statements/2026/12/congressional-bills-h-r-8481-and-h-r-9237-signed-into-law/';
const va = 'https://news.va.gov/press-room/va-sec-collins-statement-on-president-trump-signing-the-major-richard-star-take-care-of-americas-veterans-act-into-law/';
const combatDefinition = 'https://uscode.house.gov/us/usc/119-124/t10/s1413a/';
const dfas = 'https://www.dfas.mil/retiredmilitary/disability/comparison/';
const taxes = 'https://www.dfas.mil/retiredmilitary/manage/taxes/isittaxable/';
const schedule = 'https://www.dfas.mil/retiredmilitary/manage/payschedule/';
const waiver = 'https://www.dfas.mil/vawaiver';
const statement = 'https://www.dfas.mil/RetiredMilitary/manage/ras/';
const help = 'https://www.dfas.mil/RetiredMilitary/about/aboutus/customer-service/';

export const metadata: Metadata = completeEditorialMetadata({
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
        type: 'article', title, description, url,
        publishedTime: date, modifiedTime: date,
        images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }],
    },
});

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const examples = [
    { label: 'A', retired: 2400, disability: 900 },
    { label: 'B', retired: 1800, disability: 1800 },
    { label: 'C', retired: 1200, disability: 2100 },
].map(({ label, retired, disability }) => {
    const offset = Math.min(retired, disability);
    const oldTotal = retired - offset + disability;
    const newTotal = retired + disability;
    return { label, retired, disability, offset, oldTotal, newTotal, change: newTotal - oldTotal };
});
const chartMax = 2000;

const faqs: [string, string][] = [
    ['Who qualifies under the Major Richard Star Act?', 'Section 101 covers Chapter 61 medical retirees with a combat-related disability that meets the definition and determination procedures referenced in the law. The new provision waives the years-of-service and general 50% VA disability rating thresholds for this group.'],
    ['Is February 1, 2027, a guaranteed deposit date?', 'No. January 2027 is the first month covered by Section 101. February 1 is the ordinary retired-pay date for that month under the regular schedule rule. Check your military pay office for the timing of the actual adjustment.'],
    ['Can I keep CRSC and get the restored retired pay for the same month?', 'The two military pay options cannot be combined for the same month. Compare the amounts and tax treatment, then follow the election instructions from your military pay office. Your separate VA disability payment belongs on both sides of the comparison.'],
    ['Do I need to apply for the new concurrent receipt?', 'As of December 29, 2026, we found no public agency instructions confirming one process for all affected retirees. Ask your military pay office and service branch what they need for your case, especially if the combat-related determination is missing or you already receive CRSC.'],
    ['Does the law cover earlier benefit months?', 'Section 101 applies to payment months that begin on or after enactment. January 2027 is the first such month. If implementation runs late, ask the pay office how it will handle any eligible January or later adjustment.'],
];

export default function MajorRichardStarActPage() {
    return <ReviewedGuide title={title} description={description} path={path} published="2026-12-29" modified="2026-12-29" image={image} alt={alt} faqs={faqs}
        answer={<>The Major Richard Star Act lets eligible Chapter 61 medical retirees with a qualifying combat-related disability receive full eligible military retired pay and VA disability compensation together. <strong>January 2027 is the first month covered.</strong> Check your service determination and military pay statement before counting on a larger deposit. The law sets the covered month, while your pay office handles the adjustment.</>}>
        <h2>What changed on December 28?</h2>
        <p>The president signed H.R. 9237, the Major Richard Star Take Care of America’s Veterans Act, on December 28, 2026. <a href={signing}>The White House confirmed the signing</a>. Section 101 of the <a href={law}>enrolled bill</a> changes the way certain medical retirees’ military retired pay interacts with VA disability compensation. The <a href={va}>VA’s announcement</a> confirms that eligible veterans can receive both payments in full.</p>
        <p>The two payments come from different systems. The VA pays disability compensation. The military pay system pays retired pay. Under the ordinary offset described in <a href={waiver}>DFAS’s VA waiver guidance</a>, a retiree’s gross military retired pay can be reduced dollar for dollar by the amount of VA disability compensation, up to the amount of military retired pay. Some people already receive full or partial relief through another provision. Section 101 allows qualifying medical retirees to receive the military retired pay for which they are eligible under Chapter 61 without that reduction.</p>
        <p>A bank statement only shows the dollars that arrived. Start with the benefit and retired-pay statements if you want to understand how much changed. A larger military deposit may reflect a smaller VA waiver, while a larger VA deposit can have a separate explanation. For background on the VA side of the calculation, the <Link href="/blog/va-disability-pay-rates-2026">VA disability pay guide</Link> explains how rating, dependent status and the effective month affect the VA award.</p>

        <h2>Who should check whether they qualify?</h2>
        <h3>Look at your retirement authority and disability determination</h3>
        <p>Start with your orders. Look for a medical retirement under Chapter 61 of Title 10. A VA disability award shows what VA has determined for its own program. A medical separation or a VA disability rating alone does not establish Chapter 61 retirement. If the authority on your orders is unclear, ask your service’s retirement or personnel office to identify it.</p>
        <p>Next, check whether your service has made the combat-related determination used for this benefit. Section 101 uses the definition and determination procedures referenced in <a href={combatDefinition}>10 U.S.C. § 1413a</a>. The disability must be compensable under VA-administered law and attributable to a Purple Heart injury or meet the applicable criteria for armed conflict, hazardous service, conditions simulating war or an instrumentality of war. A service-connected rating and an assignment to a combat zone are each insufficient by themselves to establish the required finding.</p>
        <p>The new provision bypasses the general 50% VA disability rating threshold and years-of-service requirement for the group covered by Section 101. A short career before medical retirement is therefore a reason to check your records, even if an older concurrent-receipt overview did not cover your case. If you were medically retired for a disability that does not meet the referenced combat-related rules, ask the pay office about any other concurrent-receipt rule that applies to your record.</p>

        <h2>January entitlement and the actual deposit</h2>
        <p>Section 101 applies to payments for months that begin on or after enactment. December 2026 had already begun on the signing date, so January 2027 is the first covered benefit month. Payments for earlier months fall outside this change. A later payroll correction for a covered month would be a different matter. Ask the pay office what period any adjustment covers.</p>
        <p>Under the <a href={schedule}>DFAS regular retired-pay schedule rule</a>, January retired pay ordinarily falls on Monday, February 1, 2027. The ordinary pay date does not establish when the agency will finish reviewing a particular account. As of December 29, we found no public implementation timetable from VA or DFAS that confirmed when all eligible accounts would show the new amount. Keep the opening balance in your budget tied to deposits that have cleared.</p>

        <h2>How much could the offset change?</h2>
        <p>These illustrations isolate the old VA waiver and its removal. Assume all three retirees qualify under Section 101, previously had the full ordinary offset and receive no concurrent pay restoration or Combat-Related Special Compensation, known as CRSC. Hold both benefit amounts constant and ignore taxes, deductions and other adjustments. The amounts are hypothetical monthly U.S. dollars. They are neither rate-table amounts nor payment estimates for any specific veteran.</p>
        <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
            <table className="my-0 w-full text-sm">
                <caption className="px-3 py-3 text-left">Illustrative monthly military and VA pay before deductions, in U.S. dollars</caption>
                <thead><tr>{['Example','Gross military retired pay','VA disability','Old offset','Combined before','Combined with offset removed'].map(label => <th key={label} scope="col" className="px-3 py-2">{label}</th>)}</tr></thead>
                <tbody>{examples.map(e => <tr key={e.label}><th scope="row" className="px-3 py-2">{e.label}</th>{[e.retired,e.disability,e.offset,e.oldTotal,e.newTotal].map((value,i) => <td key={i} className="px-3 py-2">{dollars.format(value)}</td>)}</tr>)}</tbody>
            </table>
        </div>
        <p>Example C is easy to misread. VA disability is $2,100, but the old offset can reduce the $1,200 of military retired pay only to zero. Removing the offset adds $1,200 in gross combined income under these assumptions. If you already receive a separate CRSC payment, the change from your current position can be smaller. Use your actual statements for the comparison.</p>
        <figure className="my-6 rounded-xl border border-slate-200 p-4" aria-labelledby="waiver-chart-caption">
            <figcaption id="waiver-chart-caption" className="font-semibold">Illustrative increase in gross monthly income after removing the VA offset</figcaption>
            <ul className="!my-3 !list-none !space-y-3 !p-0">{examples.map(e => <li key={e.label} className="!p-0">
                <div className="flex justify-between gap-3 text-sm"><span>Example {e.label}</span><strong>+{dollars.format(e.change)}</strong></div>
                <div aria-hidden="true" className="mt-1 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-full bg-sky-700 dark:bg-sky-400" style={{ width: `${e.change / chartMax * 100}%` }} /></div>
            </li>)}</ul>
            <p className="!my-0 text-sm">Scale: $0 to $2,000 per month. Source: December 28, 2026, H.R. 9237 Section 101 and DFAS’s VA waiver explanation, applied to the hypothetical inputs above. CRSC, taxes and deductions are excluded.</p>
        </figure>

        <h2>What if you already receive CRSC?</h2>
        <p>CRSC is separate military compensation for qualifying combat-related disabilities. Concurrent receipt restores military retired pay otherwise reduced by the VA waiver. <a href={dfas}>DFAS compares the two options</a> and explains that you cannot receive both military options at the same time. Keep the VA payment on both sides of the comparison and ask the pay office for the military amounts your record supports under each choice.</p>
        <p>Section 101 also removes the former special cap in § 1413a(b)(3), which linked Chapter 61 retirees’ CRSC plus remaining retired pay to a service-based retirement amount. Other CRSC rules still matter, so a current award amount alone cannot establish what the new comparison will look like. Ask for figures under each option for the same benefit month.</p>
        <p>Compare expected take-home pay as well as gross pay. <a href={taxes}>DFAS describes CRSC as nontaxable</a> and explains that tax treatment of restored retired pay follows the underlying retired pay. Disability retirement can have special tax treatment. Check withholding and any applicable Survivor Benefit Plan premium, former-spouse deductions or other account items. If your comparison hinges on any of those amounts, seek case-specific help before making an election. Confirm how and when the election can be made for your account.</p>

        <h2>Which records should you pull before you call?</h2>
        <ol>
            <li><strong>Find your retirement orders and the combat-related decision.</strong> Keep the orders, any relevant service decision or CRSC letter and the current VA award. Ask the service branch who can confirm a missing determination.</li>
            <li><strong>Save your latest pay statements.</strong> Use the <a href={statement}>DFAS Retiree Account Statement guide</a> to find your gross military retired pay, waiver, deductions and net payment. Keep the separate VA statement and any CRSC statement. For a pay record managed by another service, contact that service’s pay office.</li>
            <li><strong>Ask what happened for the January benefit month.</strong> If the statement still shows the old waiver, ask whether your account has been reviewed, what documentation is missing and how a later correction would appear. Use the pay office’s official contact channel and keep a record of its response.</li>
            <li><strong>Budget with two versions of your income.</strong> Use the <Link href="/calculators/budget">monthly budget calculator</Link> with the take-home amount you currently receive. Build a second plan using the new net amount after it is confirmed. This helps separate bills due now from spending you could adjust later.</li>
        </ol>
        <p>For DFAS-managed accounts, use the <a href={help}>official DFAS help channel</a> to ask about your retired pay. When you compare statements, mark the benefit months and keep VA compensation, military retired pay and any CRSC in separate rows. That makes it easier to spot a waiver change without mistaking a one-time adjustment for recurring income.</p>
    </ReviewedGuide>;
}
