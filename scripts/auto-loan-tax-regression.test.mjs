import test from 'node:test';
import assert from 'node:assert/strict';
import { autoLoanTradeInBreakdown } from '../src/app/calculators/auto-loan/trade-in-equity.ts';
import { calcAutoLoan } from '../src/lib/formulas.ts';

test('eligible trade-in lowers taxable price by its value, not its equity', () => {
    assert.deepEqual(autoLoanTradeInBreakdown(30000, 2000, 8000, 10000, 8, true),
        { taxableAmount: 22000, estimatedTax: 1760, netTradeEquity: -2000, amountFinanced: 31760 });
    assert.deepEqual(autoLoanTradeInBreakdown(30000, 2000, 8000, 10000, 8, false),
        { taxableAmount: 30000, estimatedTax: 2400, netTradeEquity: -2000, amountFinanced: 32400 });
});

test('payment and amortization reconcile to the selected taxable base', () => {
    for (const creditApplies of [true, false]) {
        const breakdown = autoLoanTradeInBreakdown(30000, 2000, 8000, 10000, 8, creditApplies);
        const estimate = calcAutoLoan({ vehiclePrice: 30000, downPayment: -8000, tradeInValue: 8000,
            taxableAmountOverride: breakdown.taxableAmount, salesTaxRate: 8, annualInterestRate: 0, loanTermMonths: 60 });
        assert.equal(estimate.loanAmount, breakdown.amountFinanced);
        assert.equal(estimate.monthlyPayment, breakdown.amountFinanced / 60);
        assert.ok(estimate.amortization.at(-1).balance < 0.0001);
    }
});

test('no trade-in and zero-tax estimates stay intact; an eligible taxable base cannot be negative', () => {
    assert.deepEqual(autoLoanTradeInBreakdown(35000, 5000, 0, 0, 8, false),
        { taxableAmount: 35000, estimatedTax: 2800, netTradeEquity: 0, amountFinanced: 32800 });
    assert.equal(autoLoanTradeInBreakdown(35000, 5000, 0, 0, 0, true).estimatedTax, 0);
    assert.equal(autoLoanTradeInBreakdown(8000, 0, 10000, 5000, 8, true).taxableAmount, 0);
    assert.equal(autoLoanTradeInBreakdown(8000, -1, 10000, 5000, 8, true), null);
});
