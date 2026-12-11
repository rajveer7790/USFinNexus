import test from 'node:test';
import assert from 'node:assert/strict';
import { estimateNyClosingTaxes } from '../src/app/calculators/[state]/nyClosingTaxEstimate.ts';
test('New York State base transfer tax requires more than $500', () => {
  for (const p of [0, 499, 500]) assert.equal(estimateNyClosingTaxes(p, true).base, 0);
  assert.equal(estimateNyClosingTaxes(500.01, false).base, 4);
  assert.equal(estimateNyClosingTaxes(501, true).base, 4);
  assert.equal(estimateNyClosingTaxes(1000, true).base, 4);
});
test('New York mansion and NYC additional tax have separate residential triggers', () => {
  assert.equal(estimateNyClosingTaxes(999999, true).mansion, 0);
  assert.equal(estimateNyClosingTaxes(1000000, true).mansion, 10000);
  assert.equal(estimateNyClosingTaxes(2999999, true).nycAdditional, 0);
  assert.deepEqual(estimateNyClosingTaxes(3000000, true), {base:12000, nycAdditional:7500, mansion:30000});
  assert.equal(estimateNyClosingTaxes(3000000, false).nycAdditional, 0);
});
