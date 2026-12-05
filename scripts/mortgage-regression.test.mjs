import test from 'node:test';
import assert from 'node:assert/strict';
import { calcMortgageSummary, calcPMIRate } from '../src/lib/formulas.ts';
import { readMortgageShare } from '../src/app/calculators/mortgage/mortgageShare.ts';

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
