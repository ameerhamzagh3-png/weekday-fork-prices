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
import { productKey } from './history.mjs';
import { stem, tokens } from './spec.mjs';
import { parseCsv, validCents } from './util.mjs';

export const COLUMNS = ['date', 'storeId', 'bannerId', 'ingredientId', 'sku', 'brand', 'productName', 'listedSize', 'listedUnit', 'multipack', 'pricingBasis', 'shelfPrice', 'regularPrice', 'promoPrice', 'onSale', 'unitPriceShown', 'available', 'url', 'observedAt', 'saleEnds'];
/** Columns a row must have; the rest are optional (older files have only the first version's columns). */
export const REQUIRED = ['date', 'ingredientId', 'productName', 'listedSize', 'listedUnit'];

const WEIGHT = { g: 1, gram: 1, grams: 1, kg: 1000, kilogram: 1000, kilograms: 1000, lb: 453.592, lbs: 453.592, pound: 453.592, pounds: 453.592, oz: 28.3495, ounce: 28.3495, ounces: 28.3495 };
const VOLUME = { ml: 1, millilitre: 1, millilitres: 1, milliliter: 1, milliliters: 1, l: 1000, litre: 1000, litres: 1000, liter: 1000, liters: 1000, 'fl oz': 29.5735 };
const COUNT = { each: 1, ea: 1, count: 1, ct: 1, pc: 1, pcs: 1, piece: 1, pieces: 1, pack: 1, pk: 1, bunch: 1, bunches: 1, can: 1, cans: 1, head: 1, bulb: 1, bulbs: 1, stalk: 1, stalks: 1, sheet: 1, sheets: 1, loaf: 1, dozen: 12 };

/** Big moves that need a person to look: x3 from the BC average, x1.5 from the last published price. */
export const FLAG_VS_BC_AVG = 3;
export const FLAG_VS_LAST = 1.5;
export const FLAG_VS_BC_AVG_APPROX = 4;
/** A sale below this share of the regular price is flagged (likely a misread). */
export const FLAG_SALE_RATIO = 0.25;
/** A sale with no end date shown lasts a flyer week: the day read plus 6 days. */
export const DEFAULT_SALE_DAYS = 6;

/** Last day of a sale: the date Muse read ("saleEnds"), else a flyer week from the reading; null when unusable. */
export function saleUntil(date, saleEnds) {
  const ends = String(saleEnds ?? '').trim();
  if (ends) return /^\d{4}-\d{2}-\d{2}$/.test(ends) && ends >= date ? ends : null;
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + DEFAULT_SALE_DAYS);
  return d.toISOString().slice(0, 10);
}

