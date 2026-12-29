import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

test('every blog renders the automatic related-links block and has no orphan', () => {
    const r = spawnSync(process.execPath, ['scripts/audit-internal-links.mjs'], { encoding: 'utf8' });
    assert.equal(r.status, 0, r.stdout + r.stderr);
});

// Google AdSense's documented per-link opt-out keeps the classroom pathway
// free of link-triggered vignettes without changing the site's ad settings.
test('classroom handouts remain directly linked without a link-triggered vignette', () => {
    const calculator = readFileSync('src/app/calculators/auto-loan/page.tsx', 'utf8');
    const comparison = readFileSync('src/app/blog/auto-loan-terms-60-72-84-month/page.tsx', 'utf8');
    const student = readFileSync('public/classroom/auto-loan-term-worksheet.html', 'utf8');
    const teacher = readFileSync('public/classroom/auto-loan-answer-key.html', 'utf8');
    assert.match(calculator, /href="\/classroom\/auto-loan-term-worksheet" data-google-vignette="false"/);
    assert.match(calculator, /href="\/classroom\/auto-loan-answer-key" data-google-vignette="false"/);
    assert.match(comparison, /href="\/classroom\/auto-loan-term-worksheet" data-google-vignette="false"/);
    assert.match(student, /href="\/classroom\/auto-loan-answer-key"/);
    assert.match(teacher, /href="\/classroom\/auto-loan-term-worksheet"/);
});
