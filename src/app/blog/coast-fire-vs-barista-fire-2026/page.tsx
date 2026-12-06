import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
const title = "Coast FIRE vs. Barista FIRE: Compare the Two Numbers";
const description = "Compare Coast and Barista FIRE using retirement targets, remaining years, planned withdrawals, and the effects of part-time earnings and health insurance.";
const path = "/blog/coast-fire-vs-barista-fire-2026";
const url = `https://usfinnexus.com${path}`;
const image = "/images/resilient-investor-checklist-2026.webp";
const published = "2026-05-26";
const modified = '2026-12-06';
export const metadata: Metadata = completeEditorialMetadata({title, description, alternates:{canonical:url}, openGraph:{type:'article',title,description,url,publishedTime:published,modifiedTime:modified,images:[{url:image}]}});
export default function Page() {
 const faqs:[string,string][] = [["Can you withdraw from a Coast FIRE account today?", "The standard calculation assumes no withdrawals before the target date. Withdrawals require a different calculation."]];
 return <ReviewedGuide title={title} description={description} path={path} published={published} modified={modified} image={image} alt={title} faqs={faqs} answer={<>Coast FIRE asks if existing investments can grow to a later retirement target without further contributions. Barista FIRE asks how much part-time income is needed now so portfolio withdrawals can stay within the plan. Neither is a guarantee.</>}>

<h2>Coast FIRE: discount the future target</h2><p>In today’s dollars, divide the portfolio target by one plus your assumed annual real return, raised to the number of years remaining. A $1.2 million target in 30 years requires about $370,000 now at 4% real growth, or about $494,000 at 3%, assuming no future contributions, withdrawals or unexpected costs. Use a rate after inflation and fees if the goal is expressed in today’s dollars.</p>
<h2>Barista FIRE: budget the gap before reducing hours</h2><p>If your annual spending including taxes and health costs is $60,000 and take-home part-time earnings are $24,000, your portfolio would have to supply $36,000. That is a 4.5% initial withdrawal on an $800,000 balance. If earnings fall to $15,000, the gap rises to $45,000, or about 5.6%. Test whether work hours, insurance benefits and expenses remain realistic in that case.</p>
<h2>Set a decision rule</h2><p>Compare a delayed transition, a period of part-time work with no portfolio draws, and immediate withdrawals. Model an early market decline and a year with no part-time earnings. Early losses are especially consequential when shares must be sold to pay bills.</p>

<p>Source: <a href="https://www.investor.gov/introduction-investing/getting-started/asset-allocation">Read the original guidance</a>. See also <Link href="/blog/fire-calculator-retirement-goal">our related guide</Link>.</p>
<h2>Test a slower path before cutting hours</h2><p>Suppose you have $240,000 invested, plan to stop contributing for 20 years and model a 3% annual return after inflation and fees. That grows to about $433,500 in today's dollars. At 1% the projection is about $292,800. Neither figure is guaranteed. Compare both with the same inflation-adjusted goal. If the lower scenario falls short, reducing hours later, saving more now or using a smaller spending target are different tradeoffs; none is equivalent to simply raising the assumed return.</p>
</ReviewedGuide>;
}
