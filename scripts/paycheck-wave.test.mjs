import test from 'node:test';
import assert from 'node:assert/strict';
import { calcPaycheck, calcStatePaycheck } from '../src/lib/paycheck.ts';

const base = {
    gross: 75000 / 26, periods: 26, filing: 'single', multipleJobs: false,
    otherIncome: 0, w4Deductions: 0, credits: 0, extraFederal: 0,
    retirement: 0, section125: 0, postTax: 0, ytdFicaWages: 0, localTax: 0,
};

test('2026 regular biweekly withholding and FICA match the default example', () => {
    const data = calcPaycheck(base);
    assert.equal(data.gross, 2884.62);
    assert.equal(data.federal, 295);
    assert.equal(data.socialSecurity, 178.85);
    assert.equal(data.medicare, 41.83);
    assert.equal(data.beforeState, 2368.94);
    assert.equal(data.net, undefined);
});

test('2026 Social Security applies only until $184,500; base Medicare is uncapped', () => {
    const data = calcPaycheck({ ...base, gross: 2000, ytdFicaWages: 184000, ytdMedicareWages: 184000 });
    assert.equal(data.socialSecurity, 31);
    assert.equal(data.medicare, 29);
    assert.equal(data.additionalMedicare, 0);
});

test('separate uncapped Medicare wages apply the $200,000 employer threshold', () => {
    const input = { ...base, gross: 2000, ytdFicaWages: 184500, ytdMedicareWages: 199500 };
    const data = calcPaycheck(input);
    assert.equal(data.socialSecurity, 0);
    assert.equal(data.medicare, 29);
    assert.equal(data.additionalMedicare, 13.5);
    assert.equal(calcPaycheck({ ...input, ytdMedicareWages: 200000 }).additionalMedicare, 18);
    assert.equal(calcPaycheck({ ...input, ytdMedicareWages: 198000 }).additionalMedicare, 0);
    assert.equal(calcPaycheck({ ...input, ytdMedicareWages: undefined }).additionalMedicare, 0);
});

test('2027 IRS Worksheet 1A: all filing statuses and Step 2 schedules', () => {
    const monthly = { ...base, gross: 6000, periods: 12 };
    assert.equal(calcPaycheck({ ...monthly, year: 2026 }).federal, 584.17);
    const fixtures = { single: [560.79, 955.62], joint: [345.33, 560.79], head: [440.33, 794.41] };
    for (const [filing, [standard, stepTwo]] of Object.entries(fixtures)) {
        assert.equal(calcPaycheck({ ...monthly, year: 2027, filing }).federal, standard);
        assert.equal(calcPaycheck({ ...monthly, year: 2027, filing, multipleJobs: true }).federal, stepTwo);
    }
});
test('2027 annual schedule bases, zero withholding, and W-4 adjustment order', () => {
    const annual = { ...base, periods: 1, year: 2027 };
    assert.equal(calcPaycheck({ ...annual, gross: 0 }).federal, 0);
    assert.equal(calcPaycheck({ ...annual, gross: 16600 }).federal, 0);
    assert.equal(calcPaycheck({ ...annual, gross: 16601 }).federal, .10);
    assert.equal(calcPaycheck({ ...annual, gross: 68625 }).federal, 5987);
    assert.equal(calcPaycheck({ ...annual, gross: 62863, multipleJobs: true }).federal, 9274.50);
    assert.equal(calcPaycheck({ ...annual, gross: 338988, multipleJobs: true }).federal, 99618.88);
    assert.equal(calcPaycheck({ ...annual, gross: 6000, periods: 12, credits: 10000, extraFederal: 17 }).federal, 17);
    assert.equal(calcPaycheck({ ...annual, gross: 6000, periods: 12, otherIncome: 1200, w4Deductions: 1200, credits: 1200, extraFederal: 25 }).federal, 485.79);
});
test('2027 increases Social Security base only; 2026 state schedules are not reused', () => {
    const cross = { ...base, year: 2027, gross: 3000, ytdFicaWages: 190000, ytdMedicareWages: 199500 };
    assert.equal(calcPaycheck({ ...cross, year: 2026 }).socialSecurity, 0);
    const result = calcPaycheck(cross);
    assert.equal(result.socialSecurity, 142.60);
    assert.equal(result.medicare, 43.50);
    assert.equal(result.additionalMedicare, 22.50);
    assert.equal(calcStatePaycheck('TX', 3000, 12, 0, 0, 2027), 0);
    assert.equal(calcStatePaycheck('IL', 3000, 12, 0, 0, 2026), 148.50);
    assert.equal(calcStatePaycheck('IL', 3000, 12, 0, 0, 2027), undefined);
    assert.equal(calcStatePaycheck('MI', 3000, 12, 0, 0, 2027), undefined);
    assert.equal(calcPaycheck({ ...cross, stateTax: 25 }).net, Math.round((result.beforeState - 25) * 100) / 100);
});
