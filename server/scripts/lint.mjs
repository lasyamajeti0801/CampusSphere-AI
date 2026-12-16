import { readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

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

for (const file of files) {
  const res = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  if (res.status !== 0) {
    failures += 1;
    console.error(`Syntax check failed: ${file}\n${res.stderr}`);
  }
}

if (failures > 0) {
  process.exit(1);
}
console.log(`Lint passed: ${files.length} JS/ESM files verified.`);
