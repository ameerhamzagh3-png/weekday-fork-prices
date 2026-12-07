// Prices households enter in the app ("What did it cost?"), only as anonymous aggregates: per store and ingredient,
// from at least 3 households that allow sharing, over the last 30 days (Supabase view reports.store_price_reports).
// No household ids ever reach this repo. A store price is proposed only when those households agree within 15%,
// and it is published only after the owner approves it in sources/approvals.txt, like Muse rows.
//
// Nightly: `node src/household.mjs` writes sources/household/latest.json when SUPABASE_URL and
// SUPABASE_SERVICE_ROLE_KEY are set (GitHub secrets); without them it does nothing.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

export const AGREE = 0.15;
export const MIN_HOUSEHOLDS = 3;
export const LATEST = new URL('../sources/household/latest.json', import.meta.url);

/** Approval line for one proposal: `household:<storeId>:<ingredientId>`. */
export const householdKey = (p) => `household:${p.storeId}:${p.ingredientId}`;

/**
 * Pure: aggregates -> proposals. `cents` is the price of the ingredient's app pack (base-unit price x packQty), the
 * same unit as every other store price in the book.
 */
export function householdProposals(rows, packQtyOf) {
  const out = [];
  for (const r of rows ?? []) {
    const med = Number(r.median_cents_per_unit), lo = Number(r.min_cents_per_unit), hi = Number(r.max_cents_per_unit);
    const n = Number(r.households), qty = packQtyOf(r.ingredient_id);
    if (!r.store_id || !qty || !(med > 0) || n < MIN_HOUSEHOLDS) continue;
    if ((hi - lo) / med > AGREE) continue;
    out.push({ storeId: r.store_id, ingredientId: r.ingredient_id, households: n, cents: Math.round(med * qty), date: String(r.latest).slice(0, 10) });
  }
  return out.sort((a, b) => a.storeId.localeCompare(b.storeId) || a.ingredientId.localeCompare(b.ingredientId));
}

/** Approved proposals as book observations (newest price per store wins in buildBook). */
export function householdObservations(proposals, approvedRows) {
  return proposals.filter((p) => approvedRows.has(householdKey(p))).map((p) => ({ storeId: p.storeId, ingredientId: p.ingredientId, cents: p.cents, date: p.date, source: 'households' }));
}

export const readLatest = () => (existsSync(LATEST) ? JSON.parse(readFileSync(LATEST, 'utf8')) : { proposals: [] });

async function main() {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return console.log('Household reports: no Supabase secrets set; skipped.');
  const res = await fetch(`${url.replace(/\/$/, '')}/rest/v1/rpc/price_report_aggregates`, {
    method: 'POST',
    headers: { apikey: key, authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    body: '{}',
  });
  if (!res.ok) throw new Error(`price_report_aggregates ${res.status}`);
  const rows = await res.json();
  const cat = JSON.parse(readFileSync(new URL('../catalog/ingredients.json', import.meta.url), 'utf8'));
  const list = Array.isArray(cat) ? cat : cat.ingredients;
  const qty = new Map(list.map((i) => [i.id, i.packQty]));
  const proposals = householdProposals(rows, (id) => qty.get(id));
  mkdirSync(new URL('.', LATEST), { recursive: true });
  writeFileSync(LATEST, JSON.stringify({ fetchedAt: new Date().toISOString(), proposals }, null, 1) + '\n');
  console.log(`Household reports: ${rows.length} aggregates, ${proposals.length} proposals`);
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
