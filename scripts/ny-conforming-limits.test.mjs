import assert from 'node:assert/strict';
import test from 'node:test';
import { NY_CONFORMING_COUNTIES_2027 as counties } from '../src/lib/ny-conforming-limits-2027.ts';

const baseline = [855400, 1095250, 1323900, 1645350];
const higher = [1224750, 1567900, 1895250, 2355350];
const higherIds = ['36005', '36047', '36059', '36061', '36079', '36081', '36085', '36087', '36103', '36119'];

test('2027 FHFA NY data covers all 62 Census county IDs and all four unit counts', () => {
  assert.equal(counties.length, 62);
  assert.deepEqual(counties.map(row => row.id).sort(), Array.from({ length: 62 }, (_, i) => `36${String(2 * i + 1).padStart(3, '0')}`));
  assert.equal(new Set(counties.map(row => row.name)).size, 62);
  for (const row of counties) {
    assert.deepEqual(row.limits, higherIds.includes(row.id) ? higher : baseline, row.name);
  }
});

test('a $900,000 loan illustrates the county and property-unit difference', () => {
  const manhattan = counties.find(row => row.id === '36061');
  const orange = counties.find(row => row.id === '36071');
  assert.equal(manhattan.name, 'New York County (Manhattan)');
  assert.equal(orange.name, 'Orange County');
  assert.equal(manhattan.limits[0] - 900000, 324750);
  assert.equal(orange.limits[0] - 900000, -44600);
  assert.equal(orange.limits[1] - 900000, 195250);
});
