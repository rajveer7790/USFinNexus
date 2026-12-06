import Link from 'next/link';
import { calcMonthlyPI } from '@/lib/formulas';

export default function PointsBuydownSeoContent() {
    const without = calcMonthlyPI(400000, 6.5, 30);
    const withPoints = calcMonthlyPI(400000, 6.25, 30);
    const saved = without - withPoints;
    const months = Math.ceil(4000 / saved);
    return (
        <section className="prose prose-lg prose-blue mx-auto mt-10 max-w-4xl px-4">
            <h2>How to compare mortgage quotes with and without points</h2>
            <p>One discount point costs 1% of the loan amount. The interest-rate reduction varies by lender and quote. Compare the extra cost today with the monthly payment difference and how long you expect to keep the same loan.</p>
            <ol>
                <li>Request same-day Loan Estimates for the same loan amount and term, one with points and one without.</li>
                <li>Subtract the no-points quote from the points quote for upfront lender costs, and compare principal and interest separately. Compare lender credits and other fees too if they differ.</li>
                <li>Divide additional cost by monthly payment savings for a simple cash-flow break-even. If there are no monthly savings, there is no such break-even.</li>
            </ol>
            <h3>Worked example: $400,000 for 30 years</h3>
            <p>At 6.50% without points, principal and interest are ${without.toFixed(2)} per month. At 6.25% with one point, they are ${withPoints.toFixed(2)}. Using unrounded payments, $4,000 at closing saves about ${saved.toFixed(2)} monthly and takes about {months} full payments to recover. This excludes taxes, insurance, fee differences, time value of money and differences in the remaining balance.</p>
            <p>If you might sell or refinance earlier, compare the expected savings at that date and the cash you would give up today. A seller credit does not automatically make points free: compare how else the credit could be used and check applicable limits with your lender.</p>
            <p>See the <a href="https://www.consumerfinance.gov/ask-cfpb/how-should-i-use-lender-credits-and-points-also-called-discount-points-en-136/">CFPB points and lender credits guide</a> or use the <Link href="/calculators/amortization">amortization calculator</Link> to compare estimated balances after the same number of payments.</p>
        </section>
    );
}
