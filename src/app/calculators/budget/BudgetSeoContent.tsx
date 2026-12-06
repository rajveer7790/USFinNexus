import Link from 'next/link';

export default function BudgetSeoContent() {
    return <section className="prose prose-lg prose-blue mx-auto mt-10 max-w-4xl px-4">
        <h2>Use 50/30/20 as a starting budget</h2>
        <p>Start with monthly take-home pay. The calculator compares your actual spending with three targets: about 50% for needs, 30% for wants, and 20% for savings and extra debt payments. It is a planning guideline, not a requirement or a guarantee.</p>
        <h3>Example: $3,600 in take-home pay</h3>
        <p>The starting targets are $1,800 in needs, $1,080 in wants and $720 for savings or extra debt payments. If your essential bills and required debt payments total $2,160 instead, the three targets cannot all hold. One feasible 60/25/15 split is $2,160, $900 and $540; pick numbers that actually cover your obligations.</p>
        <h3>Check your cash flow before settling on percentages</h3>
        <ol><li>Use actual take-home deposits and include essentials and required minimum payments once.</li>
        <li>Divide irregular costs by the months until due, and set money aside before scheduling extra debt or savings transfers.</li>
        <li>Mark paydays and due dates on a calendar. A monthly surplus can still leave a shortfall before the next payday.</li></ol>
        <p>Use the <a href="https://files.consumerfinance.gov/f/documents/cfpb_worksheet_my-spending-rule-to-live-by.pdf">CFPB spending-rule worksheet</a> to set a realistic split and the <Link href="/calculators/debt-payoff">debt payoff calculator</Link> to test a sustainable extra payment.</p>
    </section>;
}
