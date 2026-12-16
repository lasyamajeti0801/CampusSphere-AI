import { readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

function collectJsFiles(dir, acc = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      if (entry === 'node_modules' || entry === '.git') continue;
      collectJsFiles(full, acc);
    } else if (entry.endsWith('.mjs') || entry.endsWith('.js')) {
      acc.push(full);
    }
  }
  return acc;
}

const roots = ['server', 'frontend', 'tests']
  .map((d) => resolve(process.cwd(), d))
  .filter((d) => {
    try {
      return statSync(d).isDirectory();
    } catch {
      return false;
    }
  });

const files = roots.flatMap((root) => collectJsFiles(root));
let failures = 0;

const CONCURRENCY = 16;
for (let i = 0; i < files.length; i += CONCURRENCY) {
  const batch = files.slice(i, i + CONCURRENCY);
  await Promise.all(
    batch.map(async (file) => {
      try {
        await execFileAsync(process.execPath, ['--check', file], { encoding: 'utf8' });
      } catch (err) {
        failures += 1;
        console.error(`Syntax check failed: ${file}\n${err.stderr || err.message}`);
      }
    }),
  );
}

if (failures > 0) {
  process.exit(1);
}
console.log(`Lint passed: ${files.length} JS/ESM files verified.`);
