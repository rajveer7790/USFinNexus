import Link from 'next/link';

export default function AffordabilitySeoContentV2() {
    return (
        <section className="bg-white border-t border-gray-100 py-10 mt-6">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-lg prose-blue">
                <h2>How Much House Can I Afford?</h2>
                <p>A home affordability calculator estimates a price range from your gross income, recurring monthly debt, down payment, mortgage rate, loan term, property taxes and other housing costs. The result is a planning estimate rather than a lender preapproval.</p>

                <h3>What do the 28% and 43% scenarios mean?</h3>
                <p>USFinNexus shows a conservative scenario using 28% for housing and 36% for all debt, and a stretch scenario using 43% for all debt because these percentages are familiar planning references. They are <strong>not universal mortgage approval rules</strong>. The <a href="https://www.consumerfinance.gov/rules-policy/final-rules/qualified-mortgage-definition-under-truth-in-lending-act-regulation-z-general-qm-loan-definition/">CFPB General Qualified Mortgage rule</a> replaced the former fixed 43% DTI cap with price-based thresholds. Loan programs, automated underwriting and individual lenders may apply different DTI requirements.</p>

                <h3>What changes how much home you can afford?</h3>
                <ul>
                    <li><strong>Interest rate:</strong> at the same loan amount and term, a higher rate raises the required payment. At the same payment budget, it lowers the principal you can borrow.</li>
                    <li><strong>Down payment:</strong> a larger down payment reduces the amount financed and can change mortgage-insurance costs.</li>
                    <li><strong>Find the tighter budget:</strong> Compare 28% of gross monthly income with 36% of gross monthly income minus recurring non-housing debt. The smaller amount sets the conservative housing budget; if the smaller amount is zero or negative, the scenario has no room for a new payment.</li>
                    <li><strong>Property taxes and insurance:</strong> these can materially change the monthly housing budget even when principal and interest are unchanged.</li>
                    <li><strong>Existing debts:</strong> required monthly obligations reduce the room available in a total-debt scenario.</li>
                    <li><strong>Loan program:</strong> conventional, FHA, VA and USDA underwriting rules differ.</li>
                </ul>

                <h3>2026 and 2027 loan-limit context</h3>
                <p>For 2026, the FHFA baseline conforming limit for a one-unit property in most U.S. counties is $832,750. HUD&apos;s 2026 FHA one-unit national floor is $541,287. For 2027 the corresponding figures are $855,400 and $556,010. The <a href="https://www.fhfa.gov/data/conforming-loan-limit">FHFA county tables</a> and <a href="https://www.hud.gov/news/hud-no-26-103">HUD’s 2027 guidance</a> give program context, not individual eligibility.</p>

                <h3>Worked example: turning income into a monthly housing ceiling</h3>
                <p>Suppose gross household income is $6,000 a month and required non-housing debt payments are $500. Under the page’s illustrative 28% housing and 36% total-debt scenarios, the housing-only cap is $1,680 and the total-debt calculation leaves $1,660 for housing. The lower figure is the $1,660 planning ceiling for the full monthly housing bill.</p>
                <div className="overflow-x-auto"><table><caption>Illustrative 28/36 calculation for $6,000 gross monthly income</caption><thead><tr><th scope="col">Step</th><th scope="col">Calculation</th><th scope="col">Monthly amount</th></tr></thead><tbody><tr><th scope="row">Housing-only reference</th><td>$6,000 × 28%</td><td>$1,680</td></tr><tr><th scope="row">Total-debt reference</th><td>$6,000 × 36%</td><td>$2,160</td></tr><tr><th scope="row">Room after existing debt</th><td>$2,160 − $500</td><td>$1,660</td></tr><tr><th scope="row">Illustrative housing ceiling</th><td>Lower of $1,680 and $1,660</td><td>$1,660</td></tr></tbody></table></div>
                <p>That $1,660 must cover the modeled housing costs, including principal, interest, property tax, homeowners insurance, mortgage insurance when applicable, and HOA dues. It is not a lender rule or an approval promise. A lender’s underwriting may include its own qualifying income, debts, reserves, residual income and program requirements.</p>
                <h3>Affordability is different from maximum approval</h3>
                <p>A lender can potentially approve a payment that is uncomfortable for your household budget. Consider emergency savings, maintenance, utilities, childcare, transportation, retirement contributions and other goals that are not captured by a simple mortgage DTI calculation.</p>

                <h3>How much of your savings can you use for a down payment?</h3>
                <p>Cash available is a separate limit from the monthly payment your income can support. If you have $100,000 saved, expect $12,000 in costs you will pay at closing other than the down payment, and want $18,000 left for emergencies, at most $70,000 is available for the down payment before any additional moving or repair costs. Use the lower of your cash-based and monthly-payment budgets, then update the estimate when you receive a Loan Estimate. See the <a href="https://www.consumerfinance.gov/owning-a-home/prepare/determine-your-down-payment/">CFPB guide to estimating your down payment</a>.</p>
                <h3>Related calculators</h3>
                <p>Estimate the payment on a specific property with the <Link href="/calculators/mortgage-calculator">Mortgage Calculator</Link>, examine recurring debt with the <Link href="/calculators/dti">Debt-to-Income Ratio Calculator</Link>, or compare loan structures with the <Link href="/calculators/fha-va-usda">FHA, VA &amp; USDA Loan Calculator</Link>.</p>

                <h3>Source note</h3>
                <p>Loan-limit figures are based on FHFA and HUD publications. The description of General Qualified Mortgage DTI treatment is based on the CFPB rule that replaced the former fixed 43% DTI threshold with price-based thresholds.</p>
            </div>
        </section>
    );
}
