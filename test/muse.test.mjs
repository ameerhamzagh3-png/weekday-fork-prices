import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildBook, buildBookV2 } from '../src/build.mjs';
import { collectionQueue, fromHistory, knownProducts, lastPrices } from '../src/history.mjs';
import { amountIn, cheapestPerKey, importMuseRows, isPublished, readApprovals } from '../src/muse.mjs';
import { buildSpec } from '../src/spec.mjs';
import { catalog } from '../src/util.mjs';

const cat = catalog();
const spec = buildSpec(cat.ingredients);
const S = Object.fromEntries(spec.map((s) => [s.ingredientId, s]));
const store = cat.stores.find((s) => s.bannerId === 'superstore');
const NOW = Date.parse('2026-12-02T12:00:00Z');
const row = (o) => ({ date: '2026-12-02', storeId: store.id, bannerId: '', onSale: 'no', url: '', regularPrice: '', ...o });
const run = (rows, ctx = {}) => importMuseRows(rows, { spec, stores: cat.stores, file: 'f.csv', ...ctx });
const states = (res) => res.map((r) => r.state);

test('spec: every app ingredient has a row with a target and must-words', () => {
  assert.equal(spec.length, cat.ingredients.length);
  for (const s of spec) {
    assert.ok(s.buy.qty > 0 && ['g', 'ml', 'count'].includes(s.buy.measure), s.ingredientId);
    assert.ok(s.must.length > 0, s.ingredientId);
  }
  assert.deepEqual(S.coconut_milk.buy, { measure: 'ml', qty: 400, text: '1 can, 400 ml', perCount: 400 });
  assert.equal(S.cumin.buy.measure, 'g');
});

test('a 1.4 kg family pack is scaled to the app pack (1.2 kg boneless thighs) and keeps the real package', () => {
  const [r] = run([row({ ingredientId: 'chicken_thigh', sku: '2100', productName: 'PC Boneless Skinless Chicken Thighs Value Pack', listedSize: '1.4', listedUnit: 'kg', shelfPrice: '16.80' })]);
  assert.equal(r.state, 'accepted');
  assert.equal(r.obs.cents, 1440); // $12.00/kg x 1.2 kg
  assert.deepEqual(r.obs.pack, { amount: 1400, cents: 1680, listed: '1.4 kg' });
});

test('units: lb, L, per-kg produce, dozens, multipacks, cans and variable weight', () => {
  assert.equal(Math.round(amountIn({ measure: 'g', qty: 454 }, 1, 'lb')), 454);
  assert.equal(amountIn({ measure: 'ml', qty: 2000 }, 2, 'L'), 2000);
  assert.equal(amountIn({ measure: 'count', qty: 12 }, 1, 'dozen'), 12);
  assert.equal(amountIn(S.coconut_milk.buy, 4, 'can'), 1600);
  assert.equal(amountIn({ measure: 'count', qty: 1 }, 1, 'kg', 200), 5);
  const [multi, variable, avocado] = run([
    row({ ingredientId: 'coconut_milk', productName: 'Coconut Milk', listedSize: '400', listedUnit: 'ml', multipack: '4', shelfPrice: '6.00' }),
    row({ ingredientId: 'chicken_thigh', productName: 'Boneless Skinless Chicken Thighs', listedSize: '1', listedUnit: 'kg', pricingBasis: 'variable', shelfPrice: '13.20' }),
    row({ ingredientId: 'avocado', productName: 'Avocados', listedSize: '1', listedUnit: 'kg', shelfPrice: '6.00' }),
  ]);
  assert.equal(multi.obs.cents, 150);
  assert.deepEqual(multi.obs.pack, { amount: 1600, cents: 600, listed: '4 x 400 ml' });
  assert.equal(variable.obs.cents, 1584);
  assert.deepEqual(variable.obs.pack, { perUnit: true, amount: 1200, cents: 1584 });
  assert.equal(avocado.obs.cents, 120);
});

test('certain problems are rejected; unusual prices are flagged, not rejected', () => {
  const res = run([
    row({ ingredientId: 'chicken_thigh', productName: 'Bone-In Chicken Thighs', listedSize: '1', listedUnit: 'kg', shelfPrice: '9' }),
    row({ ingredientId: 'chicken_thigh', productName: 'Boneless Chicken Thighs, Teriyaki Marinated', listedSize: '1', listedUnit: 'kg', shelfPrice: '9' }),
    row({ ingredientId: 'cumin', productName: 'Ground Cumin', listedSize: '1', listedUnit: 'kg', shelfPrice: '30' }),
    row({ ingredientId: 'butter', productName: 'Salted Butter', listedSize: '454', listedUnit: 'g', shelfPrice: '4.99', onSale: 'yes' }),
    row({ ingredientId: 'butter', productName: 'Salted Butter', listedSize: '454', listedUnit: 'g', shelfPrice: '4.99', available: 'no' }),
    row({ ingredientId: 'butter', productName: 'Salted Butter', listedSize: '', listedUnit: 'g', shelfPrice: '4.99' }),
    row({ ingredientId: 'eggs', productName: 'Large Eggs', listedSize: '12', listedUnit: 'each', shelfPrice: '40' }),
    row({ ingredientId: 'butter', productName: 'Salted Butter', listedSize: '454', listedUnit: 'g', shelfPrice: '9.99' }),
  ], { bcAvg: { eggs: { cents: 450 } }, last: new Map([[`${store.id}|butter`, { cents: 549, key: 'old.csv:2' }]]) });
  assert.deepEqual(states(res), ['rejected', 'rejected', 'rejected', 'rejected', 'rejected', 'rejected', 'flagged', 'flagged']);
  assert.deepEqual(res.map((r) => r.reasons[0].split(' ').slice(0, 3).join(' ')), [
    'name lacks "boneless"', 'name contains "marinated"', 'size 1 kg', 'on sale and', 'not available', 'missing listedSize', '$40.00 is more', '$9.99 vs $5.49',
  ]);
});

