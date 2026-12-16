import Link from 'next/link';
import ContextualInternalLinks from '@/components/ContextualInternalLinks';
import ArticleSchema from '@/components/ArticleSchema';

const guides = {
  'selling-house-with-mortgage': {
    title: 'Selling a House With a Mortgage: Payoff, Equity and Closing',
    intro: 'Yes, you can sell a house before the mortgage is paid off. The closing agent generally uses sale proceeds to pay the lender’s payoff amount, then applies other closing charges before any remaining net proceeds are delivered to the seller.',
    sections: [
      ['Request a payoff statement', 'A payoff statement is not the same as the balance on a monthly statement. It can include interest through a stated date, fees and instructions for sending funds. Request it through the servicer and allow for the closing date.'],
      ['Estimate net proceeds', 'Start with the expected sale price, subtract mortgage and lien payoffs, agent compensation if applicable, seller concessions, taxes, title or escrow charges and other closing costs. The remainder is estimated seller proceeds.'],
      ['What if the mortgage is larger than the sale proceeds?', 'Negative equity means the sale proceeds may not cover the mortgage and selling costs. The seller may need cash at closing or lender approval for another resolution, such as a short sale. Do not sign a contract assuming the lender must release its lien.'],
      ['Can the buyer take over the mortgage?', 'Most conventional loans are not freely transferable. Some FHA, VA or USDA loans may be assumable subject to program and lender approval. A due-on-sale clause and release of the original borrower’s liability require careful review.'],
      ['Coordinate the closing payoff', 'Give the closing professional the servicer’s payoff instructions and verify the payoff date before signing. Ask how property taxes, prepaid interest, escrow balances, repair credits and subordinate liens will appear on the settlement statement. Compare the final seller-proceeds figure with your estimate and ask about any shortfall before closing day. A payoff quote can expire. If closing slips, ask for a refreshed written payoff through the revised date or ask the servicer whether it permits a stated per-day interest adjustment. Have the closing professional reconcile the updated amount, not just the balance on your statement.'],
    ],
    worked: 'Worked example: with a $425,000 sale price, a $282,000 mortgage payoff, $21,250 in a 5% selling-cost allowance, and $4,750 of other closing charges, the estimated proceeds are $117,000 before any additional liens, concessions or tax adjustments. Request a written payoff and settlement statement before relying on this estimate.',
    sources: [['https://www.consumerfinance.gov/owning-a-home/prepare/sell-your-home/', 'CFPB, selling a home'], ['https://www.irs.gov/taxtopics/tc701', 'IRS, sale of home tax topic']],
    faqs: [
      ['Can I sell my house if I still owe on the mortgage?', 'Usually yes. The mortgage and other liens are normally paid from closing funds so the liens can be released.'],
      ['Can I sell before two years?', 'You can sell earlier, but transaction costs, loan terms and tax treatment may affect the result. The federal principal-residence gain exclusion has ownership and use tests; consult current IRS guidance or a tax professional.'],
      ['What happens to escrow?', 'The servicer typically performs an escrow analysis after payoff and returns an eligible surplus separately; confirm timing and mailing details with the servicer.'],
    ],
    links: [['/calculators/mortgage-payoff', 'Mortgage payoff calculator'], ['/calculators/closing-costs', 'Closing-cost calculator'], ['/calculators/rent-vs-buy', 'Rent-versus-buy calculator']],
  },
  'pay-mortgage-with-credit-card': {
    title: 'Can You Pay a Mortgage With a Credit Card?',
    intro: 'Most mortgage servicers do not accept a credit card directly. A third-party workaround can add service fees, cash-advance treatment, interest, debt and payment-processing risk. Rewards rarely justify those costs without a carefully verified, fee-free path.',
    sections: [
      ['Why direct card payments are uncommon', 'Card acceptance can create interchange costs and chargeback risk for a large secured-debt payment. Servicers commonly support bank transfer, ACH, check or other methods listed in the account portal.'],
      ['Third-party payment services', 'A service may charge the card and send funds to the servicer, but fees can exceed the value of rewards. Confirm that the transaction will post as a purchase, that the lender will receive funds before the deadline and that the service is legitimate.'],
      ['Cash advances and convenience checks', 'Cash advances can begin accruing interest immediately and may carry a separate fee and lower limit. Convenience checks may receive cash-advance treatment under the card agreement.'],
      ['If the goal is avoiding a missed payment', 'Contact the mortgage servicer before the due date and ask about available options. Adding high-cost card debt can make a temporary cash-flow problem worse and does not change the mortgage obligation.'],
      ['Verify posting and dispute procedures', 'If a payment service is permitted, confirm the mortgage account number, cutoff time, delivery date and confirmation process. Keep the receipt until the servicer shows the payment as posted. A card charge can appear complete while the mortgage remains unpaid. Ask the servicer how late fees, returned payments and payment reversals are handled, and never share online-banking credentials with an unverified intermediary.'],
    ],
    worked: 'Worked example: a $2,000 mortgage payment routed through a service charging 2.9% costs $58 before any card interest. A 2% reward is $40, leaving an $18 fee shortfall before financing costs. This assumes the card awards rewards on the $2,000 payment amount only. If the issuer classifies it as a cash advance, assume no purchase rewards unless the card terms say otherwise, and price the advance fee and interest from the relevant date. Do not assume the card purchase grace period applies.',
    sources: [['https://www.consumerfinance.gov/ask-cfpb/what-is-a-cash-advance-en-1157/', 'CFPB, cash advances'], ['https://www.consumerfinance.gov/consumer-tools/mortgages/', 'CFPB, mortgage resources']],
    faqs: [
      ['Can I earn points by paying my mortgage?', 'Only if the payment route is permitted and the reward value exceeds every fee and financing cost. Verify the card and service terms before acting.'],
      ['Does paying by card count as extra principal?', 'Not automatically. The servicer controls payment application. Use its principal-only instructions for an extra payment.'],
      ['Can I use a balance transfer?', 'A balance-transfer offer generally cannot be sent directly as a mortgage payment, and checks or deposited proceeds may have fees and promotional-rate conditions.'],
    ],
    links: [['/calculators/mortgage-payoff', 'Mortgage payoff calculator'], ['/calculators/credit-card', 'Credit-card payoff calculator'], ['/blog/how-does-mortgage-escrow-work', 'Mortgage escrow guide']],
  },
  'second-mortgage-guide': {
    title: 'How to Get a Second Mortgage: HELOC vs Home Equity Loan',
    intro: 'A second mortgage is debt secured by a home while another mortgage usually remains in first position. Common forms are a fixed home equity loan and a revolving HELOC. Approval depends on equity, combined loan-to-value, income, debts, credit and lender rules.',
    sections: [
      ['Calculate available equity', 'Multiply the supported property value by the lender’s maximum combined loan-to-value, then subtract existing mortgage and relevant lien balances. Do not multiply the remaining equity by the CLTV cap. Ask how the lender counts other credit lines and which valuation it uses.'],
      ['HELOC versus home equity loan', 'A HELOC usually permits draws up to a limit and often has a variable rate. A home equity loan usually provides a lump sum with a fixed payment. Compare draw rules, rate structure, fees and repayment timing.'],
      ['Application and closing', 'Expect income, asset, debt and property documentation. The lender may obtain a valuation, review title and disclose loan costs. Federal rescission rights can apply to certain principal-residence transactions.'],
      ['Risks and alternatives', 'Because the home secures the debt, default can put the property at risk. Compare an unsecured loan, cash-out refinance, savings or a smaller project before converting other spending into home-secured debt.'],
      ['Compare the payment after the draw period', 'A HELOC payment can change when the draw period ends and repayment begins. Ask for the assumed rate, minimum payment formula, draw expiration, repayment term, annual fee, early-closure fee and fixed-rate conversion terms. For a home equity loan, compare the fixed payment and total of payments with the project’s useful life. Include a reserve for rate increases or repairs before using home equity. Ask for a sample statement at the highest rate permitted under the contract and confirm whether principal is due as a lump sum or in installments.'],
    ],
    worked: 'Worked example: if a home is valued at $400,000, the first mortgage is $250,000 and a lender allows 80% combined loan-to-value, the illustrative ceiling is $320,000, leaving up to $70,000 before underwriting, fees and the lender’s own limits. The usable amount can be lower after an appraisal or income review.',
    sources: [['https://www.consumerfinance.gov/ask-cfpb/what-is-a-home-equity-loan-en-1001/', 'CFPB, home equity loans'], ['https://www.consumerfinance.gov/ask-cfpb/what-is-a-home-equity-line-of-credit-en-100/', 'CFPB, HELOCs']],
    faqs: [
      ['Can I get a second mortgage with bad credit?', 'Standards vary, but weaker credit can reduce approval odds or raise cost. Equity alone does not guarantee approval.'],
      ['How much can I borrow?', 'The result depends on lender CLTV limits, supported property value, existing balances, repayment ability and program rules.'],
      ['Can I refinance a first mortgage while keeping a HELOC?', 'Possibly, but the HELOC lender may need to subordinate its lien. Approval is not automatic and timing matters.'],
    ],
    links: [['/calculators/heloc', 'HELOC calculator'], ['/calculators/refinance', 'Refinance calculator'], ['/blog/heloc-vs-home-equity-loan-2026', 'HELOC comparison']],
  },
  'mortgage-broker-fees': {
    title: 'How Much Does a Mortgage Broker Cost?',
    intro: 'Mortgage-broker compensation can be paid by the borrower or lender and is disclosed in the loan transaction. The practical comparison is the complete loan offer—rate, points, lender credits, broker compensation, third-party charges and total cost—not one fee in isolation.',
    sections: [
      ['Borrower-paid and lender-paid compensation', 'The payment source can change the visible upfront charges and rate economics. Ask how the broker is compensated and compare standardized Loan Estimates for the same loan structure and lock timing.'],
      ['Compare annual percentage rate carefully', 'APR can help compare certain credit costs, but it does not replace reviewing cash to close, rate, monthly payment, loan term, prepayment features and how long you expect to keep the loan.'],
      ['Questions to ask', 'Ask which lenders were considered, whether compensation changes across options, what services are included, which fees are refundable and when the rate can be locked. Verify licensing through official channels.'],
      ['When the Loan Estimate is due', 'For a covered loan, the creditor generally delivers or mails the Loan Estimate within three business days after receiving the six pieces of application information. If the property address or another item is missing, the clock may not have started. Ask the broker when the complete application was received and who will send the estimate.'],
      ['Avoid a false “free” claim', 'A no-upfront-fee offer may use lender-paid compensation or a higher rate. That can still be reasonable, but the cost is not necessarily zero over the time you keep the loan.'],
      ['Read the Loan Estimate line by line', 'Compare the same loan amount, term, occupancy, points and lock period across offers. Review origination charges, lender credits, services the borrower can and cannot shop for, cash to close and the projected five-year cost. Ask the broker to explain any changed fee or rate before you proceed. A written Loan Estimate gives you a clearer comparison than a verbal quote or an advertised rate.'],
    ],
    worked: 'Worked comparison: On the same $300,000 loan over 30 years, Offer A at 6.75% costs $1,945.79 a month in principal and interest. Offer B at 6.99% costs $1,993.89. If A costs exactly $3,000 more upfront after all fees and credits, the $48.10 monthly difference recovers that cost after 63 scheduled payments. Compare page 2 of both Loan Estimates, including Section A origination charges and lender credits. No listed broker fee alone does not establish a $3,000 difference.',
    sources: [['https://www.consumerfinance.gov/ask-cfpb/what-is-a-loan-estimate-en-1995/', 'CFPB, Loan Estimate'], ['https://www.consumerfinance.gov/ask-cfpb/what-is-a-mortgage-broker-en-1949/', 'CFPB, mortgage brokers'], ['https://www.consumerfinance.gov/compliance/compliance-resources/mortgage-resources/tila-respa-integrated-disclosures/tila-respa-integrated-disclosure-faqs/', 'CFPB, Loan Estimate timing under TRID']],
    faqs: [
      ['Is a mortgage broker cheaper than a bank?', 'Sometimes, but there is no universal winner. Compare written offers for the same product on the same day.'],
      ['Can broker fees be negotiated?', 'Some costs may vary, while legal and compensation rules apply. Ask for options and review the disclosures rather than assuming every charge is negotiable.'],
      ['Do brokers guarantee approval?', 'No. The lender makes the credit decision under its underwriting and program rules.'],
    ],
    links: [['/calculators/mortgage-calculator', 'Mortgage calculator'], ['/calculators/closing-costs', 'Closing-cost calculator'], ['/blog/lender-quote-vs-online-calculator', 'Lender quote comparison']],
  },
} as const;

