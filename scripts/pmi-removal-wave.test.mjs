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

import { borrower, lender, premium, requestMonth, automaticMonth, comparison } from '../src/app/blog/lender-paid-pmi-vs-borrower-paid/comparison.ts';
const nearCent = (actual, expected) => assert.ok(Math.abs(actual - expected) < 0.0051, `${actual} != ${expected}`);
test('PMI comparison respects amortization thresholds and payment amounts', () => {
  assert.equal(requestMonth, 124);
  assert.equal(automaticMonth, 135);
  assert.ok(borrower.balance(123) > 320000 && borrower.balance(124) <= 320000);
  assert.ok(borrower.balance(134) > 312000 && borrower.balance(135) <= 312000);
  nearCent(borrower.payment + premium, 2559.86);
  nearCent(lender.payment, 2464.67);
  nearCent(borrower.payment + premium - lender.payment, 95.19);
});
test('PMI holding-period comparison includes outstanding principal at payoff', () => {
  nearCent(comparison(60).difference, 4705.16);
  nearCent(comparison(180).difference, 7225.58);
  nearCent(comparison(360).difference, -1283.14);
  assert.ok(comparison(300).difference > 0 && comparison(301).difference < 0);
  assert.ok(comparison(263, 124).difference > 0 && comparison(264, 124).difference < 0);
  nearCent(comparison(360, 124).difference, -3021.14);
});
