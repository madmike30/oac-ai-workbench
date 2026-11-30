import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { checkResult, expectedCases, rankPipeline, readSyntheticOpportunities } from '../scripts/check-agent-result.mjs';

const opportunities = readSyntheticOpportunities();

for (const [name, expected] of Object.entries(expectedCases)) {
  test('synthetic sales pipeline reproduces the ' + name + ' scope', () => {
    const actual = rankPipeline(opportunities, expected.filters, expected.topN);
    assert.deepEqual(actual, { totalPipeline: expected.totalPipeline, rows: expected.rows });
    assert.deepEqual(checkResult(expected, { ...expected, ...actual }), []);
  });
}

test('rejects an invented stage filter and verifies that it affects the result', () => {
  const expected = expectedCases.north;
  const filters = { ...expected.filters, opportunity_stage: 'Proposal' };
  const result = rankPipeline(opportunities, filters, expected.topN);
  assert.notDeepEqual(result.rows, expected.rows);
  assert.deepEqual(checkResult(expected, { ...expected, filters, ...result }), [
    'Effective filters differ.',
    'Full pipeline denominator differs.',
    'Rendered rows, values, or rank order differ.',
  ]);
});

test('rejects using only the displayed teams as the denominator', () => {
  const expected = expectedCases.north;
  const totalPipeline = expected.rows.reduce((sum, row) => sum + row.pipelineAmount, 0);
  const rows = expected.rows.map((row) => ({
    ...row,
    pipelineSharePct: Number((row.pipelineAmount / totalPipeline * 100).toFixed(2)),
  }));
  assert.deepEqual(checkResult(expected, { ...expected, totalPipeline, rows }), [
    'Full pipeline denominator differs.',
    'Rendered rows, values, or rank order differ.',
  ]);
});

test('accepts rounded prose claims and flags wrong or mislabeled percentages', () => {
  const expected = expectedCases.north;
  const share = { salesTeam: 'Atlas', measure: 'pipelineSharePct', value: 51.3, decimals: 1 };
  assert.deepEqual(checkResult(expected, { ...expected, proseClaims: [share] }), []);
  assert.deepEqual(checkResult(expected, {
    ...expected, proseClaims: [{ ...share, value: 58.8 }, { ...share, measure: 'opportunitySharePct' }],
  }), ['Prose claim 1 disagrees with the baseline.', 'Invalid team, measure, or precision in prose claim 2.']);
});

test('the offline demo runs as a CLI with no OAC configuration', () => {
  const script = fileURLToPath(new URL('../scripts/check-agent-result.mjs', import.meta.url));
  const run = spawnSync(process.execPath, [script, '--demo'], {
    encoding: 'utf8',
    env: process.platform === 'win32' ? { SystemRoot: process.env.SystemRoot } : {},
  });
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /north: USD 195000 total open pipeline/);
  assert.match(run.stdout, /Lake: 0 pipeline, 1 opportunities, unavailable share/);
  assert.match(run.stdout, /4 synthetic sales pipeline cases passed/);
});
