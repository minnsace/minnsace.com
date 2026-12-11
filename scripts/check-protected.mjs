import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const baseline = resolve(root, 'docs/convention/protected');
const mapping = { '/privacy': 'privacy.html', '/app-ads.txt': 'app-ads.txt', '/sudoku/': 'sudoku/index.html', '/dailyverse': 'dailyverse/index.html' };
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const args = process.argv.slice(2);
const option = name => args.includes(name) ? args[args.indexOf(name) + 1] : null;
const base = option('--base');
const directory = resolve(root, option('--dir') || '.');
const manifest = JSON.parse(await readFile(resolve(baseline, 'manifest.json'), 'utf8'));
const report = { checkedAt: new Date().toISOString(), target: base || directory, passed: true, routes: [] };
for (const entry of manifest) {
  try {
    const expected = await readFile(resolve(baseline, entry.file));
    if (hash(expected) !== entry.sha256 || expected.length !== entry.bytes) throw Error('Immutable baseline failed its recorded hash/length');
    let actual, finalUrl, status;
    if (base) {
      const response = await fetch(new URL(entry.route, base), { headers: { 'Accept-Encoding': 'identity', 'Cache-Control': 'no-cache' }, signal: AbortSignal.timeout(30000), redirect: 'follow' });
      status = response.status;
      finalUrl = response.url;
      if (!response.ok) throw Error(`HTTP ${status}`);
      actual = Buffer.from(await response.arrayBuffer());
    } else actual = await readFile(resolve(directory, mapping[entry.route]));
    const identical = expected.equals(actual);
    if(option('--snapshot')){await mkdir(resolve(option('--snapshot')),{recursive:true});await writeFile(resolve(option('--snapshot'),entry.file),actual);}
    report.routes.push({ route: entry.route, identical, bytes: actual.length, sha256: hash(actual), expectedSha256: entry.sha256, status, finalUrl });
    if (!identical) report.passed = false;
    console.log(`${identical ? 'PASS' : 'FAIL'} ${entry.route} ${actual.length} bytes ${hash(actual)}`);
  } catch (error) {
    report.passed = false;
    report.routes.push({ route: entry.route, identical: false, error: error.message });
    console.error(`FAIL ${entry.route}: ${error.message}`);
  }
}
if (option('--report')) await writeFile(resolve(option('--report')), JSON.stringify(report, null, 2) + '\n');
process.exitCode = report.passed ? 0 : 1;
