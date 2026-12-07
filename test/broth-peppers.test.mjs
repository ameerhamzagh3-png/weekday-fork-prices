import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildSpec } from '../src/spec.mjs';
import { nameProblem } from '../src/muse.mjs';

const spec = Object.fromEntries(buildSpec().map((s) => [s.ingredientId, s]));

test('stock accepts broth cartons, not powders or bone broth', () => {
  assert.equal(nameProblem(spec.chicken_stock, 'No Name Chicken Broth'), null);
  assert.equal(nameProblem(spec.chicken_stock, 'Chicken Stock'), null);
  assert.equal(nameProblem(spec.veg_stock, "Campbell's Ready to Use Vegetable Broth"), null);
  assert.equal(nameProblem(spec.beef_stock, 'Beef Broth, Reduced Sodium'), null);
  assert.notEqual(nameProblem(spec.chicken_stock, 'Knorr Chicken Broth Powder'), null);
  assert.notEqual(nameProblem(spec.chicken_stock, 'Chicken Bone Broth'), null);
  assert.notEqual(nameProblem(spec.veg_stock, 'Chicken Broth'), null);
});

test('bell pepper accepts sweet coloured peppers, not hot or ground ones', () => {
  for (const n of ['Red Peppers', 'Sweet Green Peppers', 'Red Field Peppers, 4-Pack', 'Yellow Bell Pepper', 'Orange Peppers']) assert.equal(nameProblem(spec.bell_pepper, n), null, n);
  for (const n of ['Red Chili Peppers', 'Green Jalapeno Peppers', 'Hot Banana Peppers', 'Roasted Red Peppers', 'Ground Black Pepper', 'Red Pepper Flakes']) assert.notEqual(nameProblem(spec.bell_pepper, n), null, n);
});
