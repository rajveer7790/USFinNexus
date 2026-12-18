import { DEFAULT_SOCIAL_IMAGE } from '@/lib/social-image';
import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { getAllBlogPosts } from '@/lib/blogs';
import BlogDirectory from '@/components/BlogDirectory';

export const metadata: Metadata = {
    title: '2027 U.S. Finance Blog: Mortgage, Tax & Retirement Guides',
    description: 'U.S. guides on mortgages, taxes, retirement and debt: 2027 loan limits ($855,400), 401(k) limits ($25,500), tax brackets, escrow and student loans.',
    alternates: { canonical: 'https://usfinnexus.com/blog' },
    openGraph: { title: '2027 U.S. Finance Blog: Mortgage, Tax & Retirement Guides', description: 'Free guides on mortgage rates, housing market trends, and personal finance for everyday Americans.', url: 'https://usfinnexus.com/blog', type: 'website', siteName: 'USFinNexus', images: [DEFAULT_SOCIAL_IMAGE],},
};

export default function BlogPage() {
    const POSTS = getAllBlogPosts();
    return (
        <div className="fn-shell fn-news-page py-5 sm:py-7">
            <Breadcrumbs items={[{ name: 'Blog', item: '/blog' }]} />
            <div className="fn-inner-intro">
                <span className="fn-card-topic">News &amp; guides</span>
                <h1 className="text-3xl sm:text-5xl font-black mb-4" style={{ color: 'var(--color-text)' }}>Personal Finance Blog: 2027 Rates, Limits &amp; Tax Changes</h1>
                <p className="text-base sm:text-xl max-w-3xl" style={{ color: 'var(--color-text-muted)' }}>
                    Practical U.S. guides on home buying, refinancing, taxes, retirement, and everyday money decisions.
                </p>
            </div>

            <section className="fn-news-utility mb-6 p-5 sm:p-7" aria-labelledby="planning-2027">
                <h2 id="planning-2027" className="text-2xl font-black mb-3">2027 U.S. Finance Guides</h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                    <li><Link href="/blog/federal-tax-brackets-standard-deduction-2027">2027 federal tax brackets and standard deduction</Link></li>
                    <li><Link href="/blog/social-security-payment-schedule-2027">2027 Social Security payment dates (SSI &amp; SSDI)</Link></li>
                    <li><Link href="/blog/401k-contribution-limits-2027">2027 401(k) contribution and catch-up limits</Link></li>
                    <li><Link href="/blog/2027-conforming-loan-limits">2027 conforming mortgage loan limits</Link></li>
                    <li><Link href="/blog/fha-loan-limits-2027">2027 FHA loan limits and case numbers</Link></li>
                    <li><Link href="/blog/reverse-mortgage-hecm-pros-cons-2026">2027 HECM limit and reverse mortgage basics</Link></li>
                    <li><Link href="/blog/missing-w2-or-1099-r-2027">Filing in 2027 with a missing or incorrect W-2 or 1099-R</Link></li>
                </ul>
            </section>
            <BlogDirectory posts={POSTS} />

            {/* SEO-rich calculator links */}
            <div className="fn-news-utility mt-10 p-5 sm:p-8 text-center">
                <h2 className="text-2xl font-black mb-4 text-navy-900">Run Your Own Numbers</h2>
                <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                    Test your own assumptions with free mortgage and housing calculators. No account required.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
                    {[
                        ['Mortgage Calculator', '/calculators/mortgage-calculator'],
                        ['Affordability Calc', '/calculators/affordability'],
                        ['Refinance Calc', '/calculators/refinance'],
                        ['Rent vs Buy', '/calculators/rent-vs-buy'],
                    ].map(([label, href]) => (
                        <Link key={href} href={href} className="fn-card font-bold py-3 px-3">
                            {label}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
