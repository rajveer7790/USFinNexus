import test from 'node:test';
import assert from 'node:assert/strict';
import { calcMonthlyPI } from '../src/lib/formulas.ts';
import { calculateExpirationPayoff } from '../src/app/calculators/options-profit/expiration-payoff.ts';

test('housing example changes only the taxes and insurance inputs', () => {
    const principalInterest = calcMonthlyPI(320000, 6.5, 30);
    assert.equal(principalInterest.toFixed(2), '2022.62');
    const annualIncome = (tax, insurance) => Math.round((principalInterest * 12 + tax + insurance) / 0.28);
    assert.equal(annualIncome(7200, 4500) - annualIncome(2400, 1500), 27857);
    assert.equal(Math.round(calcMonthlyPI(320000, 7, 30) - calcMonthlyPI(320000, 6, 30)), 210);
});

test('options at expiration include zero underlying price, break-even, and signed payoff', () => {
    const longPut = calculateExpirationPayoff('long_put', 45, 50, 2, 1);
    const shortPut = calculateExpirationPayoff('short_put', 45, 50, 2, 1);
    assert.equal(longPut.breakEven, 48);
    assert.equal(longPut.maxProfit, 4800);
    assert.deepEqual(longPut.chartData[0], { price: 0, profit: 4800 });
    assert.deepEqual(shortPut.chartData[0], { price: 0, profit: -4800 });
    assert.equal(shortPut.maxLoss, 4800);
    assert.equal(calculateExpirationPayoff('long_put', 45, 50, 60, 1).breakEven, null);
    assert.equal(calculateExpirationPayoff('long_call', 45, 50, 2, 1.5), null);
});
