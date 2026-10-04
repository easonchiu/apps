import { readFile } from 'node:fs/promises';

// Query exact locked versions, including transitive and development dependencies.
const lock = JSON.parse(await readFile(new URL('../package-lock.json', import.meta.url), 'utf8'));
const queries = [];
const seen = new Set();
for (const [path, entry] of Object.entries(lock.packages)) {
  if (!path || !entry.version) continue;
  const name = entry.name ?? path.split('node_modules/').at(-1);
  const key = `${name}@${entry.version}`;
  if (seen.has(key)) continue;
  seen.add(key);
  queries.push({ package: { name, ecosystem: 'npm' }, version: entry.version });
}

const response = await fetch('https://api.osv.dev/v1/querybatch', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ queries }),
  signal: AbortSignal.timeout(15000),
});
if (!response.ok) throw new Error(`OSV audit failed: HTTP ${response.status}`);
const data = await response.json();
if (!Array.isArray(data.results) || data.results.length !== queries.length) {
  throw new Error('OSV audit returned an incomplete result');
}

let findings = 0;
for (const [index, result] of data.results.entries()) {
  if (!result.vulns?.length) continue;
  findings += result.vulns.length;
  const query = queries[index];
  console.error(`${query.package.name}@${query.version}: ${result.vulns.map((v) => v.id).join(', ')}`);
}
console.log(`Checked ${queries.length} locked npm packages: ${findings} known vulnerabilities.`);
process.exitCode = findings > 0 ? 1 : 0;
