import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateVaResidual, vaResidualGuideline } from '../src/app/calculators/va/va-residual.ts';

const run = (income, housing, { taxes = 0, upkeep = 0, debts = 0, care = 0, count = false, family = 3, loan = 350000 } = {}) =>
    calculateVaResidual(income, taxes, housing, upkeep, debts, care, count, family, 'South', loan);

test('VA compares the rounded whole percent and rejects missing or nonpositive income', () => {
    assert.deepEqual([3280, 3288, 3319.99, 3320].map(housing => run(8000, housing).dti), [41, 41, 41, 42]);
    for (const income of ['', 0, -1, Infinity, NaN]) assert.equal(run(income, 3280), null);
});

test('upkeep only affects residual; lender-counted care is never subtracted twice', () => {
    const params = { taxes: 1500, upkeep: 320, debts: 400, care: 180 };
    assert.deepEqual(run(8000, 2800, params), { residual: 2800, guideline: 889, dti: 40, hasExtraResidual: true });
    assert.deepEqual(run(8000, 2800, { ...params, count: true }), { residual: 2800, guideline: 889, dti: 42, hasExtraResidual: true });
});

test('the $80,000 tier and seven-member adjustment cap do not cap household input', () => {
    assert.equal(vaResidualGuideline('South', 8, 79999.99), 1052);
    assert.equal(vaResidualGuideline('South', 8, 80000), 1199);
    assert.equal(vaResidualGuideline('South', 7, 80000), 1199);
});

test('120% residual exception uses cents rather than the rounded display amount', () => {
    assert.equal(run(8000, 3320, { taxes: 3613.20 }).hasExtraResidual, true);
    assert.equal(run(8000, 3320, { taxes: 3613.21 }).hasExtraResidual, false);
});
