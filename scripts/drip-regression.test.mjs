import test from 'node:test';
import assert from 'node:assert/strict';
import { projectDrip } from '../src/app/calculators/drip/drip-projection.ts';

const defaults = {
    initialInvestment: 10000, annualContribution: 6000, dividendYield: 3.5,
    annualDividendGrowth: 6, annualStockAppreciation: 5, years: 20,
    dripEnabled: true, taxRate: 15, inTaxAdvantagedAccount: true,
};
const cents = (value) => Math.round(value * 100);

test('default projection is immediately available and matches the annual model', () => {
    const result = projectDrip(defaults);
    assert.equal(cents(result.finalBalance), 39558308);
    assert.equal(result.totalContributions, 130000);
    assert.equal(cents(result.grossDividends), 11519005);
    assert.equal(cents(result.finalGrossDividend), 1515313);
    assert.equal(result.netCashReceived, 0);
    assert.equal(result.chartData.length, 21);
});

test('cash mode keeps dividends out of portfolio and applies assumed tax to cash received', () => {
    const input = { ...defaults, dripEnabled: false, inTaxAdvantagedAccount: false };
    const result = projectDrip(input);
    assert.equal(cents(result.finalBalance), 23484849);
    assert.equal(cents(result.grossDividends), 8304700);
    assert.equal(cents(result.netCashReceived), 7058995);
    const taxAdvantaged = projectDrip({ ...input, inTaxAdvantagedAccount: true });
    assert.equal(taxAdvantaged.finalBalance, result.finalBalance);
    assert.equal(taxAdvantaged.netCashReceived, taxAdvantaged.grossDividends);
});

test('annual model contributes and reinvests before price change; bounds inputs', () => {
    const result = projectDrip({ ...defaults, years: 1 });
    assert.equal(result.grossDividends, 560);
    assert.equal(cents(result.finalBalance), 1738800);
    const guarded = projectDrip({ ...defaults, years: 1, initialInvestment: -100, dripEnabled: false, inTaxAdvantagedAccount: false, taxRate: 105 });
    assert.equal(guarded.netCashReceived, 0);
    assert.equal(guarded.totalContributions, 6000);
});

test('extreme dividend growth and price loss report unavailable instead of infinity', () => {
    const result = projectDrip({
        ...defaults, annualStockAppreciation: -99, annualDividendGrowth: 100, years: 70,
    });
    assert.deepEqual(result, { available: false });
});
