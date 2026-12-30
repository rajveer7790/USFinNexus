import assert from 'node:assert/strict';
import test from 'node:test';
import { estimateMileage2027 } from '../src/app/blog/irs-standard-mileage-rate-2027/estimate-mileage.ts';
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

test('2027 mileage rate is separate from each 2026 period', () => {
    assert.equal(estimateMileage2027(100000,0,0).total,76500);
    assert.equal(estimateMileage2026(100000,0,0,0).total,72500);
    assert.equal(estimateMileage2026(0,100000,0,0).total,76000);
    assert.equal(estimateMileage2027(1200000,0,0).total,918000);
});
test('2027 estimate includes qualifying costs and handles zero and cent rounding', () => {
    assert.deepEqual(estimateMileage2027(600000,12000,8500), {mileage:459000,total:479500});
    assert.deepEqual(estimateMileage2027(0,0,0), {mileage:0,total:0});
    assert.equal(estimateMileage2027(0,12000,8500).total,20500);
    assert.equal(estimateMileage2027(100,0,0).total,77);
    assert.equal(estimateMileage2027(1,1,1).total,3);
    assert.equal(estimateMileage2027(100000000,100000000,100000000).total,276500000);
});
