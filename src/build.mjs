#!/usr/bin/env node
// Builds the price files the Weekday Fork app reads:
//   public/v1/book.json : one price per app pack, by tier (unchanged format; installed apps read it)
//   public/v2/book.json : the same, plus the real packages each store or chain sells (sizes and whole-package prices)
// Tiers:
//   store  : a shelf price seen at that store in the last 90 days (Muse, Open Prices, manual price checks)
//   banner : median of the chain's recent prices (store prices plus chain-wide online prices from Muse)
//   bc_avg : Statistics Canada monthly BC average
// Muse files are staged: only rows the owner approved (sources/approvals.txt) are published, and once published they
// live in history/observations.csv. A source that fails keeps its previous values, so one outage never wipes prices.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { DEALS_COLUMNS, KNOWN_COLUMNS, QUEUE_COLUMNS, appendHistory, collectionQueue, dealsQueue, fromHistory, knownProducts, lastPrices, readHistory, toCsv } from './history.mjs';
import { autoApprove, readAutoConfig } from './auto.mjs';
import { householdKey, householdObservations, readLatest } from './household.mjs';
import { readManual } from './manual.mjs';
import { isPublished, packPricePerKey, readApprovals, readMuse } from './muse.mjs';
import { fetchOpenPrices, matchOpenPrices } from './openprices.mjs';
import { buildSpec } from './spec.mjs';
import { fetchStatcan, statcanQuotes } from './statcan.mjs';
import { catalog, daysAgo, median } from './util.mjs';

export const STORE_MAX_DAYS = 90;
const OUT = new URL('../public/v1/book.json', import.meta.url);
const OUT_V2 = new URL('../public/v2/book.json', import.meta.url);
const APPROVALS = new URL('../sources/approvals.txt', import.meta.url);

/** Pure: turns source data into the v1 book. */
export function buildBook({ cat, bcAvg, observations, now = Date.now() }) {
  const bannerOf = new Map(cat.stores.map((s) => [s.id, s.bannerId]));
  const ingredients = {};
  const entry = (id) => (ingredients[id] ??= {});
  for (const [id, q] of Object.entries(bcAvg)) entry(id).bc_avg = { c: q.cents, at: q.period, src: 'statcan-18-10-0245', match: q.match };

  // Newest observation per store (or chain-wide) and ingredient, within the window.
  const latest = new Map();
  for (const o of observations) {
    if (daysAgo(o.date, now) > STORE_MAX_DAYS || daysAgo(o.date, now) < -1) continue;
    const k = `${o.storeId ?? `banner:${o.bannerId}`}|${o.ingredientId}`;
    const cur = latest.get(k);
    if (!cur || o.date > cur.date || (o.date === cur.date && o.source === 'manual')) latest.set(k, o);
  }
  const byBanner = new Map();
  for (const o of latest.values()) {
    if (o.storeId) (entry(o.ingredientId).stores ??= {})[o.storeId] = { c: o.cents, at: o.date, src: o.source };
    const b = o.storeId ? bannerOf.get(o.storeId) : o.bannerId;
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
      households: 'Shelf prices entered by at least 3 app households that agree within 15%, combined anonymously and approved by the owner.',
      muse: "Shelf prices read from retailer websites by the owner's Muse agent, converted and checked by this engine.",
    },
    ingredients,
  };
}

/**
 * Pure: the v2 book is the v1 book plus `packs` on store and chain entries: the packages actually sold, newest
 * sighting per product, up to 4, cheapest per unit first. `q` is the package size in the ingredient's base unit
 * (the unit of its app pack), `c` the whole-package regular price in cents; `per: true` means sold by weight, so `c`
 * is the price of `q` and any amount can be bought. On sale: `sc` the sale price of the package and `su` the last day
 * of the sale (older app builds ignore both).
 */
