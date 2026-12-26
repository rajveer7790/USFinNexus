// Internal-link audit using the real related-link logic. Fails if any blog page lacks the auto-link
// block, or any blog has fewer than MIN_INCOMING automatic incoming links. Run: node scripts/audit-internal-links.mjs
import { build } from 'esbuild';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { pathToFileURL } from 'url';

const MIN_INCOMING = Number(process.env.MIN_INCOMING ?? 1);
const out = path.join(os.tmpdir(), `audit-links-${process.pid}.mjs`);
const entry = path.join(os.tmpdir(), `audit-entry-${process.pid}.ts`);
fs.writeFileSync(entry, `export { getAllBlogPosts, getRelatedBlogPosts, getTopicRotation } from '${process.cwd().replace(/\\/g, '/')}/src/lib/blogs';`);
await build({ entryPoints: [entry], bundle: true, platform: 'node', format: 'esm', outfile: out, alias: { '@': path.join(process.cwd(), 'src') }, logLevel: 'silent', external: ['fs', 'path'] });
const { getAllBlogPosts, getRelatedBlogPosts, getTopicRotation } = await import(pathToFileURL(out).href);

const posts = getAllBlogPosts();
const incoming = new Map(posts.map(p => [p.slug, new Set()]));
const WRAPPERS = /ContextualInternalLinks|ReviewedGuide|MortgageSupportGuide|StoryPage/;
const noBlock = [];
for (const p of posts) {
    const src = fs.readFileSync(path.join('src', 'app', 'blog', p.slug, 'page.tsx'), 'utf8');
    if (!WRAPPERS.test(src)) { noBlock.push(p.slug); continue; }
    const links = [...getRelatedBlogPosts(p.slug, 3), ...getTopicRotation(p.slug)];
    for (const l of links) incoming.get(l.slug)?.add(p.slug);
}
const weak = posts.filter(p => incoming.get(p.slug).size < MIN_INCOMING).map(p => `${p.slug} (${incoming.get(p.slug).size})`);
console.log(`${posts.length} blogs · without auto-link block: ${noBlock.length} · under ${MIN_INCOMING} automatic incoming links: ${weak.length}`);
if (noBlock.length) console.log('NO BLOCK:\n' + noBlock.join('\n'));
if (weak.length) console.log('WEAK:\n' + weak.slice(0, 40).join('\n'));
fs.rmSync(out, { force: true }); fs.rmSync(entry, { force: true });
process.exit(noBlock.length || weak.length ? 1 : 0);
