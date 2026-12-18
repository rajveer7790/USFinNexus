import assert from 'node:assert/strict';
import test from 'node:test';
import { estimatePersonalLoanApr, parsePersonalLoanNumber, personalLoanAnnuityFactor, personalLoanBudget } from '../src/lib/personal-loan.ts';

const cents = n => Math.round(n * 100) / 100;
test('empty and invalid loan inputs are not zero', () => {
    for (const invalid of ['', ' ', '-0.1', '37', 'Infinity', 'abc']) {
        assert.equal(parsePersonalLoanNumber(invalid, 0, 36), null);
    }
    assert.equal(parsePersonalLoanNumber('0', 0, 36), 0);
    assert.equal(parsePersonalLoanNumber('12', 0, 36), 12);
});
test('five-year note-rate budget with and without withheld fee', () => {
    const base = personalLoanBudget(500, 12, 60, 0);
    assert.equal(cents(base.principal), 22477.52);
    assert.equal(cents(base.interest), 7522.48);
    const fee = personalLoanBudget(500, 12, 60, 5);
    assert.equal(cents(fee.cash), 21353.64);
    assert.equal(cents(estimatePersonalLoanApr(500, 12, 60, fee.cash, 5)), 14.28);
});
test('zero and near-zero rates keep stable principal and payment', () => {
    assert.deepEqual(personalLoanBudget(500, 0, 60, 5), { principal: 30000, cash: 28500, interest: 0 });
    assert.equal(cents(personalLoanBudget(500, 1e-14, 60, 0).principal), 30000);
    assert.equal(15000 / personalLoanAnnuityFactor(0, 36), 15000 / 36);
    assert.equal(cents(15000 / personalLoanAnnuityFactor(10.5 / 1200, 36)), 487.54);
});
