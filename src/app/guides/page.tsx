import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, Globe, Home } from 'lucide-react';
import { ALL_GUIDES } from '@/lib/guides';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
    title: '2027 U.S. Mortgage, Homebuying & Personal Finance Guides',
    description: 'Step-by-step U.S. guides to homebuying, mortgages, credit and money planning, with 2027 FHFA, HUD and IRS figures, source notes and calculator links.',
    alternates: { canonical: 'https://usfinnexus.com/guides' },
    openGraph: {type:'website',title:'2027 U.S. Mortgage, Homebuying & Personal Finance Guides',description:'U.S. mortgage and homebuying guides with clear assumptions and source notes.',url:'https://usfinnexus.com/guides',images:['https://usfinnexus.com/icon-512.png']},
    twitter:{card:'summary_large_image',title:'2027 U.S. Mortgage, Homebuying & Personal Finance Guides',description:'Source-based U.S. mortgage and homebuying guidance.',images:['https://usfinnexus.com/icon-512.png']},
};

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
    'Mortgage': <Home className="w-4 h-4" />,
    'Education': <BookOpen className="w-4 h-4" />,
    'Cross-Border': <Globe className="w-4 h-4" />,
};

export default function GuidesPage() {
    return (
        <div className="fn-shell py-7 sm:py-9">
            <Breadcrumbs items={[{ name: 'Guides', item: '/guides' }]} />

            <header className="fn-inner-intro">
                <span className="fn-card-topic">
                    U.S. Financial Handbook
                </span>
                <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight" style={{ color: 'var(--color-text)' }}>
                    Mortgage, Tax &amp; Retirement Guides for 2027
                </h1>
                <p className="text-lg max-w-2xl" style={{ color: 'var(--color-text-muted)' }}>
                    Deep dives into complex financial topics, designed to give you clear explanations of U.S. home buying and mortgage decisions.
                </p>
            </header>

            <nav className="fn-card mb-6 p-5" aria-labelledby="homebuying-steps">
                <h2 id="homebuying-steps" className="mb-3 text-lg font-bold">Start at your stage of the purchase</h2>
                <ol className="grid gap-3 text-sm sm:grid-cols-3">
                    <li><strong>1. Prepare:</strong> <Link className="underline" href="/guides/first-time-homebuyer-guide">Start with the first-time buyer guide</Link> and <Link className="underline" href="/calculators/affordability">estimate your budget</Link>.</li>
                    <li><strong>2. Compare:</strong> <Link className="underline" href="/guides/15-vs-30-year-mortgage">Compare a 15-year and 30-year mortgage</Link> on the same loan amount.</li>
                    <li><strong>3. Close:</strong> <Link className="underline" href="/calculators/closing-costs">Estimate closing costs</Link> and compare your estimate with the lender’s figures.</li>
                </ol>
            </nav>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...ALL_GUIDES].sort((a,b) => Number(a.category === 'Compliance') - Number(b.category === 'Compliance')).map((guide) => (
                    <Link href={`/guides/${guide.slug}`} key={guide.slug} className="fn-card group flex flex-col h-full overflow-hidden">
                        <div className="p-6 flex flex-col flex-1">
                            <div className="flex items-center gap-2 mb-4">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-gray-100 text-xs font-medium" style={{ color: 'var(--color-text)' }}>
                                    {CATEGORY_ICONS[guide.category] || <BookOpen className="w-4 h-4" />}
                                    {guide.category}
                                </span>
                                <span className="text-xs font-medium" style={{ color: 'var(--color-text-muted)' }}>{guide.readTime}</span>
                            </div>
                            <h2 className="text-lg font-bold mb-3 leading-snug group-hover:text-blue-600 transition-colors" style={{ color: 'var(--color-text)' }}>
                                {guide.title}
                            </h2>
                            <p className="text-sm mb-4" style={{ color: 'var(--color-text-muted)' }}>
                                {guide.excerpt}
                            </p>
                            <div className="mt-auto pt-4 flex items-center text-sm font-semibold text-blue-600">
                                View Guide &rarr;
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            <div className="mt-16 card p-8 text-center bg-gray-50">
                <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--color-text)' }}>Compare the numbers for your own purchase</h2>
                <p className="mb-6 max-w-xl mx-auto" style={{ color: 'var(--color-text-muted)' }}>
                    Our guides provide the knowledge, but our tools provide the math. Use our 100% free premium calculators for mortgage, auto, and personal finance analysis.
                </p>
                <div className="flex justify-center">
                    <Link href="/calculators" className="fn-button fn-button-primary">
                        Launch All Calculators
                    </Link>
                </div>
            </div>
        </div>
    );
}
