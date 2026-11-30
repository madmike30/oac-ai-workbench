import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { checkResult, expectedCases } from '../scripts/check-agent-result.mjs';

const csv = readFileSync(new URL('../examples/network-ranking/usage.csv', import.meta.url), 'utf8');
const [header, ...lines] = csv.trim().split(/\r?\n/);
const columns = header.split(',');
const usage = lines.map((line) => {
  const values = line.split(',');
  assert.equal(values.length, columns.length, 'Synthetic CSV fields cannot contain unquoted commas.');
  return Object.fromEntries(columns.map((column, index) => [column, values[index]]));
});

function fixtureRanking(filters, topN) {
  const groups = new Map();
  let totalMb = 0;
  for (const entry of usage) {
    if (!Object.entries(filters).every(([key, value]) => entry[key] === value)) continue;
    const network = entry.usage_network_code;
    const group = groups.get(network) ?? { network, charges: 0, mb: 0 };
    assert.ok(Number.isFinite(Number(entry.charge_amount)) && Number.isFinite(Number(entry.usage_mb)));
    group.charges += Number(entry.charge_amount);
    group.mb += Number(entry.usage_mb);
    totalMb += Number(entry.usage_mb);
    groups.set(network, group);
  }
  const rows = [...groups.values()]
    .sort((left, right) => right.charges - left.charges || left.network.localeCompare(right.network))
    .slice(0, topN)
    .map((row) => ({
      ...row,
      mbSharePct: totalMb ? Number((row.mb / totalMb * 100).toFixed(2)) : null,
    }));
  return { totalMb, rows };
}

for (const [name, expected] of Object.entries(expectedCases)) {
  test('synthetic baseline reproduces the ' + name + ' scope', () => {
    const actual = fixtureRanking(expected.filters, expected.topN);
    assert.deepEqual(actual, { totalMb: expected.totalMb, rows: expected.rows });
    assert.deepEqual(checkResult(expected, { ...expected, ...actual }), []);
  });
}

test('rejects an invented status filter and verifies that it affects the fixture', () => {
  const expected = expectedCases.canada;
  const filters = { ...expected.filters, usage_status: 'POSTED' };
  const result = fixtureRanking(filters, expected.topN);
  assert.notDeepEqual(result.rows, expected.rows);
  assert.deepEqual(checkResult(expected, { ...expected, filters, ...result }), [
    'Effective filters differ.',
    'Full MB denominator differs.',
    'Rendered rows, values, or rank order differ.',
  ]);
});

test('rejects the denominator from the displayed rows only', () => {
  const expected = expectedCases.canada;
  const totalMb = expected.rows.reduce((sum, row) => sum + row.mb, 0);
  const rows = expected.rows.map((row) => ({ ...row, mbSharePct: Number((row.mb / totalMb * 100).toFixed(2)) }));
  assert.deepEqual(checkResult(expected, { ...expected, totalMb, rows }), [
    'Full MB denominator differs.',
    'Rendered rows, values, or rank order differ.',
  ]);
});

test('accepts rounded prose claims and flags a wrong or mislabeled percentage', () => {
  const expected = expectedCases.canada;
  const share = { network: 'NET-A', measure: 'mbSharePct', value: 29.6, decimals: 1 };
  assert.deepEqual(checkResult(expected, { ...expected, proseClaims: [share] }), []);
  assert.deepEqual(checkResult(expected, {
    ...expected, proseClaims: [{ ...share, value: 51.3 }, { ...share, measure: 'chargeShare' }],
  }), ['Prose claim 1 disagrees with the baseline.', 'Invalid network, measure, or precision in prose claim 2.']);
});
