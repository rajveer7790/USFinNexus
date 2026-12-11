import test from 'node:test';
import assert from 'node:assert/strict';
import { fhaInvestmentPriceCeiling, disclosedBorrowingCost, comparableLowestCosts } from '../src/lib/mortgageDisclosureChecks.ts';

test('FHA investment caps credit purchases at 3.5% under the adjusted-value assumption', () => {
  assert.equal(fhaInvestmentPriceCeiling(0), 0);
  assert.equal(fhaInvestmentPriceCeiling(3499.99), 99999);
  assert.equal(fhaInvestmentPriceCeiling(3500), 100000);
  assert.equal(fhaInvestmentPriceCeiling(10336), 295314);
  assert.equal(fhaInvestmentPriceCeiling(Infinity), 0);
});
test('mortgage insurance can change disclosure-based offer order', () => {
  const offer1 = disclosedBorrowingCost('160000', '20773.57');
  const offer2 = disclosedBorrowingCost('160000', '21953');
  assert.deepEqual(comparableLowestCosts([offer1, offer2, null], true), [false, true, false]);
  const offer2WithInsurance = disclosedBorrowingCost('161500', '21953');
  assert.deepEqual(comparableLowestCosts([offer1, offer2WithInsurance, null], true), [true, false, false]);
});
test('short loans use the disclosure total through payoff without inventing extra payments', () => {
  assert.equal(disclosedBorrowingCost('52519.25', '48000'), 4519.25);
});
test('blank, invalid or reversed disclosures cannot produce a result', () => {
  for (const [a,b] of [['','0'],['500',''],['20','25'],['99','-1'],['9e8','3'],['Infinity','0'],['0.333','0']]) assert.equal(disclosedBorrowingCost(a,b), null);
  assert.equal(disclosedBorrowingCost('0','0'),0);
});
test('ranking requires comparable offers and at least two valid results; ties stay ties', () => {
  assert.deepEqual(comparableLowestCosts([100, 200, null], false), [false, false, false]);
  assert.deepEqual(comparableLowestCosts([100, null, null], true), [false, false, false]);
  assert.deepEqual(comparableLowestCosts([100, 100, 200], true), [true, true, false]);
});
