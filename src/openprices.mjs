// Source 2: Open Prices (Open Food Facts), crowdsourced shelf prices with receipts or photos. Open Database Licence.
// https://prices.openfoodfacts.org  Prices are matched to the app's stores by OpenStreetMap id (the app's store ids
// are osm-w<id> / osm-n<id> / osm-r<id>) and to ingredients by category (sources/openprices-map.json).
import { UA, readJson, validCents } from './util.mjs';

const API = 'https://prices.openfoodfacts.org/api/v1/prices';
const OSM = { WAY: 'w', NODE: 'n', RELATION: 'r' };

export async function fetchOpenPrices({ sinceDays = 120, now = Date.now() } = {}) {
  const since = new Date(now - sinceDays * 86_400_000).toISOString().slice(0, 10);
  const items = [];
  for (let page = 1; page <= 50; page++) {
    const url = `${API}?currency=CAD&date__gte=${since}&size=100&page=${page}`;
    const res = await fetch(url, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(60_000) });
    if (!res.ok) throw new Error(`Open Prices ${res.status}`);
    const body = await res.json();
    items.push(...(body.items ?? []));
    if (page >= (body.pages ?? 1)) break;
  }
  return items;
}

/** Store-level observations ({storeId, ingredientId, cents, date, ref}) for prices we can match exactly. */
export function matchOpenPrices(items, { ingredients, stores }, map = readJson('sources/openprices-map.json')) {
  const ing = new Map(ingredients.map((i) => [i.id, i]));
  const storeIds = new Set(stores.map((s) => s.id));
  const out = [];
  for (const p of items) {
    const loc = p.location;
    if (!loc || !OSM[loc.osm_type]) continue;
    const storeId = `osm-${OSM[loc.osm_type]}${loc.osm_id}`;
    if (!storeIds.has(storeId)) continue;
    if (p.price_is_discounted) continue; // regular shelf prices only
    const tags = [p.category_tag, ...(p.product?.categories_tags ?? [])].filter(Boolean);
    const rule = map.rules.find((r) => tags.includes(r.tag));
    if (!rule || !ing.has(rule.ingredientId)) continue;
    const i = ing.get(rule.ingredientId);
    const price = Number(p.price);
    let cents = null;
    if (p.product?.product_quantity && p.product.product_quantity_unit === i.unit && (i.unit === 'g' || i.unit === 'ml')) {
      cents = Math.round((price / Number(p.product.product_quantity)) * i.packQty * 100);
    } else if (p.price_per === 'KILOGRAM' && i.unit === 'g') {
      cents = Math.round(price * (i.packQty / 1000) * 100);
    } else if (p.price_per === 'KILOGRAM' && rule.gramsEach && i.unit === 'ea') {
      cents = Math.round(price * (rule.gramsEach / 1000) * i.packQty * 100);
    } else if (p.price_per === 'UNIT' && i.unit === 'ea' && i.packQty === 1) {
      cents = Math.round(price * 100);
    }
    if (!validCents(cents)) continue;
    out.push({ storeId, ingredientId: i.id, cents, date: p.date, source: 'open-prices', ref: `https://prices.openfoodfacts.org/prices/${p.id}` });
  }
  return out;
}
