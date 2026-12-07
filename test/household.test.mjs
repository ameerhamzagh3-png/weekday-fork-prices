import { test } from 'node:test';
import assert from 'node:assert/strict';
import { householdKey, householdObservations, householdProposals } from '../src/household.mjs';
import { readApprovals } from '../src/muse.mjs';

const row = (o) => ({ store_id: 'osm-1', ingredient_id: 'chicken_thigh', households: 3, median_cents_per_unit: 1.2, min_cents_per_unit: 1.15, max_cents_per_unit: 1.3, latest: '2026-12-05T18:00:00Z', ...o });
const qty = () => 1000;

test('proposes a store price only when 3+ households agree within 15%', () => {
  assert.deepEqual(householdProposals([row()], qty), [{ storeId: 'osm-1', ingredientId: 'chicken_thigh', households: 3, cents: 1200, date: '2026-12-05' }]);
  assert.equal(householdProposals([row({ households: 2 })], qty).length, 0);
  assert.equal(householdProposals([row({ max_cents_per_unit: 1.5 })], qty).length, 0);
  assert.equal(householdProposals([row({ store_id: null })], qty).length, 0);
});

test('publishes only what the owner approved', () => {
  const p = householdProposals([row(), row({ ingredient_id: 'onion' })], qty);
  const approvals = readApprovals(`2026-12-02-superstore.csv\n${householdKey(p[0])}  # checked\n`);
  assert.equal(approvals.files.has(householdKey(p[0])), false);
  const obs = householdObservations(p, approvals.rows);
  assert.deepEqual(obs, [{ storeId: 'osm-1', ingredientId: 'chicken_thigh', cents: 1200, date: '2026-12-05', source: 'households' }]);
});
