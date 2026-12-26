import test from 'node:test';
import assert from 'node:assert/strict';
import { calcMortgageSummary, calcPMIRate, calcAmortization, calcMonthlyPI, calcFixedLoanInterestThrough, calcRefinance } from '../src/lib/formulas.ts';
import { readMortgageShare } from '../src/app/calculators/mortgage-calculator/mortgageShare.ts';

test('default and high-cost payment estimates are unchanged and do not classify eligibility', () => {
    const assumptions = {
        annualInterestRate: 6.75, loanTermYears: 30, annualPropertyTax: 5000,
        annualInsurance: 1400, monthlyHOA: 0, startDate: new Date(2026, 11, 5),
    };
    for (const [price, down, amount, monthly] of [
        [400000, 80000, 320000, '2608.85'],
        [1000000, 100000, 900000, '7105.72'],
    ]) {
        const summary = calcMortgageSummary({
            ...assumptions,
            homePrice: price,
            downPayment: down,
            pmiRate: calcPMIRate((price - down) / price),
        });
        assert.equal(summary.loanAmount, amount);
        assert.equal(summary.totalMonthly.toFixed(2), monthly);
        assert.equal('loanType' in summary, false);
    }
});

test('shared mortgage assumption URLs support current and older links', () => {
    const base = 'hp=1000000&dd=100000&r=6.75&t=27&pt=0&ins=1400&hoa=75&em=250';
    const expected = { hp: 1000000, dd: 100000, r: 6.75, t: 27, pt: 0, ins: 1400, hoa: 75, em: 250 };
    assert.deepEqual(readMortgageShare(new URLSearchParams(base)), { ...expected, bw: false, pmi: undefined });
    assert.deepEqual(readMortgageShare(new URLSearchParams(base + '&bw=true&pmi=0')), { ...expected, bw: true, pmi: 0 });
});

test('invalid sharing inputs cannot create invalid loans or unbounded term lengths', () => {
    for (const query of ['hp=Infinity&dd=0&r=7&t=30', 'hp=100&dd=100&r=7&t=30',
        'hp=100&dd=0&r=7&t=1000000', 'hp=100&dd=0&r=7&t=2.5', 'hp=100&dd=0&r=7&t=', 'utm_campaign=test']) {
        assert.equal(readMortgageShare(new URLSearchParams(query)), null);
    }
    const shared = readMortgageShare(new URLSearchParams('hp=100&dd=0&r=7&t=30&pt=-5&ins=Infinity&pmi=25'));
    assert.equal(shared.pt, undefined);
    assert.equal(shared.ins, undefined);
    assert.equal(shared.pmi, undefined);
});

test('zero-percent mortgage produces a full schedule and round-trips share assumptions', () => {
    const assumptions = { homePrice: 400000, downPayment: 100000, annualInterestRate: 0, loanTermYears: 30, annualPropertyTax: 0, annualInsurance: 0, monthlyHOA: 0, pmiRate: 0, startDate: new Date(2026, 11, 5) };
    const rows = calcAmortization(assumptions);
    assert.equal(rows.length, 360);
    assert.equal(rows[0].payment.toFixed(2), '833.33');
    assert.equal(rows.at(-1).balance, 0);
    assert.equal(rows.at(-1).cumulativeInterest, 0);
    assert.equal(readMortgageShare(new URLSearchParams('hp=400000&dd=100000&r=0&t=30')).r, 0);
});

test('refinance payment payback must fall within both remaining terms', () => {
    const currentBalance = 300000;
    const inputs = { currentBalance, currentRate: 6.5, currentMonthlyPayment: calcMonthlyPI(currentBalance, 6.5, 25), currentMonthsRemaining: 300, newRate: 7.1, newTermYears: 30, closingCosts: 5000 };
    const result = calcRefinance(inputs);
    assert.ok(result.monthlySavings > 0);
    assert.equal(result.breakEvenMonths, Infinity);
    assert.ok(result.netSavings < 0);
    assert.ok(Number.isFinite(calcRefinance({...inputs, newRate: 5.5}).breakEvenMonths));
});

test('mortgage rate comparison uses cumulative interest, not payment difference times 60', () => {
    const amounts = [
        [7.15, 7.40, '5041.73'],
        [7.21, 7.46, '5042.99'],
        [7.21, 7.71, '10090.91'],
        [7.21, 7.96, '15143.27'],
        [7.21, 8.21, '20199.63'],
    ];
    for (const [base, comparison, expected] of amounts) {
        const extra = calcFixedLoanInterestThrough(400000, comparison, 30, 60)
            - calcFixedLoanInterestThrough(400000, base, 30, 60);
        assert.equal(extra.toFixed(2), expected);
        assert.ok(extra > (calcMonthlyPI(400000, comparison, 30) - calcMonthlyPI(400000, base, 30)) * 60);
    }
    assert.equal(calcFixedLoanInterestThrough(400000, 0, 30, 60), 0);
    assert.equal(calcFixedLoanInterestThrough(400000, 7.21, 30, 0), 0);
    assert.equal(calcFixedLoanInterestThrough(400000, 7.21, 30, 360).toFixed(2),
        (calcMonthlyPI(400000, 7.21, 30) * 360 - 400000).toFixed(2));
    assert.throws(() => calcFixedLoanInterestThrough(400000, 7.21, 30, 361), RangeError);
});