export type MortgageSupportGuideSlug = keyof typeof guides;

// Keep meta descriptions within ~160 characters by cutting the intro at a sentence or word boundary.
function metaDescription(intro: string, max = 160) {
  if (intro.length <= max) return intro;
  const sentences = intro.match(/[^.!?]+[.!?]+/g) ?? [];
  let out = '';
  for (const sentence of sentences) {
    if ((out + sentence).trim().length > max) break;
    out += sentence;
  }
  if (out.trim().length >= 70) return out.trim();
  const cut = intro.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '') + '…';
}

export function supportGuideMetadata(slug: MortgageSupportGuideSlug) {
  const guide = { ...guides[slug], intro: metaDescription(guides[slug].intro) };
  const url = `https://usfinnexus.com/blog/${slug}`;
  return { title: guide.title, description: guide.intro, alternates: { canonical: url }, openGraph: { type: 'article' as const, title: guide.title, description: guide.intro, url, siteName: 'USFinNexus', publishedTime: '2026-08-09', modifiedTime: '2026-08-09', images: [{ url: 'https://usfinnexus.com/images/home-hero-v2.png', width: 1200, height: 630, alt: `${guide.title} — USFinNexus` }] }, twitter: { card: 'summary_large_image' as const, title: guide.title, description: guide.intro, images: ['https://usfinnexus.com/images/home-hero-v2.png'] } };
}

