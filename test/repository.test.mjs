import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, lstatSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const skills = ['oac-browser-authoring', 'oac-catalog', 'oac-connect', 'oac-data-agent', 'oac-dataset',
  'oac-query-verify', 'oac-workbook'];
const paths = [
  '.gitattributes', '.github/workflows/verify.yml', '.gitignore', 'AGENTS.md', 'CHANGELOG.md',
  'LICENSE', 'README.md', 'config/claude-desktop.example.json', 'config/codex.example.toml',
  'docs/browser-authoring.md', 'docs/catalog.md', 'docs/data-agents.md', 'docs/datasets.md',
  'docs/lessons-learned.md', 'docs/mcp.md',
  'docs/sources.md', 'docs/workbooks.md', 'examples/agent-instructions.md',
  'examples/sales-pipeline/README.md', 'examples/sales-pipeline/expected.json',
  'examples/sales-pipeline/opportunities.csv', 'scripts/check-agent-result.mjs',
  'test/ranking.test.mjs', 'test/repository.test.mjs',
  ...skills.map((name) => '.agents/skills/' + name + '/SKILL.md'),
];
const documents = paths.filter((file) => file.endsWith('.md'));
const read = (file) => readFileSync(join(root, file), 'utf8');

test('the Git index contains only the reviewed distribution files', () => {
  if (!existsSync(join(root, '.git'))) return; // Also support a source ZIP.
  const git = spawnSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' });
  assert.equal(git.status, 0, 'Could not inspect the Git index.');
  const tracked = git.stdout.split('\0').filter(Boolean).sort();
  assert.deepEqual(tracked, paths.toSorted());
});

test('publication files contain no tenant URLs, credentials, emails, or local workstation paths', () => {
  const suspicious = [
    /https?:\/\/[a-z0-9.-]+\.oraclecloud\.com\b/i,
    /\b(?:gh[pousr]_|github_pat_|sk-proj-)[a-z0-9_-]{20,}/i,
    /\beyJ[a-z0-9_-]{8,}\.[a-z0-9_-]{8,}\.[a-z0-9_-]{8,}/i,
    /\bBearer\s+[a-z0-9._~+/-]{18,}/i,
    /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
    /\b(?:access_token|refresh_token|client_secret|id_token)\s*["']?\s*[:=]\s*["'][^"'\s]{8,}/i,
    /\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b/i,
    /(?:[a-z]:[\\/]+(?:users|codex)|\/home\/[^/\s]+\/|\/Users\/[^/\s]+\/)/i,
  ];
  for (const file of paths) {
    const source = read(file);
    assert.equal(lstatSync(join(root, file)).isSymbolicLink(), false, file + ' is a symlink.');
    assert.equal(source.startsWith('\uFEFF'), false, file + ' begins with a BOM.');
    const matchIndex = suspicious.findIndex((pattern) => pattern.test(source));
    assert.equal(matchIndex, -1, file + ' matched publication hygiene rule ' + (matchIndex + 1));
  }
});

test('all published skills have consistent names and usable descriptions', () => {
  assert.deepEqual(readdirSync(join(root, '.agents/skills')).sort(), skills);
  for (const name of skills) {
    const markdown = read('.agents/skills/' + name + '/SKILL.md');
    const frontmatter = markdown.match(/^---\r?\n([\s\S]+?)\r?\n---/);
    assert.ok(frontmatter, name + ' must begin with YAML frontmatter.');
    assert.equal(frontmatter[1].match(/^name: (.+)$/m)?.[1].trim(), name);
    const description = frontmatter[1].match(/^description: (.+)$/m)?.[1].trim();
    assert.ok(description && description.length <= 1024, name + ' has an invalid description.');
  }
});

test('internal Markdown links and anchors resolve', () => {
  for (const file of documents) {
    const markdown = read(file);
    for (const [, link] of markdown.matchAll(/\[[^\]\n]+\]\(([^)\s]+)\)/g)) {
      if (/^https?:\/\//i.test(link)) continue;
      const [path, anchor] = link.split('#');
      const destination = path ? resolve(root, dirname(file), decodeURIComponent(path)) : join(root, file);
      const local = relative(root, destination);
      assert.ok(local !== '..' && !local.startsWith('..' + sep), file + ' escapes the repository.');
      assert.ok(existsSync(destination), file + ' links to missing ' + link);
      if (anchor) {
        const headings = readFileSync(destination, 'utf8').matchAll(/^#{1,6} (.+)$/gm);
        const anchors = [...headings].map(([, text]) => text.trim().toLowerCase()
          .replace(/[^a-z0-9 -]/g, '').replace(/ /g, '-'));
        assert.ok(anchors.includes(anchor), file + ' links to missing anchor ' + link);
      }
    }
  }
});

test('client examples agree and use only interactive placeholder arguments', () => {
  const expected = ['/absolute/path/to/oac-mcp-connect.js', 'https://analytics.example.com', '--sync'];
  const toml = read('config/codex.example.toml');
  const claude = JSON.parse(read('config/claude-desktop.example.json'));
  assert.deepEqual(claude, { mcpServers: { oac: { command: 'node', args: expected } } });
  assert.match(toml, /^\[mcp_servers\.oac\]\r?\nenabled = true\r?\ncommand = "node"$/m);
  assert.deepEqual(JSON.parse(toml.match(/^args = (\[.+\])$/m)[1]), expected);
});
