import fs from 'fs';
import path from 'path';
import { BLOG_ALIASES } from '@/lib/canonical-routes';
import { blogCategory, blogExcerpt, blogImage, blogTitle } from '@/lib/blog-editorial';
import { editorialTopic, editorialFamily, meaningfulTerms, CURATED_RELATED } from '@/lib/editorial-topics';

export interface BlogPostEntry {
    slug: string;
    title: string;
    category: string;
    readTime: string;
    image: string;
    date: string;
    excerpt?: string;
    dateISO?: string;
}
export const CANONICALIZED_ALIASES = BLOG_ALIASES;
let cachedPosts: BlogPostEntry[] | null = null;
/** Posts whose page renders ContextualInternalLinks, directly or through ReviewedGuide. */
const linkSources = new Set<string>();

export function getAllBlogPosts(): BlogPostEntry[] {
    if (cachedPosts) return cachedPosts;
    const dir = path.join(process.cwd(), 'src', 'app', 'blog');
    const posts: BlogPostEntry[] = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (!entry.isDirectory() || BLOG_ALIASES.has(entry.name)) continue;
        const file = path.join(dir, entry.name, 'page.tsx');
        if (!fs.existsSync(file)) continue;
        const content = fs.readFileSync(file, 'utf8');
        const slug = entry.name;
        if (/ContextualInternalLinks|ReviewedGuide/.test(content)) linkSources.add(slug);
        const category = blogCategory(slug);
        const dateISO = content.match(/(?:datePublished|published)=["'](\d{4}-\d{2}-\d{2})["']/)?.[1] || '';
        const date = dateISO ? new Date(dateISO + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }) : 'Undated guide';
        const prose = [...content.matchAll(/<(?:p|li|h[1-3])\b[^>]*>([\s\S]*?)<\/(?:p|li|h[1-3])>/g)].map(m => m[1].replace(/<[^>]+>/g, ' ')).join(' ');
        const minutes = Math.max(2, Math.ceil(prose.trim().split(/\s+/).length / 220));
        posts.push({ slug, title: blogTitle(content, slug), category, date, dateISO, readTime: minutes + ' min', image: blogImage(content, slug, category), excerpt: blogExcerpt(content) });
    }
    cachedPosts = posts.sort((a,b) => (b.dateISO || '').localeCompare(a.dateISO || '') || a.title.localeCompare(b.title));
    return cachedPosts;
}

export function getRelatedBlogPosts(currentSlug: string, count = 4, category?: string): BlogPostEntry[] {
    const all = getAllBlogPosts();
    const current = all.find(p => p.slug === currentSlug);
    const terms = meaningfulTerms(currentSlug);
    const topic = editorialTopic(currentSlug);
    return all.filter(p => p.slug !== currentSlug).map(post => ({
        post,
        score: (CURATED_RELATED[currentSlug]?.includes(post.slug) ? 100 - CURATED_RELATED[currentSlug].indexOf(post.slug) : 0)
            + (editorialTopic(post.slug) === topic ? 40 : editorialFamily(editorialTopic(post.slug)) === editorialFamily(topic) ? 8 : 0)
            + [...meaningfulTerms(post.slug)].filter(t => terms.has(t)).length * 3
            + (post.category === (category || current?.category) ? 1 : 0),
    })).filter(x => x.score >= 8).sort((a,b) => b.score-a.score || (b.post.dateISO || '').localeCompare(a.post.dateISO || '') || a.post.slug.localeCompare(b.post.slug)).slice(0,count).map(x=>x.post);
}

/**
 * Shares every post on a topic between the pages that show related links, so each
 * one keeps an internal link from its own topic after it leaves the latest guides.
 */
export function getTopicRotation(currentSlug: string): BlogPostEntry[] {
    const posts = getAllBlogPosts();
    if (!linkSources.has(currentSlug)) return [];
    // Crypto has a single guide, so it shares the tax topic here.
    const rotationTopic = (slug: string) => editorialTopic(slug).replace('crypto', 'tax');
    const topic = rotationTopic(currentSlug);
    const targets = posts.filter(p => rotationTopic(p.slug) === topic).sort((a, b) => a.slug.localeCompare(b.slug));
    const sources = targets.filter(p => linkSources.has(p.slug));
    const each = Math.max(2, Math.ceil(targets.length / sources.length));
    const slots = (index: number) => Array.from({ length: each }, (_, i) => targets[(index * each + i) % targets.length]);
    const own = sources.findIndex(p => p.slug === currentSlug);
    const previous = (own + sources.length - 1) % sources.length;
    const picks = slots(own);
    // A page cannot link to itself, so the next page takes over that slot.
    if (slots(previous).some(p => p.slug === sources[previous].slug)) picks.push(sources[previous]);
    return [...new Map(picks.filter(p => p.slug !== currentSlug).map(p => [p.slug, p])).values()];
}
