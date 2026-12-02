// Imports shelf observations collected by Muse (sources/muse/*.csv). Muse only copies what the retailer shows; this
// file does every calculation and check, so a reading mistake can't reach the app.
//
// Every row ends in one of three states:
//   rejected : certainly unusable (wrong product, sizes that can't be compared, no regular price, out of stock...)
//   flagged  : plausible but unusual (far from the Statistics Canada BC average, or a big jump from the last
//              published price for that store or chain). Published only after the owner approves the row.
//   accepted : passes every check. Published once the owner approves the file (sources/approvals.txt).
// Nothing is guessed: a missing size, unit or price rejects the row instead of being filled in.
import { readdirSync, readFileSync } from 'node:fs';
import { stem, tokens } from './spec.mjs';
import { parseCsv, validCents } from './util.mjs';

export const COLUMNS = ['date', 'storeId', 'bannerId', 'ingredientId', 'sku', 'brand', 'productName', 'listedSize', 'listedUnit', 'multipack', 'pricingBasis', 'shelfPrice', 'regularPrice', 'promoPrice', 'onSale', 'unitPriceShown', 'available', 'url', 'observedAt'];
/** Columns a row must have; the rest are optional (older files have only the first version's columns). */
export const REQUIRED = ['date', 'ingredientId', 'productName', 'listedSize', 'listedUnit'];

const WEIGHT = { g: 1, gram: 1, grams: 1, kg: 1000, kilogram: 1000, kilograms: 1000, lb: 453.592, lbs: 453.592, pound: 453.592, pounds: 453.592, oz: 28.3495, ounce: 28.3495, ounces: 28.3495 };
const VOLUME = { ml: 1, millilitre: 1, millilitres: 1, milliliter: 1, milliliters: 1, l: 1000, litre: 1000, litres: 1000, liter: 1000, liters: 1000, 'fl oz': 29.5735 };
const COUNT = { each: 1, ea: 1, count: 1, ct: 1, pc: 1, pcs: 1, piece: 1, pieces: 1, pack: 1, pk: 1, bunch: 1, bunches: 1, can: 1, cans: 1, head: 1, bulb: 1, bulbs: 1, stalk: 1, stalks: 1, sheet: 1, sheets: 1, loaf: 1, dozen: 12 };

/** Big moves that need a person to look: x3 from the BC average, x1.5 from the last published price. */
export const FLAG_VS_BC_AVG = 3;
export const FLAG_VS_LAST = 1.5;

/** Amount of the listed product in the spec's measure, or null when they can't be compared. */
export function amountIn(buy, size, unit, gramsEach) {
  const u = String(unit ?? '').toLowerCase().trim().replace(/\.$/, '');
  const n = Number(size);
  if (!(n > 0)) return null;
  const grams = WEIGHT[u] ? n * WEIGHT[u] : null;
  const ml = VOLUME[u] ? n * VOLUME[u] : null;
  const count = COUNT[u] ? n * COUNT[u] : null;
  if (count && buy.perCount) return count * buy.perCount; // cans: "4 cans" = 4 x the can size
  // Pastes and sauces are listed in g or ml interchangeably; 1 ml ~ 1 g is close enough for a pack price.
  if (buy.measure === 'g') return grams ?? ml ?? (count && gramsEach ? count * gramsEach : null);
  if (buy.measure === 'ml') return ml ?? grams ?? null;
  if (buy.measure === 'count') return count ?? (grams && gramsEach ? grams / gramsEach : null);
  return null;
}

/** Why a product name doesn't fit the spec, or null when it does. */
export function nameProblem(spec, productName) {
  const name = productName.toLowerCase();
  const words = new Set(tokens(productName).map(stem));
  const has = (w) => words.has(stem(w.toLowerCase())) || name.includes(w.toLowerCase());
  const missing = spec.must.map((g) => g.split('|')).find((alts) => !alts.some(has));
  if (missing) return `name lacks "${missing.join(' or ')}"`;
  const bad = spec.not.find((w) => name.includes(w.toLowerCase()));
  return bad ? `name contains "${bad}"` : null;
}

const yes = (v) => /^(y|yes|true|1)$/i.test(String(v ?? '').trim());
const no = (v) => /^(n|no|false|0|out of stock|unavailable)$/i.test(String(v ?? '').trim());
const money = (v) => (v === undefined || String(v).trim() === '' ? null : Number(String(v).replace(/[$,\s]/g, '')));

/**
 * Checks and converts Muse rows.
 * `last`: Map of `${storeId ?? 'banner:' + bannerId}|${ingredientId}` -> { cents, key } of the last published price.
 * Returns every row with its state, the observation it produced (if any) and the reasons.
 */
