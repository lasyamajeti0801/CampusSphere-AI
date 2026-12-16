import { readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

function collectTests(dir, filter, acc = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      collectTests(full, filter, acc);
    } else if (entry.endsWith('.test.mjs')) {
      if (!filter || full.toLowerCase().includes(filter.toLowerCase())) {
        acc.push(full);
      }
    }
  }
  return acc;
}

const filter = process.argv[2] || '';
const testsDir = resolve(process.cwd(), 'tests');
const testFiles = collectTests(testsDir, filter).sort();

if (testFiles.length === 0) {
  console.error(`No test files matched filter "${filter}" under ${testsDir}`);
  process.exit(1);
}

const res = spawnSync(process.execPath, ['--test', ...testFiles], {
  stdio: 'inherit',
});

process.exit(res.status ?? 1);
