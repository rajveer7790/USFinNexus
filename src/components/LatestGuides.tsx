'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { editorialTopic } from '@/lib/editorial-topics';

export interface LatestGuide {
    slug: string;
    title: string;
    date: string;
    topic: string;
}

/**
 * Links every blog article to the newest posts, same topic first, so a new post
 * gets internal links from across the site as soon as it is published. The list
 * is chosen from the pathname, which static export resolves at build time, so the
 * links are in each page's HTML.
 */
export default function LatestGuides({ posts, count = 4 }: { posts: LatestGuide[]; count?: number }) {
    const parts = usePathname().split('/').filter(Boolean);
    if (parts[0] !== 'blog' || parts.length !== 2) return null;
    const slug = parts[1];
    const topic = editorialTopic(slug);
    const others = posts.filter(post => post.slug !== slug);
    // Two newest posts on the same topic, then rotate through every recent post by a
    // hash of the slug, so each new post is linked from many pages, not only the newest.
    const picks = others.filter(post => post.topic === topic).slice(0, 2);
    const pool = others.filter(post => !picks.includes(post));
    let hash = 0;
    for (const ch of slug) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
    for (let i = 0; picks.length < count && i < pool.length; i++) picks.push(pool[(hash + i) % pool.length]);
    if (picks.length === 0) return null;

    return (
        <section className="not-prose mx-auto mt-8 mb-10 max-w-4xl rounded-2xl border border-slate-200 bg-white p-4 sm:p-5" aria-labelledby="latest-guides-heading" data-nosnippet="true">
            <h2 id="latest-guides-heading" className="text-lg font-black text-slate-900">Latest guides from USFinNexus</h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {picks.map(post => (
                    <li key={post.slug}>
                        <Link prefetch={false} className="text-sm font-semibold text-blue-700 hover:underline" href={`/blog/${post.slug}`}>{post.title}</Link>
                        <span className="block text-xs text-slate-500">{post.date}</span>
                    </li>
                ))}
            </ul>
            <p className="mt-3 text-sm"><Link prefetch={false} className="font-semibold text-blue-700 hover:underline" href="/blog">See all news and guides</Link></p>
        </section>
    );
}