export function importMuseRows(rows, { spec, stores, bcAvg = {}, last = new Map(), file = 'muse' }) {
  const specOf = new Map(spec.map((s) => [s.ingredientId, s]));
  const storeBanner = new Map(stores.map((s) => [s.id, s.bannerId]));
  const banners = new Set(stores.map((s) => s.bannerId));
  return rows.map((r, n) => {
    const key = `${file}:${n + 2}`;
    const base = { key, file, line: n + 2, ingredientId: r.ingredientId, productName: r.productName, sku: r.sku || null };
    const reject = (reason) => ({ ...base, state: 'rejected', reasons: [reason] });
    const s = specOf.get(r.ingredientId);
    if (!s) return reject('unknown ingredientId');
    const missingCol = REQUIRED.find((c) => !String(r[c] ?? '').trim());
    if (missingCol) return reject(`missing ${missingCol}`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(r.date)) return reject('date must be YYYY-MM-DD');
    const storeId = r.storeId || null;
    if (storeId && !storeBanner.has(storeId)) return reject(`unknown storeId ${storeId}`);
    const bannerId = storeId ? storeBanner.get(storeId) : r.bannerId || null;
    if (!bannerId || !banners.has(bannerId)) return reject('needs a storeId or a known bannerId');
    if (r.bannerId && storeId && r.bannerId !== bannerId) return reject(`storeId ${storeId} belongs to ${bannerId}, not ${r.bannerId}`);
    if (no(r.available)) return reject('not available');
    const why = nameProblem(s, r.productName);
    if (why) return reject(why);

    const onSale = yes(r.onSale) || (money(r.promoPrice) ?? 0) > 0;
    const regular = money(r.regularPrice) ?? (onSale ? null : money(r.shelfPrice));
    if (!(regular > 0)) return reject(onSale ? 'on sale and no regular price given' : 'no price');
    const multipack = r.multipack ? Number(r.multipack) : 1;
    if (!(multipack >= 1) || !Number.isFinite(multipack)) return reject('multipack must be a whole number of packages');
    const variable = /^var/i.test(r.pricingBasis ?? '');
    const one = amountIn(s.buy, r.listedSize, r.listedUnit, s.gramsEach);
    if (!one) return reject(`can't compare "${r.listedSize} ${r.listedUnit}" with ${s.buy.text}`);
    const amount = one * multipack;
    const ratio = amount / s.buy.qty;
    // Variable-weight items are priced per kg/lb: the size is a price basis, not a package, so no size limits.
    if (!variable && (ratio < 0.2 || ratio > 5)) return reject(`size ${multipack > 1 ? `${multipack} x ` : ''}${r.listedSize} ${r.listedUnit} is too far from ${s.buy.text}`);
    const cents = Math.round((regular / amount) * s.buy.qty * 100);
    if (!validCents(cents)) return reject('price out of range');

    const reasons = [];
    const ref = bcAvg[r.ingredientId]?.cents;
    if (ref && (cents > ref * FLAG_VS_BC_AVG || cents < ref / FLAG_VS_BC_AVG)) reasons.push(`$${(cents / 100).toFixed(2)} is more than ${FLAG_VS_BC_AVG}x away from the BC average $${(ref / 100).toFixed(2)}`);
    const prev = last.get(`${storeId ?? `banner:${bannerId}`}|${r.ingredientId}`);
    if (prev && prev.key !== key && (cents > prev.cents * FLAG_VS_LAST || cents < prev.cents / FLAG_VS_LAST)) reasons.push(`$${(cents / 100).toFixed(2)} vs $${(prev.cents / 100).toFixed(2)} last time`);

    const obs = {
      key, storeId, bannerId, ingredientId: r.ingredientId, cents, date: r.date, source: 'muse',
      ref: r.productName, sku: r.sku || null, brand: r.brand || null, url: r.url || null,
      // The package as sold, for v2: its amount in the spec's measure and its whole regular price.
      pack: variable ? { perUnit: true, amount: s.buy.qty, cents } : { amount, cents: Math.round(regular * 100), listed: `${multipack > 1 ? `${multipack} x ` : ''}${r.listedSize} ${r.listedUnit}` },
      raw: { listedSize: r.listedSize, listedUnit: r.listedUnit, multipack: r.multipack || null, pricingBasis: r.pricingBasis || null, shelfPrice: r.shelfPrice || null, regularPrice: r.regularPrice || null, promoPrice: r.promoPrice || null, unitPriceShown: r.unitPriceShown || null, observedAt: r.observedAt || null },
    };
    return { ...base, state: reasons.length ? 'flagged' : 'accepted', reasons, obs };
  });
}

/** Cheapest observation per store (or chain) and ingredient and day, from published rows: the v1 price. */
export function cheapestPerKey(observations) {
  const best = new Map();
  for (const o of observations) {
    const k = `${o.storeId ?? `banner:${o.bannerId}`}|${o.ingredientId}|${o.date}`;
    const cur = best.get(k);
    if (!cur || o.cents < cur.cents) best.set(k, o);
  }
  return [...best.values()];
}

/** Every CSV in sources/muse/, checked. */
export function readMuse(ctx) {
  const dir = new URL('../sources/muse/', import.meta.url);
  const rows = [];
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.csv')).sort()) {
    rows.push(...importMuseRows(parseCsv(readFileSync(new URL(f, dir), 'utf8')), { ...ctx, file: f }));
  }
  return rows;
}

/** sources/approvals.txt: a file name approves that file's accepted rows; "file.csv:14" approves a flagged row. */
export function readApprovals(text) {
  const files = new Set(), rows = new Set();
  for (const raw of text.split('\n')) {
    const l = raw.replace(/#.*/, '').trim();
    if (!l) continue;
    if (/:\d+$/.test(l)) rows.add(l);
    else files.add(l);
  }
  return { files, rows };
}

/** Which checked rows may be published now. */
export const isPublished = (row, approvals) =>
  (row.state === 'accepted' && approvals.files.has(row.file)) || (row.state === 'flagged' && approvals.rows.has(row.key));
