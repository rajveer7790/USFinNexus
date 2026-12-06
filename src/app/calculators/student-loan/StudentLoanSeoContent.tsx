import Link from 'next/link';

export default function StudentLoanSeoContent() {
    return (
        <section className="mt-6 border-t border-gray-100 bg-white py-10">
            <div className="prose prose-lg prose-blue mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <h2>Estimate how extra payments change your student loan payoff</h2>
                <p>This calculator models a fixed rate and one monthly payment on a single balance. It estimates principal and interest, not eligibility for income-driven repayment, subsidies or forgiveness. Actual interest can accrue daily and depend on your payment dates.</p>
                <h3>Worked example: $40,000 at 6% for 10 years</h3>
                <p>The modeled monthly payment is $444.08. Adding $100 each month reduces the payoff from 120 months to about 92 and saves roughly $3,303 in interest, assuming monthly accrual, no fees and no missed payments. The final payment is smaller than a full installment.</p>
                <h3>Before you send extra money</h3>
                <ul>
                <li>Check how the servicer allocates payments. Accrued interest generally gets paid before principal; an advanced due date does not tell you where all the payment went.</li>
                <li>For multiple loans, ask the servicer how to target a specific loan or group. Then check the next statement for the allocation.</li>
                <li>Compare federal repayment options before refinancing into a private loan. The <a href="https://www.consumerfinance.gov/ask-cfpb/should-i-consolidate-refinance-student-loans-en-561/">CFPB refinance guide</a> explains which federal protections you may lose.</li>
                </ul>
                <p>Use the <a href="https://studentaid.gov/articles/repayment-calculator/">Federal Student Aid Repayment Calculator</a> for federal plan comparisons. Read the <a href="https://edfinancial.studentaid.gov/faqs">federal servicer&apos;s payment-allocation FAQ</a> for an example of how accrued interest and principal are applied. For multiple conventional fixed-payment debts, use the <Link href="/calculators/debt-payoff">debt payoff calculator</Link>.</p>
            </div>
        </section>
    );
}
