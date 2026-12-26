// Adds <ContextualInternalLinks> to every blog page that does not already render it
// (directly or through ReviewedGuide / MortgageSupportGuide). Idempotent. Run: node scripts/add-auto-links.mjs [--check]
import fs from 'fs';
import path from 'path';
import ts from 'typescript';

const root = path.join(process.cwd(), 'src', 'app', 'blog');
const WRAPPERS = /ContextualInternalLinks|ReviewedGuide|MortgageSupportGuide|StoryPage/;
const check = process.argv.includes('--check');
const missing = [], skipped = [], changed = [];

for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('_')) continue;
    const file = path.join(root, entry.name, 'page.tsx');
    if (!fs.existsSync(file)) continue;
    let src = fs.readFileSync(file, 'utf8');
    if (WRAPPERS.test(src)) continue;
    if (/permanentRedirect|redirect\(/.test(src)) continue;
    missing.push(entry.name);
    if (check) continue;

    const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    let target = null;
    const visit = (node) => {
        if (ts.isFunctionDeclaration(node) && node.modifiers?.some(m => m.kind === ts.SyntaxKind.DefaultKeyword) && node.body) {
            for (const st of node.body.statements) {
                if (ts.isReturnStatement(st) && st.expression) {
                    let e = st.expression;
                    while (ts.isParenthesizedExpression(e)) e = e.expression;
                    target = e;
                }
            }
        }
        ts.forEachChild(node, visit);
    };
    visit(sf);
    let at = -1;
    if (target && ts.isJsxElement(target)) at = target.closingElement.getStart(sf);
    else if (target && ts.isJsxFragment(target)) at = target.closingFragment.getStart(sf);
    if (at < 0) { skipped.push(entry.name); continue; }

    const tag = `<ContextualInternalLinks currentSlug="${entry.name}" showBlogs showCalculators />`;
    src = src.slice(0, at) + tag + src.slice(at);
    const imports = [...src.matchAll(/^import .*$/gm)];
    const last = imports[imports.length - 1];
    const insertAt = last ? last.index + last[0].length : 0;
    src = src.slice(0, insertAt) + `\nimport ContextualInternalLinks from '@/components/ContextualInternalLinks';` + src.slice(insertAt);
    fs.writeFileSync(file, src);
    changed.push(entry.name);
}
console.log(JSON.stringify({ blogsWithoutAutoLinks: missing.length, changed: changed.length, skipped }, null, 1));
if (check && missing.length) { console.error('Blogs missing auto links:\n' + missing.join('\n')); process.exit(1); }
