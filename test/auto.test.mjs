import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkChanges } from '../scripts/check-muse-pr.mjs';
import { autoApprove, holdReason } from '../src/auto.mjs';

const NOW = Date.parse('2026-12-07T12:00:00Z');
const cfg = { enabled: true, minRows: 3, maxFlaggedShare: 0.2, maxRejectedShare: 0.5, maxDaysOld: 10 };
const rows = (file, states, date = '2026-12-06') => states.map((state, i) => ({ file, key: `${file}:${i + 2}`, state, obs: state === 'rejected' ? undefined : { date } }));

test('a normal Muse file is approved automatically', () => {
  const r = rows('2026-12-06-superstore.csv', ['accepted', 'accepted', 'accepted', 'accepted', 'rejected']);
  const { approved, held } = autoApprove(r, { files: new Set() }, cfg, NOW);
  assert.deepEqual([...approved], ['2026-12-06-superstore.csv']);
  assert.equal(held.size, 0);
});

test('unusual files wait for the owner, with the reason', () => {
  const f = '2026-12-06-tnt.csv';
  assert.match(holdReason(f, rows(f, ['accepted', 'accepted']), cfg, NOW), /only 2 rows/);
  assert.match(holdReason(f, rows(f, ['accepted', 'flagged', 'accepted', 'accepted']), cfg, NOW), /flagged/);
  assert.match(holdReason(f, rows(f, ['accepted', 'rejected', 'rejected', 'rejected']), cfg, NOW), /rejected/);
  assert.match(holdReason(f, rows(f, ['accepted', 'accepted', 'accepted'], '2026-12-20'), cfg, NOW), /future/);
  assert.match(holdReason(f, rows(f, ['accepted', 'accepted', 'accepted'], '2026-11-01'), cfg, NOW), /days old/);
  assert.match(holdReason('prices.csv', rows('prices.csv', ['accepted', 'accepted', 'accepted']), cfg, NOW), /file name/);
});

test('nothing is approved automatically when it is turned off, and owner approvals are left alone', () => {
  const r = rows('2026-12-06-walmart.csv', ['accepted', 'accepted', 'accepted']);
  assert.equal(autoApprove(r, { files: new Set() }, { ...cfg, enabled: false }, NOW).approved.size, 0);
  assert.equal(autoApprove(r, { files: new Set(['2026-12-06-walmart.csv']) }, cfg, NOW).approved.size, 0);
});

test('a Muse pull request may only add new price files', () => {
  const csv = 'date,ingredientId,productName,listedSize,listedUnit\n2026-12-06,onion,Onions,3,lb\n';
  const read = () => csv;
  assert.deepEqual(checkChanges([{ status: 'A', path: 'sources/muse/2026-12-06-save-on.csv' }], read), []);
  assert.equal(checkChanges([{ status: 'M', path: 'sources/muse/2026-12-03-save-on.csv' }], read).length, 1);
  assert.equal(checkChanges([{ status: 'A', path: 'sources/approvals.txt' }], read).length, 1);
  assert.equal(checkChanges([{ status: 'M', path: 'src/muse.mjs' }], read).length, 1);
  assert.equal(checkChanges([{ status: 'A', path: '.github/workflows/x.yml' }], read).length, 1);
  assert.match(checkChanges([{ status: 'A', path: 'sources/muse/2026-12-06-tnt.csv' }], () => 'date,price\n1,2\n')[0], /missing columns/);
  assert.match(checkChanges([], read)[0], /no changes/);
});
