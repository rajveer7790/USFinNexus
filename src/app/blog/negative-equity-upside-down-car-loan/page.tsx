import type { Metadata } from 'next';
import Link from 'next/link';
import ReviewedGuide from '@/components/ReviewedGuide';
import { completeEditorialMetadata } from '@/lib/editorial-metadata';
import NegativeEquityCheck from './NegativeEquityCheck';

const path = '/blog/negative-equity-upside-down-car-loan';
const url = `https://usfinnexus.com${path}`;
const title = 'Upside Down on a Car Loan? How to Get Out of It';
const description = 'Owe more than your car is worth? Check your gap, see what rolling it into a new loan really costs, and compare five ways out, including refinancing.';
const image = '/images/negative-equity-upside-down-car-loan.webp';
const alt = 'Rolling 4,000 dollars of negative equity into a 60 month car loan at 7.54 percent adds 80 dollars a month and 814 dollars of interest';

export const metadata: Metadata = completeEditorialMetadata({
  title, description, authors: [{ name: 'USFinNexus Editorial Team', url: 'https://usfinnexus.com/about' }],
  alternates: { canonical: url },
  openGraph: { type: 'article', title, description, url, publishedTime: '2026-05-15', modifiedTime: '2027-01-02', images: [{ url: `https://usfinnexus.com${image}`, width: 1200, height: 630, alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [`https://usfinnexus.com${image}`] },
});

const faqs: [string, string][] = [
  ['What does upside down on a car loan mean?', 'It means you owe more than the car is worth. This is also called negative equity. If your payoff is $24,000 and the best offer is $20,000, you are upside down by $4,000.'],
  ['Can I trade in a car if I owe more than it is worth?', 'Yes, but the gap does not vanish. You pay it in cash, or the dealer adds it to the new loan. Ask to see the gap as its own line before you sign.'],
  ['Can I refinance an upside-down car loan with bad credit?', 'Sometimes. Many lenders limit how much they will lend compared with the car’s value, and bad credit makes approval harder. Ask credit unions for their loan-to-value limit first. Paying part of the gap in cash can help.'],
  ['Should I let the lender take the car back?', 'Treat it as a last resort. Even if you return the car yourself, you still owe the difference between your loan and the sale price, plus certain fees. It can also go on your credit report.'],
  ['Does GAP insurance pay off negative equity when I trade in?', 'No. GAP is for a car that is totaled or stolen and not recovered. It does not pay the difference when you sell or trade. Its limits may also leave out money rolled in from an older loan.'],
  ['Is it illegal for a dealer to hide my negative equity?', 'The FTC says it is illegal for a dealer to promise to pay off your loan itself and then put that cost in your new loan. You can report it at ReportFraud.ftc.gov and to your state attorney general.'],
];

const T = 'text-sm [&_caption]:text-left [&_td]:![overflow-wrap:normal] [&_td]:![word-break:normal] [&_th]:![overflow-wrap:normal] [&_th]:![word-break:normal]';
const N = 'max-sm:[&_td]:!px-1.5 max-sm:[&_th]:!px-1.5';

export default function Page() {
  return (
    <ReviewedGuide title={title} description={description} path={path} published="2026-05-15" modified="2027-01-02" image={image} alt={alt} faqs={faqs}
      answer={<>You are upside down when your loan payoff is higher than the car&apos;s value. If you can afford the payment, <strong>keeping the car and paying extra principal is usually the cheapest way out</strong>. If you must sell, try to pay the gap in cash. Rolling $4,000 into a 60-month loan at 7.54% costs about $814 in extra interest.</>}
    >
      <div className="not-prose my-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-slate-900"><p className="font-bold">Key takeaways</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm"><li>Use the lender&apos;s payoff amount, not the balance on your statement.</li><li>Get two or three real offers for the car. Online estimates are only a start.</li><li>A dealer who &quot;pays off your loan&quot; may just add the gap to your next one.</li><li>Giving the car back does not cancel the debt.</li></ul></div>

      <NegativeEquityCheck />

      <h2>How do I find out how upside down I am?</h2>
      <ol className="list-decimal pl-5">
        <li><strong>Ask your lender for a payoff quote.</strong> The <a href="https://www.consumerfinance.gov/ask-cfpb/should-i-trade-in-my-car-if-its-not-paid-off-en-2045/">CFPB says</a> it can differ from your statement balance because of interest and fees.</li>
        <li><strong>Get real offers.</strong> Try a dealer, an online car buyer and a private-sale estimate.</li>
        <li><strong>Subtract.</strong> Payoff minus the best offer is your gap.</li>
      </ol>
      <p>For example, a $24,000 payoff and a $20,000 offer leave a $4,000 gap. Write down the mileage and date, since both numbers change every month.</p>

      <h2>Five ways to get out, compared</h2>
      <div className="overflow-x-auto"><table className={`min-w-[480px] ${T}`}><caption>Options when you owe more than the car is worth</caption><thead><tr><th scope="col">Option</th><th scope="col">Works best when</th><th scope="col">Watch out for</th></tr></thead><tbody>
        <tr><th scope="row">Keep it and pay extra</th><td>The car runs and the payment fits</td><td>Tell the lender the extra goes to principal</td></tr>
        <tr><th scope="row">Sell it and pay the gap</th><td>You have cash or can save it</td><td>The title stays with the lender until the loan is paid</td></tr>
        <tr><th scope="row">Refinance</th><td>Your credit improved or your rate is high</td><td>A longer loan can keep you upside down</td></tr>
        <tr><th scope="row">Trade in and roll it over</th><td>You have to change cars now</td><td>You pay interest on two cars&apos; worth of debt</td></tr>
        <tr><th scope="row">Give the car back</th><td>Nothing else works</td><td>You may still owe thousands</td></tr>
      </tbody></table></div>

      <h2>What does it cost to roll negative equity into a new loan?</h2>
      <p>Say the next car needs a $30,000 loan. Adding your $4,000 gap makes it $34,000. At 7.54% for 60 months, this is the difference:</p>
      <div className="overflow-x-auto"><table className={`min-w-[280px] ${T} ${N}`}><caption>Same car, with and without a $4,000 gap rolled in</caption><thead><tr><th scope="col">Loan detail</th><th scope="col">Without the gap</th><th scope="col">With the gap</th></tr></thead><tbody>
        <tr><th scope="row">Amount borrowed</th><td>$30,000</td><td>$34,000</td></tr>
        <tr><th scope="row">Monthly payment</th><td>$602</td><td>$682</td></tr>
        <tr><th scope="row">Total interest</th><td>$6,103</td><td>$6,916</td></tr>
      </tbody></table></div>
      <p>You pay $80 more a month and $814 more interest. You also start the new loan owing more than the new car is worth. The 7.54% rate is the average for 60-month new car loans at banks in August 2026, from the <a href="https://www.federalreserve.gov/releases/g19/current/default.htm">Federal Reserve</a>.</p>
      <p>Stretching to 72 months can make the payment look fine. At 7.17%, the $34,000 loan drops to $582 a month, but total interest climbs to $7,936. A lower payment is not a lower cost. Our guide to <Link href="/blog/auto-loan-terms-60-72-84-month">60, 72 and 84-month car loans</Link> shows why.</p>

      <h2>The dealer said they will pay off my loan. Is that true?</h2>
      <p>They will send money to your old lender. The question is where that money comes from. The <a href="https://consumer.ftc.gov/articles/auto-trade-ins-and-negative-equity-when-you-owe-more-your-car-worth">FTC warns</a> that some dealers add the gap to your new loan, take it from your down payment, or do both.</p>
      <p>Ask for these numbers on separate lines:</p>
      <ul className="list-disc pl-5"><li>Price of the new car</li><li>Trade-in value of your car</li><li>Payoff on your old loan</li><li>Negative equity added to the new loan</li><li>Down payment, taxes, fees and add-ons</li><li>Amount financed, APR and number of months</li></ul>
      <p>If the amount financed is higher than the price minus your down payment, find out why before you sign. About a week later, call your old lender to confirm the loan was paid off.</p>

      <h2>Can I refinance if I am upside down?</h2>
      <p>It is possible, and a lower rate helps more of each payment go to principal. The hard part is the loan-to-value limit. That is the most a lender will lend compared with the car&apos;s value. Call before you apply and ask:</p>
      <ol className="list-decimal pl-5"><li>What is your highest loan-to-value for a refinance?</li><li>What is your minimum credit score?</li><li>Is there an age or mileage limit on the car?</li><li>Can I pay part of the gap in cash to qualify?</li></ol>
      <p>Keep the new loan no longer than the time you have left now. If the new loan runs longer, you could pay more interest even at a lower rate.</p>

      <h2>Should I do a voluntary repossession?</h2>
      <p>Only after you have tried everything else. The <a href="https://consumer.ftc.gov/articles/vehicle-repossession">FTC explains</a> that returning the car yourself might lower some fees. You still owe the difference between your loan and the price the lender gets when it sells the car. This is called a deficiency.</p>
      <p>The FTC gives this example: you owe $15,000 and the car sells for $8,000. You still owe $7,000, plus certain fees. In most states the lender can sue you for it.</p>
      <p>If you are falling behind, call the lender before you miss a payment. Ask for a payment delay or a new schedule, and get any change in writing.</p>

      <h2>How do I stop being upside down?</h2>
      <ul className="list-disc pl-5">
        <li><strong>Pay extra toward principal.</strong> Each extra dollar closes the gap by a dollar and cuts future interest too.</li>
        <li><strong>Cancel add-ons you do not need.</strong> Some service contracts and GAP policies give a partial refund. If the lender sends it to your loan, your gap gets smaller.</li>
        <li><strong>Keep the car longer.</strong> The years after you finish paying are when you get ahead.</li>
        <li><strong>Check your insurance.</strong> If the car is totaled, the insurer pays its value, not your loan. See <Link href="/blog/gap-insurance-used-car-loan">whether GAP coverage makes sense</Link>.</li>
      </ul>
      <p>The <Link href="/blog/auto-loan-extra-payment">extra car payment guide</Link> shows the savings, and the <Link href="/calculators/auto-loan">auto loan calculator</Link> lets you try your own loan.</p>

      <h2>Before you sign anything</h2>
      <ol className="list-decimal pl-5"><li>Payoff quote in writing, with an expiration date.</li><li>At least two offers for your car.</li><li>The gap shown as its own line.</li><li>A loan quote from a bank or credit union.</li><li>A promise from the dealer on paper, not just spoken.</li></ol>

      <h2>Sources</h2>
      <p><a href="https://consumer.ftc.gov/articles/auto-trade-ins-and-negative-equity-when-you-owe-more-your-car-worth">FTC on negative equity</a>, <a href="https://consumer.ftc.gov/articles/vehicle-repossession">FTC on repossession</a>, <a href="https://www.consumerfinance.gov/ask-cfpb/should-i-trade-in-my-car-if-its-not-paid-off-en-2045/">CFPB on trading in a car with a loan</a> and the <a href="https://www.federalreserve.gov/releases/g19/current/default.htm">Federal Reserve G.19</a> for average rates. Checked January 2, 2027. The loan examples are ours.</p>
    </ReviewedGuide>
  );
}
