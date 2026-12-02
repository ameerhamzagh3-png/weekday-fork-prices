// Source 3: shelf prices recorded by people (owner, testers) from receipts or store visits: sources/manual-prices.csv
// Columns: date (YYYY-MM-DD), storeId (from catalog/stores.json), ingredientId, price (CAD as on the shelf tag),
// packQty (the size you bought, in the ingredient's unit), note.
import { readFileSync } from 'node:fs';
import { parseCsv, validCents } from './util.mjs';

export function manualObservations(text, { ingredients, stores }) {
  const ing = new Map(ingredients.map((i) => [i.id, i]));
  const storeIds = new Set(stores.map((s) => s.id));
  const ok = [], problems = [];
  parseCsv(text).forEach((r, n) => {
    const line = n + 2;
    const i = ing.get(r.ingredientId);
    const price = Number(r.price);
    const qty = Number(r.packQty || i?.packQty);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(r.date)) return problems.push(`line ${line}: date must be YYYY-MM-DD`);
    if (!storeIds.has(r.storeId)) return problems.push(`line ${line}: unknown storeId ${r.storeId}`);
    if (!i) return problems.push(`line ${line}: unknown ingredientId ${r.ingredientId}`);
    if (!(price > 0) || !(qty > 0)) return problems.push(`line ${line}: price and packQty must be positive numbers`);
    const cents = Math.round((price / qty) * i.packQty * 100); // normalise to the app's pack
    if (!validCents(cents)) return problems.push(`line ${line}: price out of range`);
    ok.push({ storeId: r.storeId, ingredientId: i.id, cents, date: r.date, source: 'manual', ref: r.note || null });
  });
  return { ok, problems };
}

export const readManual = (cat) => manualObservations(readFileSync(new URL('../sources/manual-prices.csv', import.meta.url), 'utf8'), cat);
