import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { fileURLToPath } from 'node:url';

const fixture = new URL('../examples/sales-pipeline/', import.meta.url);
export const expectedCases = JSON.parse(readFileSync(new URL('expected.json', fixture), 'utf8'));
const measures = new Set(['pipelineAmount', 'opportunityCount', 'pipelineSharePct']);

export function readSyntheticOpportunities() {
  const csv = readFileSync(new URL('opportunities.csv', fixture), 'utf8');
  const [header, ...lines] = csv.trimEnd().split(/\r?\n/);
  const columns = header.split(',');
  const ids = new Set();
  return lines.map((line) => {
    const fields = line.split(',');
    if (fields.length !== columns.length || fields.some((field) => field.trim() === '')) {
      throw new Error('The synthetic CSV requires one value per column without quoted commas.');
    }
    const row = Object.fromEntries(columns.map((column, index) => [column, fields[index]]));
    if (!row.opportunity_id || ids.has(row.opportunity_id)) {
      throw new Error('The synthetic CSV requires one row per opportunity ID.');
    }
    ids.add(row.opportunity_id);
    const amount = Number(row.pipeline_amount);
    if (!Number.isFinite(amount) || !row.sales_team) {
      throw new Error('The synthetic CSV requires a numeric pipeline amount and a sales team.');
    }
    return { ...row, pipeline_amount: amount };
  });
}

export function rankPipeline(opportunities, filters, topN) {
  const groups = new Map();
  let totalPipeline = 0;
  for (const opportunity of opportunities) {
    if (!Object.entries(filters).every(([key, value]) => opportunity[key] === value)) continue;
    const salesTeam = opportunity.sales_team;
    const group = groups.get(salesTeam) ?? { salesTeam, pipelineAmount: 0, opportunityCount: 0 };
    group.pipelineAmount += opportunity.pipeline_amount;
    group.opportunityCount += 1;
    totalPipeline += opportunity.pipeline_amount;
    groups.set(salesTeam, group);
  }
  const rows = [...groups.values()]
    .sort((left, right) => right.pipelineAmount - left.pipelineAmount || left.salesTeam.localeCompare(right.salesTeam))
    .slice(0, topN)
    .map((row) => ({
      ...row,
      pipelineSharePct: totalPipeline === 0 ? null : Number((row.pipelineAmount / totalPipeline * 100).toFixed(2)),
    }));
  return { totalPipeline, rows };
}

export function checkResult(expected, actual) {
  if (!actual || typeof actual !== 'object' || Array.isArray(actual)) {
    return ['The observed result must be a JSON object.'];
  }

  const issues = [];
  if (actual.question !== expected.question) issues.push('Natural question differs from the fixture.');
  if (actual.topN !== expected.topN) issues.push('Requested Top N differs.');
  if (!isDeepStrictEqual(actual.filters, expected.filters)) issues.push('Effective filters differ.');
  if (Object.hasOwn(actual, 'totalPipeline') && actual.totalPipeline !== expected.totalPipeline) {
    issues.push('Full pipeline denominator differs.');
  }
  if (!isDeepStrictEqual(actual.rows, expected.rows)) {
    issues.push('Rendered rows, values, or rank order differ.');
  }

  if (!Object.hasOwn(actual, 'proseClaims')) return issues;
  if (!Array.isArray(actual.proseClaims) || actual.proseClaims.length === 0) {
    return [...issues, 'When supplied, proseClaims must be a non-empty array.'];
  }

  for (const [index, claim] of actual.proseClaims.entries()) {
    const row = expected.rows.find((entry) => entry.salesTeam === claim?.salesTeam);
    const digits = claim?.decimals ?? 2;
    if (!row || !measures.has(claim.measure) || !Number.isInteger(digits) || digits < 0 || digits > 2) {
      issues.push('Invalid team, measure, or precision in prose claim ' + (index + 1) + '.');
      continue;
    }

    const baseline = row[claim.measure];
    const rounded = baseline === null ? null : Number(baseline.toFixed(digits));
    if (claim.value !== rounded) {
      issues.push('Prose claim ' + (index + 1) + ' disagrees with the baseline.');
    }
  }
  return issues;
}

function runDemo() {
  const opportunities = readSyntheticOpportunities();
  const cases = Object.entries(expectedCases);
  for (const [name, expected] of cases) {
    const { question, filters, topN } = expected;
    const actual = rankPipeline(opportunities, filters, topN);
    const issues = checkResult(expected, { question, filters, topN, ...actual });
    if (issues.length) {
      console.error(name + ' failed: ' + issues.join(' '));
      return 1;
    }
    console.log(name + ': ' + filters.currency + ' ' + actual.totalPipeline + ' total open pipeline');
    for (const row of actual.rows) {
      const share = row.pipelineSharePct === null ? 'unavailable' : row.pipelineSharePct.toFixed(2) + '%';
      console.log('  ' + row.salesTeam + ': ' + row.pipelineAmount + ' pipeline, ' + row.opportunityCount + ' opportunities, ' + share + ' share');
    }
  }
  console.log(cases.length + ' synthetic sales pipeline cases passed.');
  return 0;
}

function main([caseName, file, ...extra]) {
  if (caseName === '--demo' && !file) return runDemo();
  if (!Object.hasOwn(expectedCases, caseName) || !file || extra.length) {
    console.error('Usage: node scripts/check-agent-result.mjs --demo');
    console.error('   or: node scripts/check-agent-result.mjs <north|south|all|zero> <observed.json>');
    return 2;
  }

  let observed;
  try {
    observed = JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    console.error('Could not read the observed JSON file.');
    return 2;
  }

  const issues = checkResult(expectedCases[caseName], observed);
  if (issues.length) {
    for (const issue of issues) console.error(issue);
    return 1;
  }

  console.log('Rendered rows and recorded filters match the fixture.');
  if (!Object.hasOwn(observed, 'totalPipeline')) console.log('The receipt did not include a denominator.');
  console.log(observed.proseClaims ? 'Recorded prose claims match.' : 'Prose claims were not checked.');
  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = main(process.argv.slice(2));
}
