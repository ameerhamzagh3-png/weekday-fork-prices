import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildBook } from '../src/build.mjs';
import { manualObservations } from '../src/manual.mjs';
import { matchOpenPrices } from '../src/openprices.mjs';
import { latestBC, statcanQuotes } from '../src/statcan.mjs';
import { catalog, readJson } from '../src/util.mjs';

const cat = catalog();
const NOW = Date.parse('2026-12-02T12:00:00Z');
const save = cat.stores.find((s) => s.bannerId === 'save-on');
const save2 = cat.stores.filter((s) => s.bannerId === 'save-on')[1];

test('every mapped id exists in the app catalog', () => {
  const ids = new Set(cat.ingredients.map((i) => i.id));
  for (const m of readJson('sources/statcan-map.json').map) assert.ok(ids.has(m.ingredientId), m.ingredientId);
  for (const r of readJson('sources/openprices-map.json').rules) assert.ok(ids.has(r.ingredientId), r.ingredientId);
});

test('StatCan: newest BC month per product, scaled to the app pack', () => {
  const csv = '"REF_DATE","GEO","Products","VALUE"\n"2026-08","British Columbia","Bacon, 500 grams","8.00"\n"2026-09","British Columbia","Bacon, 500 grams","8.40"\n"2026-09","Canada","Bacon, 500 grams","7.00"\n';
  const q = statcanQuotes(latestBC(csv));
  assert.deepEqual(q.bacon, { cents: 630, period: '2026-09', match: 'approx', product: 'Bacon, 500 grams' });
});

test('manual price checks are normalised to the app pack and validated', () => {
  const csv = `date,storeId,ingredientId,price,packQty,note\n2026-11-30,${save.id},bacon,7.50,500,receipt\n2026-11-30,nope,bacon,1,1,\n`;
  const { ok, problems } = manualObservations(csv, cat);
  assert.equal(ok[0].cents, 563); // 375 g pack from a 500 g price
  assert.match(problems[0], /unknown storeId/);
});

test('Open Prices: matched by OSM store id and category; discounted and unknown stores skipped', () => {
  const [type, id] = [save.id[4], save.id.slice(5)];
  const loc = { osm_type: { w: 'WAY', n: 'NODE', r: 'RELATION' }[type], osm_id: Number(id) };
  const items = [
    { id: 1, price: 4.99, date: '2026-11-20', location: loc, product: { categories_tags: ['en:bacon'], product_quantity: 375, product_quantity_unit: 'g' } },
    { id: 2, price: 1.0, date: '2026-11-20', price_is_discounted: true, location: loc, product: { categories_tags: ['en:bacon'], product_quantity: 375, product_quantity_unit: 'g' } },
    { id: 3, price: 4.99, date: '2026-11-20', location: { osm_type: 'WAY', osm_id: 1 }, product: { categories_tags: ['en:bacon'], product_quantity: 375, product_quantity_unit: 'g' } },
  ];
  const m = matchOpenPrices(items, cat);
  assert.equal(m.length, 1);
  assert.equal(m[0].cents, 499);
});

test('book: store prices, banner median for the chain, BC average; old prices dropped', () => {
  const obs = [
    { storeId: save.id, ingredientId: 'bacon', cents: 500, date: '2026-11-30', source: 'manual' },
    { storeId: save2.id, ingredientId: 'bacon', cents: 700, date: '2026-11-25', source: 'open-prices' },
    { storeId: save.id, ingredientId: 'penne', cents: 300, date: '2026-01-01', source: 'manual' },
  ];
  const b = buildBook({ cat, bcAvg: { bacon: { cents: 630, period: '2026-09', match: 'approx' } }, observations: obs, now: NOW });
  assert.equal(b.ingredients.bacon.stores[save.id].c, 500);
  assert.equal(b.ingredients.bacon.banners['save-on'].c, 600);
  assert.equal(b.ingredients.bacon.bc_avg.c, 630);
  assert.equal(b.ingredients.penne, undefined);
  assert.deepEqual(b.coverage, { bc_avg: 1, banners: 1, stores: 1 });
});
