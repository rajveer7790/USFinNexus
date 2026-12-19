import assert from 'node:assert/strict';
import test from 'node:test';
import { estimatePersonalLoanApr, parsePersonalLoanNumber, personalLoanAnnuityFactor, personalLoanBudget, personalLoanScheduledCosts } from '../src/lib/personal-loan.ts';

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

test('withheld fee lowers cash and is counted only once in cost', () => {
    const result = personalLoanScheduledCosts(15000, 10.5, 36, 3);
    assert.equal(result.fee, 450);
    assert.equal(result.netProceeds, 14550);
    assert.equal(cents(result.totalRepaid), 17551.32);
    assert.equal(cents(result.totalInterest), 2551.32);
    assert.equal(cents(result.costAboveCash), 3001.32);
    const zeroRate = personalLoanScheduledCosts(15000, 0, 36, 5);
    assert.equal(cents(zeroRate.totalRepaid), 15000);
    assert.equal(cents(zeroRate.costAboveCash), 750);
    const noFee = personalLoanScheduledCosts(15000, 10.5, 36, 0);
    assert.equal(noFee.totalInterest, noFee.costAboveCash);
});
test('lower note rate can cost more for the same cash proceeds', () => {
    const a = personalLoanScheduledCosts(20000, 10, 36, 0);
    const b = personalLoanScheduledCosts(21052.63, 9, 36, 5);
    assert.equal(cents(b.netProceeds), a.netProceeds);
    assert.equal(cents(a.monthlyPayment), 645.34);
    assert.equal(cents(b.monthlyPayment), 669.47);
    assert.equal(cents(a.totalRepaid), 23232.37);
    assert.equal(cents(b.totalRepaid), 24100.85);
    assert.equal(cents(cents(b.costAboveCash) - cents(a.costAboveCash)), 868.48);
});