/** Largest package accepted, as a multiple of the app's pack. */
export const MAX_PACK_RATIO = 12;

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
export function nameProblem(spec, productName, brand = '') {
  // The brand can supply a must-word ("Broccoli" + "Crowns, Fresh") but never rules a product out ("Sun Candy" oranges).
  const name = `${brand ? `${brand} ` : ''}${productName}`.toLowerCase();
  const own = productName.toLowerCase();
  const words = new Set(tokens(productName).map(stem));
  // "Chick Peas Flour" has "chickpea"; "Corn Starch" has "cornstarch": also compare with the spaces taken out.
  const squeezed = name.replace(/[\s-]+/g, '');
  const has = (w) => words.has(stem(w.toLowerCase())) || name.includes(w.toLowerCase()) || squeezed.includes(w.toLowerCase().replace(/[\s-]+/g, ''));
  const missing = spec.must.map((g) => g.split('|')).find((alts) => !alts.some(has));
  if (missing) return `name lacks "${missing.join(' or ')}"`;
  // Whole words only: "Thai Kitchen" is not a "kit".
  const bad = spec.not.find((w) => new RegExp(`(^|[^a-z])${w.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(own) && new RegExp(`${w.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z]|s\\b|es\\b|ed\\b)`).test(own));
  return bad ? `name contains "${bad}"` : null;
}

/**
 * The unit prices a site shows, e.g. "$21.58/1kg $9.79/1lb", "$1.32/100g", "$0.36/1ea".
 * Returns dollars per gram, per ml and per piece (whichever appear).
 */
export function parseUnitPrices(text) {
  const out = {};
  // "$1.32/100g", "$21.58/1kg", and cents as Walmart shows them: "44.0 ¢/100g".
  for (const m of String(text ?? '').matchAll(/(\$\s*([\d.,]+)|([\d.,]+)\s*¢)\s*\/\s*([\d.]*)\s*([a-zA-Z]+)/g)) {
    const price = m[2] != null ? Number(m[2].replace(/,/g, '')) : Number(m[3].replace(/,/g, '')) / 100;
    const n = Number(m[4] || 1);
    const u = m[5].toLowerCase();
    if (!(price > 0) || !(n > 0)) continue;
    if (WEIGHT[u]) out.perGram ??= price / (n * WEIGHT[u]);
    else if (VOLUME[u]) out.perMl ??= price / (n * VOLUME[u]);
    else if (COUNT[u]) out.perPiece ??= price / (n * COUNT[u]);
  }
  return out;
}

/** Does the listed price and size agree with a unit price the site shows (within 15%)? null when nothing to compare. */
export function agreesWithUnitPrice(prices, size, unit, shown) {
  const u = String(unit ?? '').toLowerCase().trim();
  const n = Number(size);
  const per = WEIGHT[u] ? [shown.perGram, n * WEIGHT[u]] : VOLUME[u] ? [shown.perMl, n * VOLUME[u]] : COUNT[u] ? [shown.perPiece, n * COUNT[u]] : [undefined, 0];
  if (!per[0] || !(per[1] > 0)) return null;
  return prices.filter((p) => p > 0).some((p) => Math.abs(p / per[1] / per[0] - 1) <= 0.15);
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
    // Some sites split the name: "Broccoli - Crowns, Fresh" arrives as brand "Broccoli", name "Crowns, Fresh".
    const fullName = r.brand && !r.productName.toLowerCase().includes(String(r.brand).toLowerCase()) ? `${r.brand} ${r.productName}` : r.productName;
    const why = nameProblem(s, r.productName, fullName === r.productName ? '' : r.brand);
    if (why) return reject(why);

    const onSale = yes(r.onSale) || (money(r.promoPrice) ?? 0) > 0;
    let regular = money(r.regularPrice) ?? (onSale ? null : money(r.shelfPrice));
    if (!(regular > 0)) return reject(onSale ? 'on sale and no regular price given' : 'no price');
    // Sizes like "8x71.0 g" or "8 × 71 g": a multipack written into the size.
    let rawSize = String(r.listedSize ?? '').trim();
    let mpFromSize = 1;
    const mx = rawSize.match(/^(\d+)\s*[x×]\s*([\d.]+)$/i);
    if (mx) { mpFromSize = Number(mx[1]); rawSize = mx[2]; }
    const mpText = String(r.multipack ?? '').trim();
    // "no" / empty = one package. "yes" without a count: the listed size is the whole package (e.g. "8 ct, 334 g").
    const multipack = /^(|no|n|false|0|1|yes|y|true)$/i.test(mpText) ? mpFromSize : Number(mpText) * (mx ? mpFromSize : 1);
    if (!(multipack >= 1) || !Number.isFinite(multipack)) return reject('multipack must be the number of packages (or empty)');
    // A multipack must match the name: "4 for $5" deals are not multipacks, and a "3Pk" is not one piece.
    const namePack = fullName.match(/(\d+)\s*(?:-\s*)?(?:pk|pack|ct|count)\b/i);
    const nameSingle = /\b1\s*each\b/i.test(fullName);
    if (nameSingle && multipack > 1) return reject(`multipack ${multipack} contradicts "1 Each" in the name (multi-buy deals are not multipacks)`);
    const countUnit = /^(each|ea|count|ct|pc|pcs|piece|pieces|pack|pk)$/i.test(String(r.listedUnit ?? '').trim());
    if (namePack && countUnit && Number(namePack[1]) > 1 && Number(rawSize) * multipack !== Number(namePack[1])) return reject(`name says ${namePack[1]}-pack but size is ${Number(rawSize) * multipack} ${r.listedUnit}`);
    const variable = /^var/i.test(r.pricingBasis ?? '');
    const shown = parseUnitPrices(r.unitPriceShown);
    let listedSize = rawSize, listedUnit = r.listedUnit;
    if (variable) {
      // Sold by weight: sites often show an estimated item price next to the real per-kg price. Use the per-kg one.
      if (!shown.perGram) return reject('sold by weight but no per-kg or per-lb price in unitPriceShown');
      regular = shown.perGram * 1000;
      if (onSale) {
        // The per-kg price shown is the sale one. With both item prices given, the regular per-kg price follows
        // exactly: shown per-kg x regular / sale (ginger: $2.18/kg x $0.91 / $0.46 = $4.31/kg).
        const sale = money(r.promoPrice) || money(r.shelfPrice);
        const reg = money(r.regularPrice);
        if (!(sale > 0) || !(reg > 0) || reg < sale) return reject('sold by weight and on sale: needs both the sale and the regular item price');
        regular = regular * (reg / sale);
      }
      listedSize = '1';
      listedUnit = 'kg';
    } else {
      const ok = agreesWithUnitPrice([money(r.shelfPrice), regular], Number(rawSize) * multipack, r.listedUnit, shown);
      if (ok === false) return reject(`price and size don't match the unit price shown (${r.unitPriceShown})`);
    }
    // "8 x 71 g" buns for an 8-bun pack: the count is what matters, not the weight.
    const one = s.buy.measure === 'count' && mx && !variable ? 1 : amountIn(s.buy, listedSize, listedUnit, s.gramsEach);
    if (!one) return reject(`can't compare "${r.listedSize} ${r.listedUnit}" with ${s.buy.text}`);
    const amount = one * multipack;
    const ratio = amount / s.buy.qty;
    // Variable-weight items are priced per kg/lb: the size is a price basis, not a package, so no size limits.
    // Up to 12x the app's pack: bags of lemons and big spice jars are real choices; the cheapest fit still wins.
    if (!variable && (ratio < 0.2 || ratio > MAX_PACK_RATIO)) return reject(`size ${multipack > 1 ? `${multipack} x ` : ''}${rawSize} ${r.listedUnit} is too far from ${s.buy.text}`);
    const cents = Math.round((regular / amount) * s.buy.qty * 100);
    if (!validCents(cents)) return reject('price out of range');

    // On sale: the sale price of the same package, as a share of the regular one (sold by weight: the item prices).
    let sale = null;
    if (onSale) {
      const saleItem = money(r.promoPrice) || money(r.shelfPrice);
      const regItem = money(r.regularPrice);
      const until = saleUntil(r.date, r.saleEnds);
      if (r.saleEnds && !until) return reject(`saleEnds must be YYYY-MM-DD on or after ${r.date}`);
      if (saleItem > 0 && regItem > 0 && saleItem < regItem && until) sale = { ratio: saleItem / regItem, until };
    }

    const reasons = [];
    if (sale && sale.ratio < FLAG_SALE_RATIO) reasons.push(`sale price is under a quarter of the regular price`);
    const ref = bcAvg[r.ingredientId]?.cents;
    // Approximate StatCan matches (e.g. "dry or fresh pasta" for spaghetti) get more room before a flag.
    const limit = bcAvg[r.ingredientId]?.match === 'approx' ? FLAG_VS_BC_AVG_APPROX : FLAG_VS_BC_AVG;
    if (ref && (cents > ref * limit || cents < ref / limit)) reasons.push(`$${(cents / 100).toFixed(2)} is more than ${limit}x away from the BC average $${(ref / 100).toFixed(2)}`);
    const prev = last.get(`${storeId ?? `banner:${bannerId}`}|${r.ingredientId}|${productKey(r.sku || null, r.productName)}`);
    if (prev && prev.key !== key && (cents > prev.cents * FLAG_VS_LAST || cents < prev.cents / FLAG_VS_LAST)) reasons.push(`$${(cents / 100).toFixed(2)} vs $${(prev.cents / 100).toFixed(2)} last time`);

    const obs = {
      key, storeId, bannerId, ingredientId: r.ingredientId, cents, date: r.date, source: 'muse',
      ref: r.productName, sku: r.sku || null, brand: r.brand || null, url: r.url || null,
      // The package as sold, for v2: its amount in the spec's measure and its whole regular price.
      pack: withSale(variable ? { perUnit: true, amount: s.buy.qty, cents } : { amount, cents: Math.round(regular * 100), listed: `${multipack > 1 ? `${multipack} x ` : ''}${rawSize} ${r.listedUnit}` }, sale),
      raw: { listedSize: r.listedSize, listedUnit: r.listedUnit, multipack: r.multipack || null, pricingBasis: r.pricingBasis || null, shelfPrice: r.shelfPrice || null, regularPrice: r.regularPrice || null, promoPrice: r.promoPrice || null, unitPriceShown: r.unitPriceShown || null, observedAt: r.observedAt || null },
    };
    return { ...base, state: reasons.length ? 'flagged' : 'accepted', reasons, obs };
  });
}

