import { DEFAULT_SOCIAL_IMAGE } from '@/lib/social-image';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Shield } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
    title: 'Disclaimer — Calculator Results Are Estimates Only',
    description: 'Important disclaimer: USFinNexus calculator results are estimates for educational purposes only and do not constitute financial, mortgage, tax, or legal advice.',

    alternates: { canonical: 'https://usfinnexus.com/disclaimer' },
    openGraph: {
        type: 'website',
        url: 'https://usfinnexus.com/disclaimer',
        title: 'Disclaimer',
        description: 'Calculator results are estimates only. Not financial, mortgage, tax, or legal advice.',
    images: [DEFAULT_SOCIAL_IMAGE],},
    twitter: {
        card: 'summary',
        title: 'Disclaimer',
        description: 'Calculator results are estimates only — not financial advice.',
    },
};

export default function DisclaimerPage() {
    return (
        <div className="max-w-3xl mx-auto px-4 py-7 sm:py-9">
            <Breadcrumbs items={[{ name: 'Disclaimer', item: '/disclaimer' }]} />
            <div className="flex items-center gap-3 mb-2">
                <Shield style={{ color: '#f59e0b' }} size={28} />
                <h1 className="text-3xl font-black" style={{ color: 'var(--color-text)' }}>Disclaimer</h1>
            </div>
            <p className="text-sm mb-8" style={{ color: 'var(--color-text-muted)' }}>Last updated: December 6, 2026</p>

            <div className="disclaimer-banner mb-8 text-sm p-5">
                <strong>IMPORTANT: All calculations are for estimation and educational purposes only. They do not constitute financial, mortgage, tax, legal, or investment advice.</strong>
            </div>

            <div className="space-y-6">
                {[
                    ['Estimation Only', 'The calculations and information provided on USFinNexus.com are based on the inputs you provide and standard mathematical formulas. They are intended for general informational purposes only.'],
                    ['Not Financial Advice', 'Nothing on USFinNexus.com constitutes financial advice, mortgage advice, legal advice, tax advice, or investment advice. Results should not be relied upon as the sole basis for any financial decision.'],
                    ['Actual Results Will Vary', 'Actual mortgage payments, interest rates, property taxes, homeowners insurance premiums, PMI costs, and all other financial figures will differ based on your specific situation, lender requirements, local tax assessments, insurance market conditions, and many other factors.'],
                    ['Consult a Professional', 'Before making any financial decision - including purchasing a home, refinancing a mortgage, or taking out any loan - you should consult with a licensed financial advisor, mortgage professional, CPA, or attorney.'],
                    ['Loan Limit Data Sources', 'Check the applicable year and source on each page. FHFA publishes conforming limits and HUD publishes FHA limits. VA entitlement and lender rules do not establish a universal cap for every VA borrower. Use the property’s tax bill and actual insurance quote in place of scenario defaults.'],
                    ['No Warranty', 'USFinNexus.com makes no warranty, express or implied, regarding the accuracy, completeness, reliability, or suitability of the information provided. We expressly disclaim any liability for errors or omissions.'],
                    ['Approval Not Guaranteed', 'Calculator results showing a home price you can "afford" do not guarantee mortgage approval. Approval is subject to lender underwriting criteria including credit score, income verification, employment history, debt obligations, appraisal, and other factors.'],
                ].map(([title, body]) => (
                    <section key={String(title)}>
                        <h2 className="text-base font-bold mb-2" style={{ color: 'var(--color-text)' }}>{title}</h2>
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>{body}</p>
                    </section>
                ))}
                <p>See our <Link href="/methodology">formula and source notes</Link> or read the <Link href="/terms">USFinNexus terms of use</Link>.</p>
            </div>
            <div className="mt-8 pt-6 border-t" style={{ borderColor: 'var(--color-border)' }}>
                <Link href="/" className="text-sm font-semibold" style={{ color: '#00C853' }}>← Back to Calculators</Link>
            </div>
        </div>
    );
}
