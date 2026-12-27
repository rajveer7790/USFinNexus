import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';

const path = '/blog/529-superfunding-five-year-gift-tax-election-2026';
const url = 'https://usfinnexus.com' + path;
const title = '529 Superfunding: Five-Year Gift Tax Election Rules 2026';
const description = 'Superfund a 529 in 2026: up to $95,000 per beneficiary ($190,000 for couples), the Form 709 steps, the death-within-five-years rule and Dec. 31 timing.';
const image = '/images/529-superfunding-five-year-gift-tax-election-2026.webp';
const alt = 'Unbranded college savings paperwork, calculator and graduation cap on a desk';
const irs2026 = 'https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill';
const irs2027 = 'https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts';
const i709 = 'https://www.irs.gov/instructions/i709';
const irs529 = 'https://www.irs.gov/newsroom/529-plans-questions-and-answers';
const p970 = 'https://www.irs.gov/publications/p970';
const statute = 'https://uscode.house.gov/us/usc/t26/s529/';
const proposedEstateRule = 'https://www.irs.gov/pub/irs-regs/10617797.pdf#page=59';
const investor = 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/introduction-529-plans-investor-bulletin';
const trumpProc = 'https://www.irs.gov/pub/irs-drop/rp-26-25.pdf';

export const metadata: Metadata = completeEditorialMetadata({
  title,
  description,
  alternates: { canonical: url },
  authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  openGraph: {
    type: 'article', title, description, url,
    publishedTime: '2026-12-27', modifiedTime: '2026-12-27',
    images: [{ url: 'https://usfinnexus.com' + image, width: 1200, height: 630, alt }],
  },
});

const faqs: [string, string][] = [
  ['What is the 529 gift tax limit for 2026?', 'For 2026 the federal annual gift tax exclusion is $19,000 per recipient. A donor can generally give that amount in total present-interest gifts to each beneficiary without filing Form 709, assuming no other filing requirement. With the five-year election, one 529 contribution of up to $95,000 per beneficiary can be treated as five yearly gifts.'],
  ['Do I have to file Form 709 to superfund a 529 plan?', 'Yes, if you give more than the annual exclusion and want the five-year election. Check the 529 box on Schedule A, attach the beneficiary and election statement, and file by April 15 of the following year. In later years of the election you generally need not file unless you make other reportable gifts.'],
  ['What happens if I die within five years of superfunding a 529?', 'Generally, the part of the contribution allocated to calendar years after your death returns to your gross estate. Earlier years stay excluded. If you contributed $95,000 in 2026 and died in 2028, the 2029 and 2030 portions, $38,000, would be included. Estate tax may still not apply, depending on the estate size.'],
  ['Can married couples superfund a 529 together?', 'Yes. If both spouses are eligible and consent to gift splitting, each is treated as giving half. For 2026 that can support $190,000 per beneficiary, from two $95,000 elections. Each spouse files a separate Form 709, and the IRS instructions say each spouse decides individually whether to make the election.'],
  ['Does a December 31 contribution count for 2026 or 2027?', 'Gift tax is generally figured for the calendar year of the gift, so a completed 2026 contribution uses the 2026 $19,000 exclusion even if it posts late in December. Ask your plan how it dates contributions and keep confirmation records. A contribution made in January 2027 would use the 2027 $20,000 exclusion.'],
  ['Can I deduct 529 contributions on my federal taxes?', 'No. Federal law gives no deduction for 529 contributions; the benefit is tax-deferred growth and tax-free qualified withdrawals. Many states offer deductions or credits, often with limits or a home-state plan requirement, and some treat large one-time contributions differently. Check your state tax agency or plan disclosure before funding.'],
];

const rows = [
  { label: 'Annual exclusion, one donor', y26: 19000, y27: 20000 },
  { label: 'Five-year election, one donor', y26: 95000, y27: 100000 },
  { label: 'Married couple, gift splitting', y26: 190000, y27: 200000 },
];
const money = (n: number) => '$' + n.toLocaleString('en-US');

