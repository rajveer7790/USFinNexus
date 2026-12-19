import assert from 'node:assert/strict';
import test from 'node:test';
import { estimateDeferrals } from '../src/app/blog/401k-contribution-limits-2027/estimate-deferrals.ts';

test('401(k) tier status does not depend on available paychecks', () => {
    for (const checks of ['0', '26', '', '-1', '1.5', '367']) {
        assert.equal(estimateDeferrals(25500, '25000', checks).room, 50000);
        assert.equal(estimateDeferrals(25500, '25500', checks).room, 0);
        assert.equal(estimateDeferrals(25500, '27000', checks).excess, 150000);
        assert.equal(estimateDeferrals(25500, '25500.01', checks).excess, 1);
        assert.equal(estimateDeferrals(34000, '34000.01', checks).excess, 1);
        assert.equal(estimateDeferrals(37250, '37249.99', checks).room, 1);
    }
    assert.deepEqual(estimateDeferrals(25500, '25000', '0'), {room:50000, excess:0, checks:0, average:null, roundingDifference:0});
});
test('401(k) estimates distinguish invalid values from explicit zero and expose rounding', () => {
    for (const invalid of ['', ' ', '-1', '100000.01', '2.123', '0x10', 'Infinity']) {
        assert.equal(estimateDeferrals(25500, invalid, '26'), null);
    }
    assert.equal(estimateDeferrals(25500, '0', '').checks, null);
    const a = estimateDeferrals(25500, '0', '26');
    assert.deepEqual([a.average, a.roundingDifference], [98077, 2]);
    const b = estimateDeferrals(25500, '0', '27');
    assert.deepEqual([b.average, b.roundingDifference], [94444, -12]);
});
