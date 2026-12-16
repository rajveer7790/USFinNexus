import Link from 'next/link';

export default function MortgageSeoContentV2() {
    return (
        <section className="bg-white border-t border-gray-100 py-10 mt-6">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg prose-blue">
                <h2>Mortgage Calculator: Monthly Payment, PITI and Amortization</h2>
                <p>
                    Use the mortgage calculator to estimate a monthly home payment from the loan amount, interest rate and term, then add property taxes, homeowners insurance, PMI and HOA fees when they apply. The principal-and-interest portion uses standard fixed-rate amortization math; taxes, insurance, PMI and HOA are estimates based on the values you enter.
                </p>

                <h3>What is included in a mortgage payment?</h3>
                <p><strong>PITI</strong> means principal, interest, taxes and insurance. Many borrowers also need to budget for private mortgage insurance, HOA dues, maintenance and utilities. Escrow practices vary by loan and lender, so the calculator is a planning estimate rather than a lender quote.</p>

                <h3>2026 and 2027 conforming and FHA limits for one-unit homes</h3>
                <div className="overflow-x-auto">
                    <table>
                        <thead>
                            <tr><th scope="col">One-unit loan-limit benchmark</th><th scope="col">2026</th><th scope="col">2027</th></tr>
                        </thead>
                        <tbody>
                            <tr><th scope="row">FHFA conforming baseline</th><td>$832,750</td><td>$855,400</td></tr>
                            <tr><th scope="row">FHA floor in lower-cost areas</th><td>$541,287</td><td>$556,010</td></tr>
                            <tr><th scope="row">Standard high-cost ceiling, both programs</th><td>$1,249,125</td><td>$1,283,100</td></tr>
                        </tbody>
                    </table>
                </div>
                <p>
                    The applicable limit depends on property location, unit count and year. Some statutory areas have separate limits. For FHA forward mortgages, HUD applies the 2027 figures to case numbers assigned on or after January 1, 2027. Check the <a href="https://www.fhfa.gov/data/conforming-loan-limit">FHFA county tables</a> or <a href="https://entp.hud.gov/idapp/html/hicostlook.cfm">HUD loan-limit lookup</a>; neither establishes borrower eligibility.
                </p>

                <h3>Debt-to-income ratio: use it as a planning measure</h3>
                <p>
                    Debt-to-income ratio (DTI) compares recurring monthly debt with gross monthly income. Lenders and loan programs can use different underwriting thresholds. The current CFPB General Qualified Mortgage definition does <strong>not</strong> impose a universal 43% DTI cap; the former fixed 43% General QM limit was replaced with price-based thresholds. Treat common DTI percentages shown in planning tools as scenarios, not guaranteed approval standards.
                </p>
                <p>For a focused estimate, use the <Link href="/calculators/dti">Debt-to-Income Ratio Calculator</Link> or the <Link href="/calculators/affordability">Home Affordability Calculator</Link>.</p>

                <h3>PMI and cancellation</h3>
                <p>
                    Conventional private mortgage insurance may apply when the borrower has a smaller down payment. Under the federal Homeowners Protection Act, eligible borrowers can generally request cancellation when the principal balance is scheduled to reach 80% of the original value, subject to statutory conditions, and automatic termination generally occurs at 78% for covered loans when the borrower is current. FHA mortgage insurance follows different rules and should not be treated as conventional PMI.
                </p>

                <h3>How to compare mortgage options</h3>
                <ul>
                    <li><strong>30-year vs. 15-year:</strong> a longer term usually lowers the required monthly principal-and-interest payment but increases total interest if rate and loan amount are otherwise equal.</li>
                    <li><strong>Extra payments:</strong> additional principal can reduce total interest and shorten payoff time; verify your servicer&apos;s payment application rules.</li>
                    <li><strong>Discount points:</strong> compare the upfront cost with monthly savings and how long you expect to keep the loan.</li>
                    <li><strong>Refinancing:</strong> include closing costs and calculate a break-even period instead of comparing rates alone.</li>
                </ul>

                <h3>Compare the five-year cost of two Loan Estimates</h3>
                <p>The page 3 <em>In 5 years</em> comparison gives total scheduled principal, interest, mortgage insurance and loan costs, followed by principal paid. Subtract the second figure from the first. For example, $130,000 paid minus $25,000 in principal is $105,000 in borrowing costs; $127,000 paid minus $20,000 in principal is $107,000. The offer with less paid has the higher borrowing cost here because it pays down less principal.</p>
                <p>Use the same loan term, loan amount and lock period for a fair comparison. Check cash to close and the full monthly payment separately; the five-year borrowing cost is not a complete housing budget. See the <a href="https://www.consumerfinance.gov/owning-a-home/compare/compare-loan-estimates/">CFPB Loan Estimate comparison guide</a>.</p>
                <h3>Related mortgage calculators</h3>
                <p>
                    Continue with the <Link href="/calculators/refinance">Mortgage Refinance Calculator</Link>, <Link href="/calculators/amortization">Mortgage Amortization Calculator</Link>, <Link href="/calculators/closing-costs">Closing Cost Calculator</Link>, <Link href="/calculators/down-payment">Down Payment Calculator</Link> or <Link href="/calculators/fha-va-usda">FHA, VA &amp; USDA Loan Calculator</Link>.
                </p>

                <h3>Sources and limitations</h3>
                <p>
                    Year-specific limits are based on the FHFA county tables and HUD’s <a href="https://www.hud.gov/news/hud-no-25-145">2026</a> and <a href="https://www.hud.gov/news/hud-no-26-103">2027</a> releases. Mortgage consumer and ability-to-repay guidance is cross-checked against the Consumer Financial Protection Bureau. Figures are estimates for education and planning, not a Loan Estimate, approval decision or financial advice.
                </p>
            </div>
        </section>
    );
}