export function buildBookV2({ v1, cat, spec, museObservations, now = Date.now() }) {
  const ing = new Map(cat.ingredients.map((i) => [i.id, i]));
  const specOf = new Map(spec.map((s) => [s.ingredientId, s]));
  const bannerOf = new Map(cat.stores.map((s) => [s.id, s.bannerId]));
  const groups = new Map();
  const today = new Date(now).toISOString().slice(0, 10);
  for (const o of museObservations) {
    if (daysAgo(o.date, now) > STORE_MAX_DAYS || daysAgo(o.date, now) < -1) continue;
    const i = ing.get(o.ingredientId), s = specOf.get(o.ingredientId);
    if (!i || !s || !(o.pack?.amount > 0)) continue;
    // A sale still running today: `sc` sale price of the whole package (cents), `su` its last day. Expired ones drop out
    // at the next daily build.
    const sale = o.pack.sale && o.pack.sale.until >= today ? { sc: o.pack.sale.cents, su: o.pack.sale.until } : {};
    const pack = { q: +((o.pack.amount / s.buy.qty) * i.packQty).toFixed(3), c: o.pack.cents, ...sale, ...(o.pack.perUnit ? { per: true } : {}), ...(o.pack.listed && !o.pack.perUnit ? { l: o.pack.listed } : {}), name: o.ref, sku: o.sku ?? undefined, at: o.date };
    const product = o.sku || o.ref.toLowerCase();
    const keys = [`banner|${o.bannerId ?? bannerOf.get(o.storeId)}|${o.ingredientId}`, ...(o.storeId ? [`store|${o.storeId}|${o.ingredientId}`] : [])];
    for (const k of keys) {
      const g = groups.get(k) ?? groups.set(k, new Map()).get(k);
      const cur = g.get(product);
      if (!cur || pack.at >= cur.at) g.set(product, pack);
    }
  }
  const v2 = structuredClone(v1);
  v2.version = 2;
  for (const [k, g] of groups) {
    const [kind, where, id] = k.split('|');
    const packs = [...g.values()].sort((a, b) => a.c / a.q - b.c / b.q).slice(0, 4);
    const target = kind === 'store' ? v2.ingredients[id]?.stores?.[where] : v2.ingredients[id]?.banners?.[where];
    if (target) target.packs = packs;
  }
  return v2;
}

async function main() {
  const cat = catalog();
  const spec = buildSpec(cat.ingredients);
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

  // Muse: check every staged row, publish the approved ones into history, then price from history.
  const history = readHistory();
  const rows = readMuse({ spec, stores: cat.stores, bcAvg, last: lastPrices(history) });
  const approvals = readApprovals(existsSync(APPROVALS) ? readFileSync(APPROVALS, 'utf8') : '');
  const auto = autoApprove(rows, approvals, readAutoConfig());
  for (const f of auto.approved) approvals.files.add(f);
  log.push(`Auto-approved: ${auto.approved.size} files; held: ${auto.held.size}`);
  const published = rows.filter((r) => isPublished(r, approvals)).map((r) => r.obs);
  const { all, added } = appendHistory(history, published);
  const museObs = fromHistory(all);
  const targetOf = new Map(spec.map((s) => [s.ingredientId, s.buy.qty]));
  observations.push(...packPricePerKey(museObs, (id) => targetOf.get(id)));
  log.push(`Muse: ${rows.length} rows; ${added} newly published; ${all.length} in history`);
  const household = readLatest().proposals ?? [];
  const householdObs = householdObservations(household, approvals.rows);
  observations.push(...householdObs);
  log.push(`Households: ${household.length} proposals, ${householdObs.length} approved`);

  const book = buildBook({ cat, bcAvg, observations });
  const v2 = buildBookV2({ v1: book, cat, spec, museObservations: museObs });
  for (const [file, data] of [[OUT, book], [OUT_V2, v2]]) {
    mkdirSync(new URL('.', file), { recursive: true });
    writeFileSync(file, JSON.stringify(data) + '\n');
  }
  const known = knownProducts(all);
  writeFileSync(new URL('../muse/known-products.csv', import.meta.url), toCsv(KNOWN_COLUMNS, known));
  const dealsFile = new URL('../catalog/deal-items.json', import.meta.url);
  const dealsJson = existsSync(dealsFile) ? JSON.parse(readFileSync(dealsFile, 'utf8')) : {};
  const dealItems = dealsJson.items ?? [];
  writeFileSync(new URL('../muse/queue.csv', import.meta.url), toCsv(QUEUE_COLUMNS, collectionQueue(spec, [...new Set(cat.stores.map((s) => s.bannerId))].sort(), known, dealsJson.usage ?? {})));
  writeFileSync(new URL('../muse/deals-queue.csv', import.meta.url), toCsv(DEALS_COLUMNS, dealsQueue(spec, [...new Set(cat.stores.map((s) => s.bannerId))].sort(), known, dealItems)));
  writeReport({ cat, rows, approvals, bcAvg, all, household, auto });
  console.log(log.join('\n'));
  console.log(`Book: ${JSON.stringify(book.coverage)} of ${book.ingredientCount} ingredients`);
}

