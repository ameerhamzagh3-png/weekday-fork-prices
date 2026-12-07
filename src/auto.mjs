// Automatic approval of Muse files (sources/auto-approve.json). A file is published without the owner when it looks
// like a normal run: enough rows, few flagged or rejected rows, sensible dates. Only its accepted rows are published,
// and accepted rows have already passed every price check in muse.mjs (within 3x the BC average, within 1.5x of the
// last published price, size and unit price agreeing). Flagged rows always wait for the owner, and a file that looks
// unusual as a whole waits too, with the reason in reports/import.md.
import { existsSync, readFileSync } from 'node:fs';

export const MUSE_FILE = /^\d{4}-\d{2}-\d{2}-[a-z0-9-]+\.csv$/;
const DEFAULTS = { enabled: false, minRows: 3, maxFlaggedShare: 0.2, maxRejectedShare: 0.5, maxDaysOld: 10 };

export function readAutoConfig(url = new URL('../sources/auto-approve.json', import.meta.url)) {
  return { ...DEFAULTS, ...(existsSync(url) ? JSON.parse(readFileSync(url, 'utf8')) : {}) };
}

const day = (s) => Date.parse(`${s}T00:00:00Z`);

/** Why a whole file must wait for the owner, or null when it can be approved automatically. */
export function holdReason(file, rows, config, now = Date.now()) {
  if (!MUSE_FILE.test(file)) return 'file name is not YYYY-MM-DD-name.csv';
  const n = rows.length;
  if (n < config.minRows) return `only ${n} rows`;
  const share = (st) => rows.filter((r) => r.state === st).length / n;
  if (share('flagged') > config.maxFlaggedShare) return `${Math.round(share('flagged') * 100)}% of rows flagged`;
  if (share('rejected') > config.maxRejectedShare) return `${Math.round(share('rejected') * 100)}% of rows rejected`;
  if (!rows.some((r) => r.state === 'accepted')) return 'no accepted rows';
  const dates = rows.map((r) => r.obs?.date).filter(Boolean);
  if (dates.some((d) => day(d) > now + 2 * 864e5)) return 'a row is dated in the future';
  if (dates.some((d) => now - day(d) > config.maxDaysOld * 864e5)) return `a row is more than ${config.maxDaysOld} days old`;
  return null;
}

/** Files approved automatically, and files held back with the reason. Files the owner already approved are left alone. */
export function autoApprove(rows, approvals, config, now = Date.now()) {
  const approved = new Set(), held = new Map();
  if (!config.enabled) return { approved, held };
  const byFile = new Map();
  for (const r of rows) (byFile.get(r.file) ?? byFile.set(r.file, []).get(r.file)).push(r);
  for (const [file, list] of byFile) {
    if (approvals.files.has(file)) continue;
    const why = holdReason(file, list, config, now);
    if (why) held.set(file, why);
    else approved.add(file);
  }
  return { approved, held };
}