test('staging: nothing is published until the file is approved; flagged rows need their own approval', () => {
  const res = run([
    row({ ingredientId: 'butter', productName: 'No Name Salted Butter', listedSize: '454', listedUnit: 'g', shelfPrice: '5.49' }),
    row({ ingredientId: 'eggs', productName: 'Large Eggs', listedSize: '12', listedUnit: 'each', shelfPrice: '40' }),
  ], { bcAvg: { eggs: { cents: 450 } } });
  const none = readApprovals('# nothing yet\n');
  const file = readApprovals('f.csv\n');
  const both = readApprovals('f.csv\nf.csv:3  # checked, genuine\n');
  assert.deepEqual(res.map((r) => isPublished(r, none)), [false, false]);
  assert.deepEqual(res.map((r) => isPublished(r, file)), [true, false]);
  assert.deepEqual(res.map((r) => isPublished(r, both)), [true, true]);
});

test('history: cheapest per store for v1, known products, queue and real packages for v2', () => {
  const res = run([
    row({ ingredientId: 'butter', sku: 'A1', productName: 'Lactantia Salted Butter', listedSize: '454', listedUnit: 'g', shelfPrice: '6.49' }),
    row({ ingredientId: 'butter', sku: 'B2', productName: 'No Name Salted Butter', listedSize: '454', listedUnit: 'g', shelfPrice: '5.49' }),
    row({ ingredientId: 'chicken_thigh', sku: 'C3', productName: 'Boneless Skinless Chicken Thighs Value Pack', listedSize: '1.4', listedUnit: 'kg', shelfPrice: '16.80' }),
    row({ ingredientId: 'chicken_thigh', sku: 'C4', productName: 'Boneless Skinless Chicken Thighs', listedSize: '700', listedUnit: 'g', shelfPrice: '9.10' }),
    row({ storeId: '', bannerId: 'walmart', ingredientId: 'butter', sku: 'W9', productName: 'Great Value Butter', listedSize: '454', listedUnit: 'g', shelfPrice: '5.27' }),
  ]);
  const hist = res.map((r) => ({ key: r.key, date: r.obs.date, storeId: r.obs.storeId ?? '', bannerId: r.obs.bannerId, ingredientId: r.obs.ingredientId, sku: r.obs.sku, brand: '', productName: r.obs.ref, cents: String(r.obs.cents), packAmount: String(r.obs.pack.amount), packCents: String(r.obs.pack.cents), perUnit: '', listed: r.obs.pack.listed, url: '' }));
  const obs = fromHistory(hist);
  const v1 = buildBook({ cat, bcAvg: {}, observations: cheapestPerKey(obs), now: NOW });
  assert.equal(v1.ingredients.butter.stores[store.id].c, 549);
  assert.equal(v1.ingredients.butter.banners.walmart.c, 527);
  assert.equal(v1.ingredients.chicken_thigh.stores[store.id].c, 1440);
  const v2 = buildBookV2({ v1, cat, spec, museObservations: obs, now: NOW });
  assert.equal(v2.version, 2);
  assert.equal(v1.version, 1);
  assert.deepEqual(v2.ingredients.chicken_thigh.stores[store.id].packs.map((p) => [p.q, p.c]), [[1400, 1680], [700, 910]]);
  assert.equal(v2.ingredients.butter.banners.walmart.packs[0].sku, 'W9');
  assert.equal(lastPrices(hist).get(`${store.id}|butter`).cents, 549);
  const known = knownProducts(hist);
  assert.equal(known.length, 5);
  const queue = collectionQueue(spec, ['superstore', 'tnt'], known);
  assert.deepEqual(queue.filter((q) => q.bannerId === 'superstore' && q.ingredientId === 'butter').map((q) => [q.action, q.sku]), [['refresh', 'A1'], ['refresh', 'B2']]);
  assert.equal(queue.filter((q) => q.bannerId === 'tnt' && q.action === 'find').length, spec.length);
});
