// Price history and product memory, both kept in the repo so nothing depends on a database:
//   history/observations.csv : every published Muse observation, never edited or removed by the engine
//   muse/known-products.csv  : the product chosen for each chain and ingredient, so Muse refreshes it directly
//   muse/queue.csv           : Muse's to-do list: refresh known products, find the rest
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { parseCsv } from './util.mjs';

export const HISTORY_COLUMNS = ['key', 'date', 'storeId', 'bannerId', 'ingredientId', 'sku', 'brand', 'productName', 'cents', 'packAmount', 'packCents', 'perUnit', 'listed', 'url', 'publishedAt', 'saleCents', 'saleUntil'];
const HISTORY = new URL('../history/observations.csv', import.meta.url);

const q = (v) => (v == null ? '' : /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
export const toCsv = (cols, rows) => [cols.join(','), ...rows.map((r) => cols.map((c) => q(r[c])).join(','))].join('\n') + '\n';

/** History rows as observations (the shape buildBook and the v2 packages use). */
export function fromHistory(rows) {
  return rows.map((r) => ({
    key: r.key, date: r.date, storeId: r.storeId || null, bannerId: r.bannerId, ingredientId: r.ingredientId, sku: r.sku || null,
    brand: r.brand || null, ref: r.productName, cents: Number(r.cents), source: 'muse', url: r.url || null,
    pack: {
      ...(r.perUnit === 'yes' ? { perUnit: true, amount: Number(r.packAmount), cents: Number(r.packCents) } : { amount: Number(r.packAmount), cents: Number(r.packCents), listed: r.listed }),
      ...(Number(r.saleCents) > 0 && r.saleUntil ? { sale: { cents: Number(r.saleCents), until: r.saleUntil } } : {}),
    },
  }));
}

export function readHistory(file = HISTORY) {
  return existsSync(file) ? parseCsv(readFileSync(file, 'utf8')) : [];
}

/** Adds newly published observations (by row key) and returns the full history. */
export function appendHistory(history, published, now = new Date().toISOString(), file = HISTORY) {
  const seen = new Set(history.map((h) => h.key));
  const add = published.filter((o) => !seen.has(o.key)).map((o) => ({
    key: o.key, date: o.date, storeId: o.storeId, bannerId: o.bannerId, ingredientId: o.ingredientId, sku: o.sku, brand: o.brand,
    productName: o.ref, cents: o.cents, packAmount: o.pack.amount, packCents: o.pack.cents, perUnit: o.pack.perUnit ? 'yes' : '', listed: o.pack.listed ?? '', url: o.url, publishedAt: now,
    saleCents: o.pack.sale?.cents ?? '', saleUntil: o.pack.sale?.until ?? '',
  }));
  const all = [...history, ...add];
  if (add.length || !existsSync(file)) {
    mkdirSync(new URL('.', file), { recursive: true });
    writeFileSync(file, toCsv(HISTORY_COLUMNS, all));
  }
  return { all, added: add.length };
}

/** Last published price per store (or chain) and ingredient, for the jump check. */
export function lastPrices(history) {
  const last = new Map();
  for (const h of history) {
    // Per product (SKU, else name): No Name eggs are compared with No Name eggs, not with free-run eggs.
    const k = `${h.storeId || `banner:${h.bannerId}`}|${h.ingredientId}|${productKey(h.sku, h.productName)}`;
    const cur = last.get(k);
    if (!cur || h.date >= cur.date) last.set(k, { cents: Number(h.cents), key: h.key, date: h.date });
  }
  return last;
}

export const productKey = (sku, name) => (sku ? `sku:${sku}` : `name:${String(name ?? '').toLowerCase().trim()}`);

/** Latest sighting of each product (by SKU, else name) per chain and ingredient. */
export function knownProducts(history) {
  const m = new Map();
  for (const h of history) {
    const k = `${h.bannerId}|${h.ingredientId}|${h.sku || h.productName.toLowerCase()}`;
    const cur = m.get(k);
    if (!cur || h.date >= cur.lastSeen) m.set(k, { bannerId: h.bannerId, ingredientId: h.ingredientId, sku: h.sku, productName: h.productName, url: h.url, listed: h.listed, lastSeen: h.date });
  }
  return [...m.values()].sort((a, b) => a.bannerId.localeCompare(b.bannerId) || a.ingredientId.localeCompare(b.ingredientId) || a.productName.localeCompare(b.productName));
}

/** Muse's to-do list: for every chain and ingredient, refresh the known products or find new ones. */
/** `usage`: recipes per ingredient; rows go most-used first per chain, numbered in `priority` (1 = most used). */
export function collectionQueue(spec, banners, known, usage = {}) {
  const byKey = new Map();
  for (const k of known) (byKey.get(`${k.bannerId}|${k.ingredientId}`) ?? byKey.set(`${k.bannerId}|${k.ingredientId}`, []).get(`${k.bannerId}|${k.ingredientId}`)).push(k);
  const rows = [];
  const ordered = [...spec].sort((x, y) => (usage[y.ingredientId] ?? 0) - (usage[x.ingredientId] ?? 0) || x.ingredientId.localeCompare(y.ingredientId));
  const priority = new Map(ordered.map((s, i) => [s.ingredientId, i + 1]));
  for (const b of banners) {
    for (const s of ordered) {
      const ks = byKey.get(`${b}|${s.ingredientId}`);
      const p = priority.get(s.ingredientId);
      if (ks) for (const k of ks.slice(0, 3)) rows.push({ priority: p, bannerId: b, ingredientId: s.ingredientId, action: 'refresh', sku: k.sku, productName: k.productName, url: k.url, lastSeen: k.lastSeen, searchFor: s.search, buyAbout: s.buy.text });
      else rows.push({ priority: p, bannerId: b, ingredientId: s.ingredientId, action: 'find', sku: '', productName: '', url: '', lastSeen: '', searchFor: s.search, buyAbout: s.buy.text });
    }
  }
  return rows;
}
/**
 * The Thursday deals run: for each chain, the ingredients worth watching (catalog/deal-items.json, most used first)
 * with the products already known there, so Muse can open each page and record only the ones on sale.
 */
export function dealsQueue(spec, banners, known, dealItems) {
  const specOf = new Map(spec.map((s) => [s.ingredientId, s]));
  const byKey = new Map();
  for (const k of known) (byKey.get(`${k.bannerId}|${k.ingredientId}`) ?? byKey.set(`${k.bannerId}|${k.ingredientId}`, []).get(`${k.bannerId}|${k.ingredientId}`)).push(k);
  const rows = [];
  for (const b of banners) {
    for (const { id } of dealItems) {
      const s = specOf.get(id);
      if (!s) continue;
      const ks = byKey.get(`${b}|${id}`) ?? [];
      if (ks.length) for (const k of ks.slice(0, 3)) rows.push({ bannerId: b, ingredientId: id, sku: k.sku, productName: k.productName, url: k.url, searchFor: s.search, buyAbout: s.buy.text });
      else rows.push({ bannerId: b, ingredientId: id, sku: '', productName: '', url: '', searchFor: s.search, buyAbout: s.buy.text });
    }
  }
  return rows;
}
export const DEALS_COLUMNS = ['bannerId', 'ingredientId', 'sku', 'productName', 'url', 'searchFor', 'buyAbout'];

export const QUEUE_COLUMNS = ['priority', 'bannerId', 'ingredientId', 'action', 'sku', 'productName', 'url', 'lastSeen', 'searchFor', 'buyAbout'];
export const KNOWN_COLUMNS = ['bannerId', 'ingredientId', 'sku', 'productName', 'listed', 'url', 'lastSeen'];
