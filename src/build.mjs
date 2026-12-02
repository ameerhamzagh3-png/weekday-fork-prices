#!/usr/bin/env node
// Builds public/v1/book.json: every price the engine knows, by tier, for the Weekday Fork app.
//   store  : a shelf price seen at that store in the last 90 days (Open Prices, manual price checks)
//   banner : median of the chain's recent store prices, used for the chain's other stores
//   bc_avg : Statistics Canada monthly BC average
// A source that fails keeps its previous values (read from the last book) so one outage never wipes prices.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fetchOpenPrices, matchOpenPrices } from './openprices.mjs';
import { readManual } from './manual.mjs';
import { fetchStatcan, statcanQuotes } from './statcan.mjs';
import { catalog, daysAgo, median } from './util.mjs';

export const STORE_MAX_DAYS = 90;
const OUT = new URL('../public/v1/book.json', import.meta.url);

/** Pure: turns source data into the book. */
export function buildBook({ cat, bcAvg, observations, now = Date.now(), previous = null }) {
  const bannerOf = new Map(cat.stores.map((s) => [s.id, s.bannerId]));
  const ingredients = {};
  const entry = (id) => (ingredients[id] ??= {});
  for (const [id, q] of Object.entries(bcAvg)) entry(id).bc_avg = { c: q.cents, at: q.period, src: 'statcan-18-10-0245', match: q.match };

  // Newest observation per store and ingredient, within the window.
  const latest = new Map();
  for (const o of observations) {
    if (daysAgo(o.date, now) > STORE_MAX_DAYS || daysAgo(o.date, now) < -1) continue;
    const k = `${o.storeId}|${o.ingredientId}`;
    const cur = latest.get(k);
    if (!cur || o.date > cur.date || (o.date === cur.date && o.source === 'manual')) latest.set(k, o);
  }
  const byBanner = new Map();
  for (const o of latest.values()) {
    (entry(o.ingredientId).stores ??= {})[o.storeId] = { c: o.cents, at: o.date, src: o.source };
    const b = bannerOf.get(o.storeId);
    if (!b) continue;
    const k = `${b}|${o.ingredientId}`;
    (byBanner.get(k) ?? byBanner.set(k, []).get(k)).push(o);
  }
  for (const [k, obs] of byBanner) {
    const [b, id] = k.split('|');
    (entry(id).banners ??= {})[b] = { c: median(obs.map((o) => o.cents)), at: obs.map((o) => o.date).sort().at(-1), src: 'median', n: obs.length };
  }
  const count = (t) => Object.values(ingredients).filter((e) => (t === 'bc_avg' ? e.bc_avg : e[t] && Object.keys(e[t]).length)).length;
  return {
    version: 1,
    asOf: new Date(now).toISOString(),
    ingredientCount: cat.ingredients.length,
    coverage: { bc_avg: count('bc_avg'), banners: count('banners'), stores: count('stores') },
    sources: {
      'statcan-18-10-0245': 'Statistics Canada, Table 18-10-0245-01, Monthly average retail prices, British Columbia. Statistics Canada Open Licence.',
      'open-prices': 'Open Prices by Open Food Facts, Open Database Licence (ODbL). https://prices.openfoodfacts.org',
      manual: 'Shelf prices recorded from receipts or store visits.',
    },
    ingredients,
  };
}

async function main() {
  const cat = catalog();
  const previous = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : null;
  const log = [];
  let bcAvg;
  try {
    bcAvg = statcanQuotes(await fetchStatcan());
    log.push(`StatCan: ${Object.keys(bcAvg).length} ingredients`);
  } catch (e) {
    bcAvg = Object.fromEntries(Object.entries(previous?.ingredients ?? {}).filter(([, v]) => v.bc_avg).map(([id, v]) => [id, { cents: v.bc_avg.c, period: v.bc_avg.at, match: v.bc_avg.match }]));
    log.push(`StatCan failed (${e.message}); kept ${Object.keys(bcAvg).length} previous`);
  }
  const observations = [];
  try {
    const items = await fetchOpenPrices();
    const matched = matchOpenPrices(items, cat);
    observations.push(...matched);
    log.push(`Open Prices: ${items.length} Canadian prices, ${matched.length} matched to app stores and ingredients`);
  } catch (e) {
    for (const [id, v] of Object.entries(previous?.ingredients ?? {}))
      for (const [storeId, s] of Object.entries(v.stores ?? {})) if (s.src === 'open-prices') observations.push({ storeId, ingredientId: id, cents: s.c, date: s.at, source: s.src });
    log.push(`Open Prices failed (${e.message}); kept previous`);
  }
  const manual = readManual(cat);
  if (manual.problems.length) { console.error(manual.problems.join('\n')); process.exit(1); }
  observations.push(...manual.ok);
  log.push(`Manual: ${manual.ok.length} prices`);
  const book = buildBook({ cat, bcAvg, observations });
  mkdirSync(new URL('.', OUT), { recursive: true });
  writeFileSync(OUT, JSON.stringify(book) + '\n');
  console.log(log.join('\n'));
  console.log(`Book: ${JSON.stringify(book.coverage)} of ${book.ingredientCount} ingredients`);
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
