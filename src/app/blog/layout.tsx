import ReadingFrame from '@/components/ReadingFrame';
import LatestGuides, { type LatestGuide } from '@/components/LatestGuides';
import { getAllBlogPosts } from '@/lib/blogs';
import { editorialTopic } from '@/lib/editorial-topics';
import GuideSpotlight from '@/components/GuideSpotlight';
import { spotlightTitles } from '@/lib/index-spotlight-titles';

const DAY = 86400000;

// Posts from the 30 days before the newest one, newest first.
function recentPosts(): LatestGuide[] {
    const posts = getAllBlogPosts().filter(post => post.dateISO);
    const newest = Date.parse(posts[0]?.dateISO ?? '');
    return posts
        .filter(post => newest - Date.parse(post.dateISO!) <= 30 * DAY)
        .slice(0, 40)
        .map(post => ({ slug: post.slug, title: post.title, date: post.date, topic: editorialTopic(post.slug) }));
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return <ReadingFrame>{children}<GuideSpotlight titles={spotlightTitles()} /><LatestGuides posts={recentPosts()} /></ReadingFrame>;
}
