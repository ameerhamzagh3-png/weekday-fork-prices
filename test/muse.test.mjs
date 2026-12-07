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
    row({ ingredientId: 'chicken_thigh', productName: 'Boneless Skinless Chicken Thighs', listedSize: '1', listedUnit: 'kg', pricingBasis: 'variable', shelfPrice: '9.00', unitPriceShown: '$13.20/1kg $5.99/1lb' }),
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
  ], { bcAvg: { eggs: { cents: 450 } }, last: new Map([[`${store.id}|butter|name:salted butter`, { cents: 549, key: "old.csv:2" }]]) });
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
  assert.equal(lastPrices(hist).get(`${store.id}|butter|sku:B2`).cents, 549);
  const known = knownProducts(hist);
  assert.equal(known.length, 5);
  const queue = collectionQueue(spec, ['superstore', 'tnt'], known);
  assert.deepEqual(queue.filter((q) => q.bannerId === 'superstore' && q.ingredientId === 'butter').map((q) => [q.action, q.sku]), [['refresh', 'A1'], ['refresh', 'B2']]);
  assert.equal(queue.filter((q) => q.bannerId === 'tnt' && q.action === 'find').length, spec.length);
});

test('real Superstore rows: sold-by-weight uses the per-kg price, not the estimated item price', () => {
  const [breast, tomato, onSaleWeighed, noUnit] = run([
    row({ ingredientId: 'chicken_breast', productName: 'Free From Boneless Skinless Chicken Breasts', listedSize: '1', listedUnit: 'kg', pricingBasis: 'variable', shelfPrice: '10.10', regularPrice: '10.10', unitPriceShown: '$21.58/1kg $9.79/1lb' }),
    row({ ingredientId: 'tomato', productName: 'Roma Tomatoes', listedSize: '1', listedUnit: 'kg', pricingBasis: 'variable', shelfPrice: '1.06', unitPriceShown: '$8.80/1kg $3.99/1lb' }),
    row({ ingredientId: 'tomato', productName: 'Roma Tomatoes', listedSize: '1', listedUnit: 'kg', pricingBasis: 'variable', shelfPrice: '1.06', onSale: 'yes', regularPrice: '1.20', unitPriceShown: '$8.80/1kg' }),
    row({ ingredientId: 'tomato', productName: 'Roma Tomatoes', listedSize: '1', listedUnit: 'kg', pricingBasis: 'variable', shelfPrice: '1.06' }),
  ]);
  assert.equal(breast.obs.cents, 2158); // 1 kg app pack at $21.58/kg
  assert.equal(tomato.obs.cents, 528); // 6 x 100 g at $8.80/kg
  assert.equal(onSaleWeighed.obs.cents, 598); // $8.80/kg on sale x 1.20 / 1.06 = $9.96/kg regular, 600 g
  assert.match(noUnit.reasons[0], /no per-kg/);
});