/** The package with its sale price (whole package, cents) and last sale day, when on sale. */
const withSale = (pack, sale) => (sale ? { ...pack, sale: { cents: Math.round(pack.cents * sale.ratio), until: sale.until } } : pack);

/**
 * What it really costs to buy `need` from the packages on offer: the cheapest mix of whole packages, or the exact
 * amount of something sold by weight. Same rule as the app's planner (supabase/functions/_shared/solver.ts).
 */
export function cheapestPurchase(need, packs) {
  let best = null;
  const better = (c, b) => !best || c < best.cents - 0.5 || (Math.abs(c - best.cents) <= 0.5 && b < best.bought);
  for (const p of packs) if (p.perUnit && p.amount > 0) { const c = (need / p.amount) * p.cents; if (better(c, need)) best = { cents: c, bought: need }; }
  const fixed = packs.filter((p) => !p.perUnit && p.amount > 0 && p.cents > 0).sort((a, b) => b.amount - a.amount).slice(0, 4);
  const walk = (k, left, cents, bought) => {
    if (k === fixed.length) { if (bought > 0 && left <= 1e-9 && better(cents, bought)) best = { cents, bought }; return; }
    const max = Math.ceil(left / fixed[k].amount - 1e-9);
    for (let c = 0; c <= max; c++) walk(k + 1, Math.max(0, left - c * fixed[k].amount), cents + c * fixed[k].cents, bought + c * fixed[k].amount);
  };
  if (fixed.length) walk(0, need, 0, 0);
  return best && { cents: Math.round(best.cents), bought: best.bought };
}

