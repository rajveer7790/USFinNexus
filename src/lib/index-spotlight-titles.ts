import { getAllBlogPosts } from '@/lib/blogs';
import { INDEX_SPOTLIGHT, SPOTLIGHT_TITLES } from '@/lib/index-spotlight';

// Build-time titles for every spotlight target, so the client block ships only these.
export function spotlightTitles(): Record<string, string> {
    const blog = new Map(getAllBlogPosts().map(post => [`/blog/${post.slug}`, post.title]));
    const titles: Record<string, string> = {};
    for (const href of new Set(Object.values(INDEX_SPOTLIGHT).flat())) {
        const title = SPOTLIGHT_TITLES[href] ?? blog.get(href);
        if (title) titles[href] = title;
    }
    return titles;
}
