import test from 'node:test';
import assert from 'node:assert/strict';
import { estimatePmiRemoval } from '../src/app/calculators/pmi/pmiEstimate.ts';
test('PMI estimator reconciles the principal gap and permits a valid payoff', () => {
  assert.deepEqual(estimatePmiRemoval(400000,330000,2400),{target:320000,ltv:82.5,monthly:200,aboveTarget:10000,paidOff:false});
  assert.equal(estimatePmiRemoval(400000,320000,2400).aboveTarget,0);
  assert.equal(estimatePmiRemoval(400000,0,2400).paidOff,true);
});
test('invalid original value or negative amounts cannot imply PMI eligibility', () => {
  for (const values of [[0,330000,2400],[-1,330000,2400],[400000,-10,2400],[400000,1,-2400],[Infinity,330000,2400],[1e-320,330000,2400]]) assert.equal(estimatePmiRemoval(...values),null);
});