/**
 * The v1 price per store (or chain), ingredient and day: what one app pack really costs at the till, bought as the
 * cheapest mix of that day's packages. A 10 lb bag's per-kg price is not what a 3 lb bag costs.
 * `targetOf(ingredientId)`: the app pack in the spec's measure.
 */
export function packPricePerKey(observations, targetOf) {
  const groups = new Map();
  for (const o of observations) {
    const k = `${o.storeId ?? `banner:${o.bannerId}`}|${o.ingredientId}|${o.date}`;
    (groups.get(k) ?? groups.set(k, []).get(k)).push(o);
  }
  const out = [];
  for (const obs of groups.values()) {
    const target = targetOf(obs[0].ingredientId);
    // 2% grace: a 2.268 kg (5 lb) bag is the app's 2.27 kg pack, not a reason to buy two.
    const buy = target && cheapestPurchase(target * 0.98, obs.map((o) => o.pack).filter(Boolean));
    if (buy && validCents(buy.cents)) out.push({ ...obs[0], cents: buy.cents, ref: obs.map((o) => o.ref).join(' / ') });
    else out.push(obs.reduce((a, b) => (b.cents < a.cents ? b : a)));
  }
  return out;
}

/** Cheapest per-pack observation per store (or chain), ingredient and day (used where no target is known). */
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
    if (/:\d+$/.test(l) || l.startsWith('household:')) rows.add(l);
    else files.add(l);
  }
  return { files, rows };
}

/** Which checked rows may be published now. */
export const isPublished = (row, approvals) =>
  (row.state === 'accepted' && approvals.files.has(row.file)) || (row.state === 'flagged' && approvals.rows.has(row.key));
