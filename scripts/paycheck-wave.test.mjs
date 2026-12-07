import test from 'node:test';
import assert from 'node:assert/strict';
import { calcPaycheck } from '../src/lib/paycheck.ts';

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