/** reports/import.md: what needs the owner (approvals, flags), what was rejected and why, and what is unpriced. */
function writeReport({ cat, rows, approvals, bcAvg, all, household = [], auto = { approved: new Set(), held: new Map() } }) {
  const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
  const by = (st) => rows.filter((r) => r.state === st);
  const waitingFiles = [...new Set(by('accepted').filter((r) => !approvals.files.has(r.file)).map((r) => r.file))];
  const flagged = by('flagged').filter((r) => !approvals.rows.has(r.key));
  const priced = new Set([...Object.keys(bcAvg), ...all.map((h) => h.ingredientId)]);
  const missing = cat.ingredients.filter((i) => !priced.has(i.id));
  const table = (list, extra) => ['| Row | Ingredient | Product | ' + extra + ' |', '|---|---|---|---|', ...list.map((r) => `| ${esc(r.key)} | ${esc(r.ingredientId)} | ${esc(r.productName)} | ${esc(r.reasons?.join('; ') ?? '')} |`)];
  const lines = [
    '# Price import report', '', `Built ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC.`, '',
    `- Rows in Muse files: **${rows.length}**: ${by('accepted').length} passed, ${by('flagged').length} flagged, ${by('rejected').length} rejected`,
    `- Published prices in history: **${all.length}**`,
    `- Ingredients with no published price yet (Muse or Statistics Canada): **${missing.length}** of ${cat.ingredients.length}`, '',
    '## Approved automatically', '',
    'Muse files that passed the checks in `sources/auto-approve.json`. Their accepted rows are published; flagged rows still wait below.', '',
    auto.approved.size ? [...auto.approved].sort().map((f) => `- \`${f}\``).join('\n') : 'None this run.', '',
    '## Waiting for your approval', '',
    ...(auto.held.size ? ['Held back from automatic approval:', '', ...[...auto.held].sort().map(([f, why]) => `- \`${f}\`: ${why}`), ''] : []),
    'Add each file name on its own line in',
    '`sources/approvals.txt` (and, for a flagged row you checked, its `file.csv:line`).', '',
    waitingFiles.length ? waitingFiles.map((f) => `- \`${f}\`: ${by('accepted').filter((r) => r.file === f).length} rows ready`).join('\n') : 'Nothing waiting.', '',
    '## Household prices waiting', '',
    'Prices from 3 or more app households at one store that agree within 15% (anonymous totals only). To publish one,',
    'add its key on its own line in `sources/approvals.txt`.', '',
    ...(household.filter((p) => !approvals.rows.has(householdKey(p))).length
      ? ['| Key | Households | Price (app pack) | Latest |', '|---|---|---|---|', ...household.filter((p) => !approvals.rows.has(householdKey(p))).map((p) => `| ${householdKey(p)} | ${p.households} | $${(p.cents / 100).toFixed(2)} | ${p.date} |`)]
      : ['None.']), '',
    '## Flagged for review', '', 'Unusual but possibly genuine prices. Check the product page, then approve the row or leave it out.', '',
    ...(flagged.length ? table(flagged, 'Why') : ['None.']), '',
    '## Rejected rows', '', 'Fix the row (or the spec in `sources/spec-overrides.json`) and upload again.', '',
    ...(by('rejected').length ? table(by('rejected'), 'Reason') : ['None.']), '',
    '## No published price yet', '', 'Approved Muse rows and Statistics Canada averages count; staged files do not.', '', missing.map((i) => `\`${i.id}\``).join(', ') || 'None.', '',
  ];
  mkdirSync(new URL('../reports/', import.meta.url), { recursive: true });
  writeFileSync(new URL('../reports/import.md', import.meta.url), lines.join('\n'));
}

if (import.meta.url === `file://${process.argv[1]}`) await main();
