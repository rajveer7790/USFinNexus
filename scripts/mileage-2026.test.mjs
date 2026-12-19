import assert from 'node:assert/strict';
import test from 'node:test';
import { estimateMileage2026, parseHundredths } from '../src/app/blog/irs-standard-mileage-rate-2026/estimate-mileage.ts';
test('2026 mileage split with and without eligible costs', () => {
    assert.deepEqual(estimateMileage2026(500000,700000,0,0), {first:362500,second:532000,mileage:894500,total:894500});
    assert.equal(estimateMileage2026(500000,700000,12000,8500).total,915000);
    assert.equal(estimateMileage2026(100,0,0,0).total,73);
    assert.equal(estimateMileage2026(0,100,0,0).total,76);
    assert.equal(estimateMileage2026(0,0,0,0).total,0);
    assert.equal(estimateMileage2026(1,1,0,0).total,1);
});
test('input validation distinguishes explicit zero and blank', () => {
    assert.equal(parseHundredths(''),null);
    assert.equal(parseHundredths(' ',true),0);
    assert.equal(parseHundredths('0'),0);
    assert.equal(parseHundredths('.75'),75);
    for (const invalid of ['-1','1.123','1e3','1,000','Infinity','1000000.01']) assert.equal(parseHundredths(invalid),null);
});
