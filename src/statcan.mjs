// Source 1: Statistics Canada Table 18-10-0245-01, monthly average retail prices, British Columbia.
// Statistics Canada Open Licence. Gives the "bc_avg" tier: real, monthly, province-wide (not store prices).
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { UA, parseCsv, readJson, validCents } from './util.mjs';

export const STATCAN_ZIP = 'https://www150.statcan.gc.ca/n1/tbl/csv/18100245-eng.zip';

/** Latest BC value per StatCan product from the table CSV text. */
export function latestBC(csvText) {
  const latest = new Map();
  for (const r of parseCsv(csvText)) {
    if (r.GEO !== 'British Columbia' || r.VALUE === '') continue;
    const v = Number(r.VALUE);
    if (!Number.isFinite(v) || v <= 0) continue;
    const cur = latest.get(r.Products.trim());
    if (!cur || r.REF_DATE > cur.period) latest.set(r.Products.trim(), { value: v, period: r.REF_DATE });
  }
  return latest;
}

/** bc_avg quotes for every mapped ingredient. */
export function statcanQuotes(latest, map = readJson('sources/statcan-map.json').map) {
  const out = {};
  for (const m of map) {
    const s = latest.get(m.product.trim());
    if (!s) continue;
    const cents = Math.round(s.value * m.factor * 100);
    if (!validCents(cents)) continue;
    out[m.ingredientId] = { cents, period: s.period, match: m.match, product: m.product.trim() };
  }
  return out;
}

export async function fetchStatcan() {
  const dir = mkdtempSync(path.join(tmpdir(), 'statcan-'));
  try {
    const res = await fetch(STATCAN_ZIP, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(120_000) });
    if (!res.ok) throw new Error(`StatCan ${res.status}`);
    writeFileSync(path.join(dir, 't.zip'), Buffer.from(await res.arrayBuffer()));
    execFileSync('unzip', ['-q', '-o', path.join(dir, 't.zip'), '18100245.csv', '-d', dir]);
    return latestBC(readFileSync(path.join(dir, '18100245.csv'), 'utf8'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
