import test from 'node:test';
import assert from 'node:assert/strict';
import { projectDownPayment } from '../src/lib/down-payment-plan.ts';
import { calcAmortization, calcClosingCosts } from '../src/lib/formulas.ts';

test('down payment model distinguishes impossible, very slow, achievable and already saved', () => {
    assert.deepEqual(projectDownPayment(20000, 0, 0, 10), { status: 'no-growth', months: null });
    assert.deepEqual(projectDownPayment(20000, 5000, 0, 0), { status: 'no-growth', months: null });
    assert.deepEqual(projectDownPayment(20000, 5000, 1, 0), { status: 'beyond-horizon', months: null });
    assert.deepEqual(projectDownPayment(20000, 5000, 1000, 0), { status: 'projected', months: 15 });
    assert.deepEqual(projectDownPayment(110, 100, 0, 10), { status: 'projected', months: 12 });
    assert.deepEqual(projectDownPayment(0, 0, 0, 0), { status: 'reached', months: 0 });
});

test('closing cost calculator applies earnest money and credits exactly once', () => {
    const args = { homePrice: 400000, loanAmount: 320000, state: 'CA', loanType: 'conventional', isNewConstruction: false };
    const base = calcClosingCosts(args);
    const adjusted = calcClosingCosts({ ...args, quote: { deposit: 5000, credits: 2000 } });
    assert.equal(adjusted.buyerTotal, base.buyerTotal);
    assert.equal(adjusted.cashToClose, base.buyerTotal + 80000 - 7000);
});

test('biweekly guide example agrees with the monthly extra-principal model', () => {
    const args = { homePrice: 500000, downPayment: 100000, annualInterestRate: 6.5, loanTermYears: 30, extraMonthly: 0 };
    const normal = calcAmortization({ ...args, biWeekly: false });
    const extra = calcAmortization({ ...args, biWeekly: true });
    assert.equal(normal.length, 360);
    assert.equal(extra.length, 290);
    assert.equal(Math.round(normal.at(-1).cumulativeInterest), 510178);
    assert.equal(Math.round(extra.at(-1).cumulativeInterest), 393836);
});
