import Link from 'next/link';

export default function DtiSeoContentV2() {
    return (
        <section className="bg-white border-t border-gray-100 py-10 mt-6">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg prose-blue">
                <h2>How to Calculate Your Debt-to-Income Ratio</h2>
                <p>Debt-to-income ratio (DTI) is monthly recurring debt divided by gross monthly income, expressed as a percentage. For example, $2,000 of monthly debt divided by $8,000 of gross monthly income equals a 25% DTI.</p>
                <h3>DTI is a planning measure, not a universal approval rule</h3>
                <p>The <a href="https://www.consumerfinance.gov/rules-policy/final-rules/qualified-mortgage-definition-under-truth-in-lending-act-regulation-z-general-qm-loan-definition/">CFPB’s current General Qualified Mortgage definition</a> does not impose a universal 43% DTI cap. The former fixed 43% General QM threshold was replaced with price-based thresholds. Mortgage programs, automated underwriting systems and individual lenders can apply different debt and income rules.</p>
                <h3>What debts should you include?</h3>
                <p>For a personal planning estimate, include recurring required debt payments such as installment loans, student loans, required minimum revolving-debt payments and other continuing obligations. Mortgage underwriting can count specific obligations differently, so a lender&apos;s calculated DTI may differ from this simplified tool.</p>
                <h3>How to interpret the result</h3>
                <p>Lower DTI generally means more income is available after recurring debt payments. Common planning references such as 28%, 36% and 43% can help compare scenarios, but none should be presented as guaranteed approval or rejection thresholds across all mortgage products.</p>
                <h3>Front-end and back-end DTI from the same inputs</h3>
                <p>If you earn $8,000 gross per month and estimate a $2,000 monthly housing payment, your <strong>front-end DTI</strong> is $2,000 ÷ $8,000 = 25%. Add $700 of recurring non-housing debt and your <strong>back-end DTI</strong> is ($2,000 + $700) ÷ $8,000 = 33.75%. Put the proposed housing payment in the housing field once, then enter each other obligation once. Use the <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/">CFPB DTI explanation</a> for the calculation, then review your take-home spending separately before committing to a payment.</p>
                <h3>How a deferred student loan can change mortgage DTI</h3>
                <p>A student loan can have a $0 bill today yet still count in an underwriting calculation. For loans under <a href="https://selling-guide.fanniemae.com/sel/b3-6-05/monthly-debt-obligations">Fannie Mae’s monthly debt rules</a>, a documented $0 income-driven payment may qualify at $0. If a deferred or forborne loan has no reported monthly payment or shows $0, a lender may instead use 1% of the remaining balance or a documented fully amortizing payment. These are Fannie Mae examples, not rules for every mortgage.</p>
                <p><strong>Worked example:</strong> With $8,000 in gross monthly income and $2,300 of housing and other monthly debt, a qualifying $0 student-loan payment would result in 28.75% DTI. Using the 1% method on a $20,000 deferred loan adds $200 per month, raising total DTI to 31.25%. Enter the figure the lender says it will count, and keep your actual bill separate when constructing your household budget.</p>
                <p>To compare options, gather a current student-loan statement and payment-plan documentation. Run the calculator once with the payment you actually make and again with the amount your lender expects to count.</p>
                <h3>Next step</h3>
                <p>Use the <Link href="/calculators/affordability">Home Affordability Calculator</Link> to add a proposed housing payment, or the <Link href="/calculators/mortgage-calculator">Mortgage Calculator</Link> to estimate principal, interest, taxes and insurance.</p>
                <h3>Source note</h3>
                <p>The General QM rule description on this page is based on the Consumer Financial Protection Bureau&apos;s final rule replacing the former 43% DTI limit with price-based thresholds. Updated December 7, 2026.</p>
            </div>
        </section>
    );
}
