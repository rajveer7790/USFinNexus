'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { INDEX_SPOTLIGHT } from '@/lib/index-spotlight';

/**
 * Topic-matched links from pages Google already shows to in-depth guides that
 * still need discovery. The pathname is resolved at build time in the static
 * export, so the links are in each page's HTML.
 */
export default function GuideSpotlight({ titles }: { titles: Record<string, string> }) {
    const path = usePathname().replace(/\/$/, '');
    const links = (INDEX_SPOTLIGHT[path] ?? []).filter(href => href !== path && titles[href]);
    if (links.length === 0) return null;

    return (
        <section className="not-prose mx-auto mt-8 max-w-4xl rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5" aria-labelledby="guide-spotlight-heading" data-nosnippet="true">
            <h2 id="guide-spotlight-heading" className="text-lg font-black text-slate-900">In-depth guides on this topic</h2>
            <ul className="mt-3 space-y-2">
                {links.map(href => <li key={href}><Link prefetch={false} className="text-sm font-semibold text-blue-700 hover:underline" href={href}>{titles[href]}</Link></li>)}
            </ul>
        </section>
    );
}