test('real Superstore rows: the unit price shown catches wrong sizes; sale rows match on the regular price', () => {
  const [butterSale, eggs, wrongSize, cilantro] = run([
    row({ ingredientId: 'butter', productName: 'Gay Lea Salted Butter', listedSize: '454', listedUnit: 'g', shelfPrice: '4.97', regularPrice: '8.29', promoPrice: '4.97', onSale: 'yes', unitPriceShown: '$1.83/100g' }),
    row({ ingredientId: 'eggs', productName: 'Large Size Eggs 12 Pack', listedSize: '1', listedUnit: 'dozen', shelfPrice: '4.26', unitPriceShown: '$0.36/1ea' }),
    row({ ingredientId: 'spaghetti', productName: 'Spaghetti', listedSize: '500', listedUnit: 'g', shelfPrice: '1.97', unitPriceShown: '$0.22/100g' }),
    row({ ingredientId: 'cilantro', productName: 'Cilantro', listedSize: '1', listedUnit: 'bunch', shelfPrice: '0.49', regularPrice: '0.99', onSale: 'yes', unitPriceShown: '$0.99/1ea' }),
  ]);
  assert.equal(butterSale.state, 'accepted');
  assert.equal(butterSale.obs.cents, 829);
  assert.equal(eggs.state, 'accepted');
  assert.match(wrongSize.reasons[0], /don't match the unit price/);
  assert.equal(cilantro.obs.cents, 99);
});

test('diced onions are not onions', () => {
  const [r] = run([row({ ingredientId: 'onion', productName: 'No Name Diced Onions', listedSize: '750', listedUnit: 'g', shelfPrice: '3.79' })]);
  assert.match(r.reasons[0], /diced/);
});

test('v1 price = what one app pack really costs: the cheapest mix of real packages', async () => {
  const { packPricePerKey } = await import('../src/muse.mjs');
  const res = run([
    row({ ingredientId: 'onion', productName: 'Yellow Onions, 3 lb Bag', listedSize: '1.36', listedUnit: 'kg', shelfPrice: '3.75', unitPriceShown: '$0.28/100g' }),
    row({ ingredientId: 'onion', productName: 'Yellow Onions, 10 lb bag', listedSize: '4.54', listedUnit: 'kg', shelfPrice: '4.24', regularPrice: '6.50', onSale: 'yes', unitPriceShown: '$0.14/100g' }),
    row({ ingredientId: 'chicken_thigh', productName: 'Halal Boneless Skinless Chicken Thighs', listedSize: '640', listedUnit: 'g', shelfPrice: '12.00', unitPriceShown: '$1.88/100g' }),
    row({ ingredientId: 'chicken_thigh', productName: 'Free From Boneless, Skinless Chicken Thighs', listedSize: '1', listedUnit: 'kg', pricingBasis: 'variable', shelfPrice: '20.88', unitPriceShown: '$28.64/1kg $12.99/1lb' }),
  ]);
  const target = (id) => S[id].buy.qty;
  const v1 = Object.fromEntries(packPricePerKey(res.map((r) => r.obs), target).map((o) => [o.ingredientId, o.cents]));
  assert.equal(v1.onion, 375); // the 3 lb bag, not 3 lb at the 10 lb bag's per-kg price
  assert.equal(v1.chicken_thigh, 2400); // two 640 g packs for 1.2 kg beat 1.2 kg by weight at $28.64/kg
});

test('Muse habits: "no" multipack, sizes like 8x71 g, herbs and buns by weight, bags of lemons', () => {
  const res = run([
    row({ ingredientId: 'burger_bun', productName: 'Hamburger Buns', listedSize: '540', listedUnit: 'g', multipack: 'no', shelfPrice: '2.49', unitPriceShown: '$0.46/100g' }),
    row({ ingredientId: 'burger_bun', productName: 'Burger Buns Gigantico', listedSize: '8x71.0', listedUnit: 'g', multipack: 'yes', shelfPrice: '4.29', unitPriceShown: '$0.76/100g' }),
    row({ ingredientId: 'basil', productName: 'Fresh Basil', listedSize: '28', listedUnit: 'g', shelfPrice: '2.49' }),
    row({ ingredientId: 'lemon', productName: 'Lemons, 3 lb bag', listedSize: '1.36', listedUnit: 'kg', shelfPrice: '4.99' }),
    row({ ingredientId: 'sriracha', productName: 'Huy Fong Sriracha Sauce', listedSize: '714', listedUnit: 'ml', shelfPrice: '7.49', unitPriceShown: '$1.05 / 100ml' }),
    row({ ingredientId: 'corn', productName: 'Peaches N Cream Corn', listedSize: '750', listedUnit: 'g', multipack: 'no', shelfPrice: '3.00' }),
    row({ ingredientId: 'cucumber', productName: 'English Cucumber 3Ct', listedSize: '3', listedUnit: 'each', multipack: '3', shelfPrice: '3.77', unitPriceShown: '$1.26/1ea' }),
  ]);
  assert.deepEqual(states(res), ['accepted', 'accepted', 'accepted', 'accepted', 'accepted', 'accepted', 'rejected']);
  assert.deepEqual(res[1].obs.pack, { amount: 8, cents: 429, listed: '8 x 71.0 g' });
});

test('weighed items on sale: the regular per-kg price follows from the regular and sale item prices', () => {
  const [ginger, noRegular] = run([
    row({ ingredientId: 'ginger', productName: 'Ginger', listedSize: '1', listedUnit: 'kg', pricingBasis: 'variable', shelfPrice: '0.46', regularPrice: '0.91', promoPrice: '0.46', onSale: 'yes', unitPriceShown: '$2.18/1kg $0.99/1lb' }),
    row({ ingredientId: 'ginger', productName: 'Ginger', listedSize: '1', listedUnit: 'kg', pricingBasis: 'variable', shelfPrice: '0.46', onSale: 'yes', unitPriceShown: '$2.18/1kg' }),
  ]);
  assert.equal(ginger.state, 'accepted');
  assert.equal(ginger.obs.cents, 43); // 100 g at $4.31/kg
  assert.equal(noRegular.state, 'rejected');
});

test('Japanese miso is not Korean doenjang', () => {
  const [r] = run([row({ ingredientId: 'doenjang', productName: 'Hanamaruki Red Soybean Paste', listedSize: '500', listedUnit: 'g', shelfPrice: '5.89' })]);
  assert.equal(r.state, 'rejected');
});

test('Save-On habits: name split into brand, multi-buy deals, 3-packs, gluten-free pasta', () => {
  const res = run([
    row({ ingredientId: 'broccoli', brand: 'Broccoli', productName: 'Crowns, Fresh', listedSize: '1', listedUnit: 'kg', pricingBasis: 'variable', shelfPrice: '2.46', unitPriceShown: '$0.88/100g' }),
    row({ ingredientId: 'lemon', productName: 'Lemons - Large, Fresh, 1 Each', listedSize: '1', listedUnit: 'each', multipack: '4', shelfPrice: '0.99', regularPrice: '1.49', onSale: 'yes' }),
    row({ ingredientId: 'cucumber', brand: 'Windset Farms', productName: 'Windset Farms - Long English Cucumbers, 3Pk', listedSize: '1', listedUnit: 'each', shelfPrice: '7.99' }),
    row({ ingredientId: 'macaroni', brand: 'Barilla', productName: 'Barilla - Gluten Free Elbows Macaroni Pasta, 340 Gram', listedSize: '340', listedUnit: 'g', shelfPrice: '4.49' }),
    row({ ingredientId: 'lemon', productName: 'Lemons - Large, Fresh, 1 Each', listedSize: '1', listedUnit: 'each', shelfPrice: '1.49' }),
  ]);
  assert.deepEqual(states(res), ['accepted', 'rejected', 'rejected', 'rejected', 'accepted']);
  assert.match(res[1].reasons[0], /1 Each/);
  assert.match(res[2].reasons[0], /3-pack/);
  assert.match(res[3].reasons[0], /gluten/);
});

test('Walmart habits: unit prices in cents, singles with a weight range, brand words never exclude', () => {
  const res = run([
    row({ ingredientId: 'potato_russet', brand: 'Unbranded', productName: 'Potato, Russet, Sold in singles, 0.30 - 0.33 KG', listedSize: '1', listedUnit: 'kg', pricingBasis: 'variable', shelfPrice: '2.80', unitPriceShown: '28.0 ¢/100g' }),
    row({ ingredientId: 'orange', brand: 'Sun Candy', productName: 'Cara Cara Oranges, 3 lb Bag', listedSize: '3', listedUnit: 'lb', shelfPrice: '7.97' }),
  ]);
  assert.deepEqual(states(res), ['accepted', 'accepted']);
  assert.equal(res[0].obs.cents, 636); // 2.27 kg at $2.80/kg
});

test('sales: the sale price and its last day travel with the package; expired sales leave the book', () => {
  const [butter, weighed, noEnd, badEnd, misread] = run([
    row({ ingredientId: 'butter', productName: 'Gay Lea Salted Butter', listedSize: '454', listedUnit: 'g', shelfPrice: '4.97', regularPrice: '8.29', promoPrice: '4.97', onSale: 'yes', unitPriceShown: '$1.83/100g', saleEnds: '2026-12-09' }),
    row({ ingredientId: 'ginger', productName: 'Ginger', listedSize: '1', listedUnit: 'kg', pricingBasis: 'variable', shelfPrice: '0.46', regularPrice: '0.91', promoPrice: '0.46', onSale: 'yes', unitPriceShown: '$2.18/1kg', saleEnds: '2026-12-08' }),
    row({ ingredientId: 'butter', productName: 'No Name Salted Butter', listedSize: '454', listedUnit: 'g', shelfPrice: '5.49', regularPrice: '5.99', onSale: 'yes', unitPriceShown: '$1.21/100g' }),
    row({ ingredientId: 'butter', productName: 'Lactantia Salted Butter', listedSize: '454', listedUnit: 'g', shelfPrice: '5.49', regularPrice: '5.99', onSale: 'yes', unitPriceShown: '$1.21/100g', saleEnds: 'next week' }),
    row({ ingredientId: 'butter', productName: 'Compliments Salted Butter', listedSize: '454', listedUnit: 'g', shelfPrice: '1.00', regularPrice: '5.99', onSale: 'yes', unitPriceShown: '$1.32/100g' }),
  ]);
  assert.deepEqual(butter.obs.pack.sale, { cents: 497, until: '2026-12-09' });
  assert.equal(butter.obs.pack.cents, 829);
  assert.deepEqual(weighed.obs.pack.sale, { cents: Math.round(weighed.obs.pack.cents * (0.46 / 0.91)), until: '2026-12-08' });
  assert.equal(noEnd.obs.pack.sale.until, '2026-12-08'); // a flyer week from the reading
  assert.equal(badEnd.state, 'rejected');
  assert.equal(misread.state, 'flagged');

  const hist = fromHistory([{ key: 'k', date: '2026-12-02', storeId: store.id, bannerId: 'superstore', ingredientId: 'butter', sku: '', brand: '', productName: 'Gay Lea Salted Butter', cents: '829', packAmount: '454', packCents: '829', perUnit: '', listed: '454 g', url: '', saleCents: '497', saleUntil: '2026-12-09' }]);
  assert.deepEqual(hist[0].pack.sale, { cents: 497, until: '2026-12-09' });
  const v1 = buildBook({ cat, bcAvg: {}, observations: [{ storeId: store.id, ingredientId: 'butter', cents: 829, date: '2026-12-02', source: 'muse' }], now: NOW });
  const during = buildBookV2({ v1, cat, spec, museObservations: hist, now: NOW });
  const after = buildBookV2({ v1, cat, spec, museObservations: hist, now: Date.parse('2026-12-10T12:00:00Z') });
  assert.equal(during.ingredients.butter.stores[store.id].packs[0].sc, 497);
  assert.equal(during.ingredients.butter.stores[store.id].packs[0].su, '2026-12-09');
  assert.equal(after.ingredients.butter.stores?.[store.id]?.packs?.[0]?.sc, undefined);
});

test('deals queue: each chain gets the watched ingredients, with known products to open directly', async () => {
  const { dealsQueue } = await import('../src/history.mjs');
  const known = [{ bannerId: 'superstore', ingredientId: 'butter', sku: '1', productName: 'Salted Butter', url: 'u', lastSeen: '2026-12-02' }];
  const rows = dealsQueue(spec, ['superstore', 'walmart'], known, [{ id: 'butter' }, { id: 'nope' }]);
  assert.deepEqual(rows.map((r) => [r.bannerId, r.ingredientId, r.sku]), [['superstore', 'butter', '1'], ['walmart', 'butter', '']]);
});
