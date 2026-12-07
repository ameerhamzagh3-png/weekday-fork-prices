#!/usr/bin/env node
// Gate for Muse pull requests (.github/workflows/muse-pr.yml, every 30 minutes). A Muse pull request may only ADD new price files under
// sources/muse/. It can't change code, approvals, settings or earlier files. Runs from main's copy of this script and
// reads the pull request's files with `git show`, so nothing from the pull request is executed.
// Usage: node scripts/check-muse-pr.mjs <base ref> <head ref>
import { execFileSync } from 'node:child_process';
import { MUSE_FILE } from '../src/auto.mjs';
import { REQUIRED } from '../src/muse.mjs';
import { parseCsv } from '../src/util.mjs';

export const MAX_BYTES = 1_000_000;
export const MAX_ROWS = 3000;

/** Problems with a pull request's changes; empty when it may merge. `entries`: [{status, path}]; `read(path)` → text. */
export function checkChanges(entries, read) {
  const problems = [];
  if (!entries.length) problems.push('no changes');
  for (const { status, path } of entries) {
    const name = path.replace(/^sources\/muse\//, '');
    if (status !== 'A') { problems.push(`${path}: only new files may be added (status ${status})`); continue; }
    if (!path.startsWith('sources/muse/') || name.includes('/') || !MUSE_FILE.test(name)) { problems.push(`${path}: only sources/muse/YYYY-MM-DD-name.csv may be added`); continue; }
    const text = read(path);
    if (text.length > MAX_BYTES) { problems.push(`${path}: larger than ${MAX_BYTES} bytes`); continue; }
    let rows;
    try { rows = parseCsv(text); } catch (e) { problems.push(`${path}: not a valid CSV (${e.message})`); continue; }
    if (!rows.length) problems.push(`${path}: no rows`);
    else if (rows.length > MAX_ROWS) problems.push(`${path}: more than ${MAX_ROWS} rows`);
    else {
      const missing = REQUIRED.filter((c) => !(c in rows[0]));
      if (missing.length) problems.push(`${path}: missing columns ${missing.join(', ')}`);
    }
  }
  return problems;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [base, head] = process.argv.slice(2);
  const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 50e6 });
  const entries = git('diff', '--name-status', '--no-renames', `${base}...${head}`).trim().split('\n').filter(Boolean).map((l) => { const [status, path] = l.split('\t'); return { status, path }; });
  const problems = checkChanges(entries, (p) => git('show', `${head}:${p}`));
  if (problems.length) { console.error(`Not merged automatically:\n- ${problems.join('\n- ')}`); process.exit(1); }
  console.log(`OK: ${entries.length} new Muse file(s)`);
}
