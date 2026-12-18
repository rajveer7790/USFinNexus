import { test } from 'node:test';
import assert from 'node:assert/strict';
import { coverageScopes } from '../src/app/blog/fdic-insurance-limit/coverageScopes.ts';

test('FDIC Example 3 cannot use the pooled limit', () => {
    const total = 230_000 + 250_000 + 270_000;
    const officialInsured = [330_000, 330_000, 90_000].reduce((sum, share) => sum + Math.min(250_000, share), 0);
    assert.equal(officialInsured, 590_000);
    assert.equal(total - officialInsured, 160_000);
    assert.equal(coverageScopes(total, false, 0, false).showCoverage, false);
});

test('trust cannot be estimated until scope is confirmed even when joint scope is valid', () => {
    assert.equal(coverageScopes(620_000, true, 300_000, false).showCoverage, false);
    assert.equal(coverageScopes(620_000, false, 300_000, true).showCoverage, false);
    assert.equal(coverageScopes(620_000, true, 300_000, true).showCoverage, true);
});

test('zero unsupported-category balances do not hide other categories', () => {
    assert.equal(coverageScopes(0, false, 0, false).showCoverage, true);
    assert.equal(coverageScopes(620_000, true, 0, false).showCoverage, true);
    assert.equal(coverageScopes(0, false, 300_000, true).showCoverage, true);
});