export default function Page() {
  return <ReviewedGuide title={title} description={description} path={path} published="2026-12-27" modified="2026-12-27"
    image={image} alt={alt} faqs={faqs}
    answer={<>For 2026, you can give $19,000 per beneficiary gift-tax free, or elect on Form 709 to treat up to $95,000 in one 529 contribution as five yearly $19,000 gifts. Couples who split gifts can reach $190,000. If the donor dies within the five years, the later years&apos; share may return to the estate.</>}>
    <aside className="my-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 sm:px-5" aria-label="Key takeaways">
      <p className="!my-0"><strong>Key takeaways</strong></p>
      <ul className="!mb-0">
        <li>The limit applies per donor and per beneficiary, not per account.</li>
        <li>The five-year election needs Form 709 whenever the gift is above the annual exclusion.</li>
        <li>A gift counts for the calendar year it is made, so December 31 versus January 2 can change the maximum.</li>
        <li>State tax treatment varies, so check your own state before a large deposit.</li>
      </ul>
    </aside>
    <p>As of December 27, 2026, the IRS lists the 2026 annual gift tax exclusion at <a href={irs2026}>$19,000 per recipient under Rev. Proc. 2025-32</a>. The IRS 2027 inflation release, <a href={irs2027}>Rev. Proc. 2026-35 (IR-2026-133, November 5, 2026)</a>, raises it to $20,000. A 529 plan has a special rule that lets a large single deposit be spread over five years. This guide explains how that works, what it costs in paperwork and where it can go wrong.</p>

    <h2>What is 529 superfunding and the five-year election?</h2>
    <p>A contribution to a 529 plan is a gift to the beneficiary. Gifts above the annual exclusion usually need a gift tax return and can use part of the donor&apos;s lifetime exemption. Section 529 lets a donor elect to treat a contribution above the annual exclusion as if it were made in equal parts over five years. The <a href={i709}>Form 709 instructions</a> say you may elect to treat up to $95,000 of a 2026 contribution for one person as made ratably over five years, and that you must report any 2026 contribution above $95,000 for one person.</p>
    <p>The election covers the 529 contribution only. It does not erase other gifts you make to the same child in the same years. Those count against the annual exclusion for the year of each deemed gift. A $95,000 election from 2026 uses $19,000 in each of five years, leaving $1,000 of additional present-interest gift room in 2027 when the exclusion rises to $20,000, assuming no other gifts.</p>

    <h2>How much can you put in under the 2026 and 2027 rules?</h2>
    <p>The table below multiplies each annual exclusion by five. These are federal gift tax thresholds, not 529 account caps. Each plan sets its own maximum balance, and the IRS says in its <a href={irs529}>529 questions and answers</a> that contributions cannot exceed what is needed for the beneficiary&apos;s qualified education expenses.</p>
    <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
      <table className="my-0 w-full text-sm">
        <caption className="px-3 py-3 text-left">Gift tax thresholds per beneficiary (federal, as of December 27, 2026)</caption>
        <thead><tr><th scope="col" className="px-3 py-2">Donor setup</th><th scope="col" className="px-3 py-2">2026</th><th scope="col" className="px-3 py-2">2027</th></tr></thead>
        <tbody>{rows.map(r => <tr key={r.label}><th scope="row" className="px-3 py-2">{r.label}</th><td className="px-3 py-2">{money(r.y26)}</td><td className="px-3 py-2">{money(r.y27)}</td></tr>)}</tbody>
      </table>
    </div>
    <p>The limit is per donor and per beneficiary. A grandparent can give $95,000 to each grandchild, and a parent can separately give $95,000 to the same child. Two donors giving to one child do not share a single $19,000. Source: the IRS inflation releases linked above, with the five-times arithmetic checked on December 27, 2026.</p>

    <h2>How do you make the election on Form 709?</h2>
    <ol>
      <li>Contribute to the 529 account and keep the plan&apos;s confirmation showing the date and amount.</li>
      <li>Complete Form 709 for the year of the gift. On Schedule A, check the box on line B for qualified tuition programs.</li>
      <li>Attach a statement with the total contribution per beneficiary, the amount you elect to spread, and the beneficiary&apos;s name.</li>
      <li>Report one-fifth of the elected amount for the first year. The later fifths are reported as deemed gifts in each following year.</li>
      <li>File by April 15 of the year after the gift. The instructions note that you need not file again in a later year of the election if you make no other gifts requiring a return.</li>
    </ol>
    <p>You cannot elect on contributions that fit within a single annual exclusion, because there is nothing to spread. If you make a large contribution and do not file, the amount above the exclusion is still a taxable gift under the general rules, so a missed election can use lifetime exemption you could have preserved. The 2026 basic exclusion amount is $15,000,000 per the IRS, so most families owe no gift tax, but the return still has to be filed.</p>

    <h2>Worked example: what a $95,000 contribution looks like</h2>
    <p>Dana contributes $95,000 to a 529 account for her niece in 2026 and elects five-year treatment. The deemed gifts are $95,000 ÷ 5 = $19,000 each in 2026, 2027, 2028, 2029 and 2030. Each deemed gift fits the 2026 exclusion of $19,000, so no gift tax is due and no exemption is used.</p>
    <p>If Dana also gives her niece $4,000 in cash in 2026, the election cap is still $95,000. The first deemed gift of $19,000 plus $4,000 cash equals $23,000, leaving a $4,000 taxable gift after the annual exclusion. If Dana instead wants no taxable gift for 2026, she could contribute and elect $75,000, giving a $15,000 deemed gift plus $4,000 cash. In a separate example, if Dana contributes $100,000 with no other gifts and elects $95,000, she reports $5,000 plus the $19,000 deemed gift, totaling $24,000 before the $19,000 exclusion. The $5,000 taxable gift may be covered by remaining lifetime credit; actual gift tax depends on prior gifts and available credit.</p>

    <h2>What happens if the donor dies within five years?</h2>
    <p>The election assumes you live through the five-year period. Under <a href={statute}>section 529(c)(4)(C)</a>, if the donor dies before the end of the period, the part of the contribution attributable to periods after death is included in the donor&apos;s gross estate. The <a href={proposedEstateRule}>1998 proposed regulation</a> illustrates this using the contribution allocated to calendar years beginning after death, rather than the entire account balance. Confirm the estate treatment with a tax professional.</p>
    <p>Using the example above: if Dana dies in 2028, the deemed gifts for 2029 and 2030 are $19,000 × 2 = $38,000, which would be included in her estate. Because the 2026 estate exclusion amount is $15,000,000 (and the IRS lists $15,480,000 for 2027 decedents), inclusion often changes reporting rather than creating tax, but larger estates should consider it. A professional can model your case.</p>

    <h2>Can married couples split gifts to superfund a 529?</h2>
    <p>Yes, with conditions. Per the <a href={i709}>Form 709 instructions</a>, spouses must have been married when the gift was made, neither can be a nonresident non-citizen, and the consent covers the whole calendar year: generally all third-party gifts by either spouse that year are then split. Spouses cannot file a joint gift tax return, so each files a separate Form 709, and both are jointly and severally liable once consent applies. Each spouse decides individually whether to make the 529 election.</p>
    <p>For 2026, two $95,000 elections support $190,000 per beneficiary. For two children that is $380,000 in one year. If a couple contributes $150,000 for one child and splits, each spouse is treated as giving $75,000, leaving $20,000 of five-year room each.</p>

    <h2>Does the December 31 deadline matter?</h2>
    <p>Yes. Gift tax is figured by calendar year, so a completed contribution made on December 31, 2026 uses the 2026 exclusion of $19,000 and a maximum election of $95,000. The same dollars contributed January 2, 2027 use the $20,000 exclusion and a maximum election of $100,000. That is a $5,000 difference per donor per beneficiary. Waiting is not automatically better, though: the money sits outside the plan for days and you may miss market moves or a state deadline.</p>
    <p>Do not assume a check or transfer counts when you start it. Ask the plan how it dates contributions, keep the confirmation and put the same year on Form 709. State deduction deadlines and plan processing cutoffs can differ from the federal gift tax year.</p>

    <h2>What about state tax deductions?</h2>
    <p>There is no federal deduction for 529 contributions. The <a href={investor}>SEC&apos;s Investor.gov bulletin</a> notes that many states offer tax benefits such as deductions or matching grants, with restrictions, and that you may qualify only for your home-state plan. We are not listing state figures here because they change and some states limit deductions for large lump sums or carry them forward over several years. Read your state tax agency&apos;s guidance and your plan&apos;s disclosure document first. As Investor.gov also warns, you can lose money in an education savings plan, and fees reduce returns.</p>

    <h2>How does superfunding fit with Trump accounts and the Roth IRA rollover?</h2>
    <p>Trump accounts have their own gift tax treatment. Under <a href={trumpProc}>Rev. Proc. 2026-25</a>, qualifying cash contributions can be treated as completed gifts within the annual exclusion, and the safe harbor requires that total gifts to the child that year, including Trump account contributions, stay within the annual exclusion. The annual contribution limit during the growth period is $5,000. A large 529 election in the same year can therefore interfere with the safe harbor, because an election is a Form 709 gift. Our <Link href="/blog/trump-account-vs-529-plan">Trump account vs 529 plan comparison</Link> and <Link href="/blog/trump-accounts-2026-guide">Trump accounts 2026 guide</Link> cover that choice.</p>
    <p>If the child does not use all the money, the Roth path is limited. Per <a href={p970}>IRS Publication 970</a>, a direct transfer to the beneficiary&apos;s Roth IRA needs a 529 account open more than 15 years and excludes recent contributions, so newly superfunded money does not qualify quickly. See <Link href="/blog/529-to-roth-ira-rollover-rules">529-to-Roth IRA rollover rules</Link>. For larger estate questions, read <Link href="/blog/estate-gift-tax-exemption-2026">the 2026 estate and gift tax exemption guide</Link>, and compare plans with the <Link href="/blog/coverdell-esa-vs-529-k12-expenses">Coverdell ESA vs 529 for K-12</Link>. To project growth on a deposit, try the <Link href="/calculators/investment">investment calculator</Link>.</p>

    <h2>When might you skip superfunding?</h2>
    <p>Superfunding is a choice, not a requirement. Giving $19,000 each year avoids the extra election and keeps money flexible. You may also prefer to wait if you are unsure the beneficiary will use the funds, if your state offers a year-by-year deduction that a lump sum would waste, or if your own liquidity matters. Money in a 529 account can also affect aid formulas differently depending on who owns it, so ask the school or review official aid guidance. This article is educational, not individualized advice.</p>
  </ReviewedGuide>;
}
