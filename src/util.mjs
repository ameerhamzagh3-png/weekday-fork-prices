// Shared helpers. Prices are integer cents CAD for one app pack (catalog/ingredients.json packQty in its unit).
import { readFileSync } from 'node:fs';
export const readJson = (p) => JSON.parse(readFileSync(new URL(`../${p}`, import.meta.url), 'utf8'));
export const catalog = () => ({ ingredients: readJson('catalog/ingredients.json'), stores: readJson('catalog/stores.json') });
export const UA = 'weekday-fork-prices/1.0 (+https://weekdayfork.ca)';
export const validCents = (c) => Number.isInteger(c) && c > 0 && c < 100_000;
export const median = (xs) => { const s = [...xs].sort((a, b) => a - b); const m = s.length >> 1; return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2); };
export const daysAgo = (iso, now = Date.now()) => (now - Date.parse(iso)) / 86_400_000;

/** Minimal CSV parser (quotes, commas, newlines in quotes). Returns objects keyed by the header row. */
export function parseCsv(text) {
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; }
    else if (c === '"') q = true; else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; } else if (c !== '\r') cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows.filter((r) => r.some((x) => x.trim() !== ''));
  const h = head.map((x) => x.replace(/^﻿/, '').trim());
  return body.map((r) => Object.fromEntries(h.map((k, i) => [k, (r[i] ?? '').trim()])));
}
