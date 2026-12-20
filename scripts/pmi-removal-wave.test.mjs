import test from 'node:test';
import assert from 'node:assert/strict';
import { estimatePmiRemoval } from '../src/app/calculators/pmi/pmiEstimate.ts';
test('PMI estimator reconciles the principal gap and permits a valid payoff', () => {
  assert.deepEqual(estimatePmiRemoval(400000,330000,2400),{target:320000,ltv:82.5,monthly:200,aboveTarget:10000,paidOff:false,threshold:'above'});
  assert.equal(estimatePmiRemoval(400000,320000,2400).aboveTarget,0);
  assert.equal(estimatePmiRemoval(400000,0,2400).paidOff,true);
});
test('invalid original value or negative amounts cannot imply PMI eligibility', () => {
  for (const values of [[0,330000,2400],[-1,330000,2400],[400000,-10,2400],[400000,1,-2400],[Infinity,330000,2400],[1e-320,330000,2400]]) assert.equal(estimatePmiRemoval(...values),null);
});

test('blank inputs do not mean zero; premium is optional', () => {
  assert.equal(estimatePmiRemoval('400000', '', '2400'), null);
  assert.equal(estimatePmiRemoval('', '0', '2400'), null);
  assert.equal(estimatePmiRemoval('400000', '0', '0').paidOff, true);
  assert.equal(estimatePmiRemoval('400000', '0', '0').monthly, 0);
  assert.equal(estimatePmiRemoval('400000', '330000', '').monthly, null);
  assert.equal(estimatePmiRemoval('400000', '330000', '').ltv, 82.5);
});

test('PMI threshold and gap distinguish adjacent cent balances', () => {
  for (const [balance, threshold, gap] of [['319999.99', 'below', 0], ['320000', 'exact', 0], ['320000.01', 'above', 0.01]]) {
    const estimate = estimatePmiRemoval('400000', balance, '');
    assert.equal(estimate.ltv.toFixed(1), '80.0');
    assert.equal(estimate.threshold, threshold);
    assert.equal(estimate.aboveTarget, gap);
  }
  const fractional = estimatePmiRemoval('400000.01', '320000.01', 0);
  assert.equal(fractional.target, 320000);
  assert.equal(fractional.aboveTarget, 0.01);
  assert.equal(fractional.threshold, 'above');
  assert.equal(estimatePmiRemoval('400000.01', '320000', 0).threshold, 'below');
  assert.equal(estimatePmiRemoval('400000', '320000.001', 0), null);
});
