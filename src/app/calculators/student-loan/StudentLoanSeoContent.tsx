import Link from 'next/link';

export default function StudentLoanSeoContent() {
    return (
        <section className="mt-6 border-t border-gray-100 bg-white py-10">
            <div className="prose prose-lg prose-blue mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <h2>Estimate how extra payments change your student loan payoff</h2>
                <p>This calculator models a fixed rate and one monthly payment on a single balance. It estimates principal and interest, not eligibility for income-driven repayment, subsidies or forgiveness. Actual interest can accrue daily and depend on your payment dates.</p>
                <h3>Worked example: $40,000 at 6% for 10 years</h3>
                <p>The modeled monthly payment is $444.08. Adding $100 each month reduces the payoff from 120 months to about 92 and saves roughly $3,303 in interest, assuming monthly accrual, no fees and no missed payments. The final payment is smaller than a full installment.</p>
                <h2>2026–27 federal Direct Loan interest rates</h2>
                <p>These fixed rates apply to eligible federal Direct Loans first paid out from July 1, 2026, through June 30, 2027. If you already have a loan, enter the rate shown on your statement, not the rate for new loans.</p>
                <div className="overflow-x-auto">
                    <table>
                        <caption>Fixed rates by Direct Loan type</caption>
                        <thead><tr><th scope="col">Direct Loan type</th><th scope="col">Fixed rate</th></tr></thead>
                        <tbody>
                            <tr><th scope="row">Undergraduate subsidized or unsubsidized</th><td>6.52%</td></tr>
                            <tr><th scope="row">Graduate or professional unsubsidized</th><td>8.07%</td></tr>
                            <tr><th scope="row">Direct PLUS, where eligible</th><td>9.07%</td></tr>
                        </tbody>
                    </table>
                </div>
                <p>Source: <a href="https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-06-04/interest-rates-federal-direct-loans-first-disbursed-between-july-1-2026-and-june-30-2027">Federal Student Aid’s 2026–27 rate announcement</a>. The rates do not determine whether you qualify for each loan type or repayment plan.</p>
                <h3>What those 2026–27 rates mean for a $10,000 balance</h3>
                <p>The table below isolates the effect of each new-loan rate on the same $10,000 balance over 120 equal monthly payments. It assumes a standard fully amortizing fixed-rate loan, monthly rate conversion, no fees and no missed payments. Federal income-driven and other eligible repayment plans do not necessarily use this payment formula.</p>
                <div className="overflow-x-auto"><table><caption>Illustrative $10,000 federal loan payment at 2026–27 rates over 10 years</caption><thead><tr><th scope="col">Loan category and rate</th><th scope="col">Estimated monthly payment</th><th scope="col">Estimated interest over 120 payments</th></tr></thead><tbody><tr><th scope="row">Undergraduate, 6.52%</th><td>$113.65</td><td>$3,637.97</td></tr><tr><th scope="row">Graduate or professional, 8.07%</th><td>$121.70</td><td>$4,603.73</td></tr><tr><th scope="row">Direct PLUS, 9.07%</th><td>$127.05</td><td>$5,246.59</td></tr></tbody></table></div>
                <p>These are examples for loans first disbursed in the July 1, 2026–June 30, 2027 period. For an existing loan, use the rate on your loan record or statement. The <a href="https://studentaid.gov/repayment-calculator">Federal Student Aid Repayment Calculator</a> is the better place to compare federal plan eligibility, income-driven payment estimates and forgiveness-related options.</p>
                <h3>Before you send extra money</h3>
                <ul>
                <li>Check how the servicer allocates payments. Accrued interest generally gets paid before principal; an advanced due date does not tell you where all the payment went.</li>
                <li>For multiple loans, ask the servicer how to target a specific loan or group. Then check the next statement for the allocation.</li>
                <li>Compare federal repayment options before refinancing into a private loan. The <a href="https://www.consumerfinance.gov/ask-cfpb/should-i-consolidate-refinance-student-loans-en-561/">CFPB refinance guide</a> explains which federal protections you may lose.</li>
                </ul>
                <p>Use the <a href="https://studentaid.gov/repayment-calculator">Federal Student Aid Repayment Calculator</a> (formerly Loan Simulator) to compare eligible repayment plans, including income-driven options where available. Read the <a href="https://edfinancial.studentaid.gov/faqs">federal servicer&apos;s payment-allocation FAQ</a> for an example of how accrued interest and principal are applied. For multiple conventional fixed-payment debts, use the <Link href="/calculators/debt-payoff">debt payoff calculator</Link>.</p>
            </div>
        </section>
    );
}