export default function MortgageSupportGuide({ slug }: { slug: MortgageSupportGuideSlug }) {
  const guide = guides[slug];
  const url = `https://usfinnexus.com/blog/${slug}`;
  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <ArticleSchema title={guide.title} description={guide.intro} url={url} datePublished="2026-08-09" dateModified="2026-11-29" authorName="USFinNexus Editorial Team" image="https://usfinnexus.com/images/home-hero-v2.png" keywords={[slug, 'mortgage guide', 'USFinNexus']} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: guide.faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }) }} />
      <article className="prose prose-slate max-w-none">
        <p className="text-sm text-slate-500">Reviewed August 9, 2026 · Educational planning guide</p>
        <h1>{guide.title}</h1>
        <p className="lead"><strong>Quick answer:</strong> {guide.intro}</p>
        {guide.sections.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
        <section><h2>Worked planning example</h2><p>{guide.worked}</p></section>
        <h2>Frequently asked questions</h2>
        {guide.faqs.map(([question, answer]) => <section key={question}><h3>{question}</h3><p>{answer}</p></section>)}
        <h2>Use the related tools</h2>
        <ul>{guide.links.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
        <ContextualInternalLinks currentSlug={slug} showBlogs showCalculators={false} />
        <section className="mt-8 border-t border-slate-200 pt-5 not-prose">
          <h2 className="text-xl font-bold mb-3">Sources and further reading</h2>
          <ul className="list-disc pl-6 space-y-2 text-sm">
            {guide.sources.map(([href, label]) => <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>)}
          </ul>
        </section>
        <p className="text-sm">This guide provides general education, not personalized lending, legal, tax or investment advice. Confirm current terms with the lender, servicer, closing professional or appropriate adviser.</p>
      </article>
    </main>
  );
}
