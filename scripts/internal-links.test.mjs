import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

test('every blog renders the automatic related-links block and has no orphan', () => {
    const r = spawnSync(process.execPath, ['scripts/audit-internal-links.mjs'], { encoding: 'utf8' });
    assert.equal(r.status, 0, r.stdout + r.stderr);
});
