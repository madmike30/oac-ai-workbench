import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { fileURLToPath } from 'node:url';

const caseFile = new URL('../examples/network-ranking/expected.json', import.meta.url);
export const expectedCases = JSON.parse(readFileSync(caseFile, 'utf8'));
const measures = new Set(['charges', 'mb', 'mbSharePct']);

export function checkResult(expected, actual) {
  if (!actual || typeof actual !== 'object' || Array.isArray(actual)) {
    return ['The observed result must be a JSON object.'];
  }

  const issues = [];
  if (actual.question !== expected.question) issues.push('Natural question differs from the fixture.');
  if (actual.topN !== expected.topN) issues.push('Requested Top N differs.');
  if (!isDeepStrictEqual(actual.filters, expected.filters)) {
    issues.push('Effective filters differ.');
  }
  if (Object.hasOwn(actual, 'totalMb') && actual.totalMb !== expected.totalMb) {
    issues.push('Full MB denominator differs.');
  }
  if (!isDeepStrictEqual(actual.rows, expected.rows)) {
    issues.push('Rendered rows, values, or rank order differ.');
  }

  if (!Object.hasOwn(actual, 'proseClaims')) return issues;
  if (!Array.isArray(actual.proseClaims) || actual.proseClaims.length === 0) {
    return [...issues, 'When supplied, proseClaims must be a non-empty array.'];
  }

  for (const [index, claim] of actual.proseClaims.entries()) {
    const row = expected.rows.find((entry) => entry.network === claim?.network);
    const digits = claim?.decimals ?? 2;
    if (!row || !measures.has(claim.measure) || !Number.isInteger(digits) || digits < 0 || digits > 2) {
      issues.push('Invalid network, measure, or precision in prose claim ' + (index + 1) + '.');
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

function main([caseName, file, ...extra]) {
  if (!Object.hasOwn(expectedCases, caseName) || !file || extra.length) {
    console.error('Usage: node scripts/check-agent-result.mjs <canada|japan|all|zero> <observed.json>');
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
  if (!Object.hasOwn(observed, 'totalMb')) console.log('The receipt did not include a denominator.');
  console.log(observed.proseClaims ? 'Recorded prose claims match.' : 'Prose claims were not checked.');
  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = main(process.argv.slice(2));
}
