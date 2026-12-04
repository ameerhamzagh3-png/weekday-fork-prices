// The shopping spec: for every app ingredient, what to buy, what to search for, and how to recognise the right
// product. Generated from catalog/ingredients.json + sources/spec-overrides.json, so new recipes and ingredients get
// rows automatically (npm run sync, then npm run spec). Muse follows it; the import (src/muse.mjs) re-checks it.
import { readJson } from './util.mjs';

const GENERIC = new Set(['fresh', 'dry', 'dried', 'canned', 'raw', 'lean', 'plain', 'natural', 'prepared', 'shelf', 'stable', 'whole', 'mild', 'old', 'small', 'large', 'baby', 'thin', 'sliced', 'shredded', 'diced', 'pitted', 'roasted', 'unsalted', 'toasted', 'liquid', 'medium', 'cleaned', 'steamed', 'split', 'fully', 'cooked', 'may', 'contain', 'lard', 'can', 'and', 'with', 'in', 'of', 'the', 'a', 'flat', 'leaf', 'crusty', 'all', 'purpose', 'ground',
  // Online grocery names usually leave these out (the aisle says frozen; the brand says Chinese).
  'frozen', 'shelled', 'chinese', 'korean', 'japanese', 'thai', 'mexican', 'filipino', 'vietnamese', 'indian']);
const NOT = ['breaded', 'marinated', 'seasoned', 'flavoured', 'flavored', 'kit', 'snack', 'chips', 'baby food', 'meal', 'pet', 'candy', 'drink'];
// Ruled out unless the ingredient itself is one of these (e.g. "Diced tomatoes" may be diced; onions may not).
const CONDITIONAL_NOT = ['frozen', 'sauce', 'powder', 'organic', 'diced', 'chopped', 'minced', 'sliced', 'fried', 'pickled', 'dried', 'crispy'];

export const tokens = (s) => s.toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9%]+/g, ' ').split(' ').filter(Boolean);
export const stem = (w) => w.replace(/ies$/, 'y').replace(/(oes)$/, 'o').replace(/([^s])s$/, '$1');

/** Target amount for one app pack, in a measure the shelf can be compared with. */
export function buyTarget(i, o = {}) {
  if (o.buy) return o.buy;
  if (i.unit === 'g' || i.unit === 'ml') return { measure: i.unit, qty: i.packQty, text: `${i.packQty} ${i.unit}` };
  const label = String(i.packLabel ?? '');
  const m = label.match(/(\d+(?:\.\d+)?)\s*(g|kg|ml|l)\b/i);
  if ((i.unit === 'can' || i.unit === 'tsp') && m) {
    const n = Number(m[1]) * (/^(kg|l)$/i.test(m[2]) ? 1000 : 1);
    const measure = /^(g|kg)$/i.test(m[2]) ? 'g' : 'ml';
    return { measure, qty: n, text: i.unit === 'can' ? `1 can, ${n} ${measure}` : `${n} ${measure} jar`, ...(i.unit === 'can' ? { perCount: n } : {}) };
  }
  const count = label.match(/^(\d+)[\s-]*(pack|stalks?|bulbs?|sheets?)?/i);
  if (/dozen/i.test(label)) return { measure: 'count', qty: 12, text: '12 (1 dozen)' };
  if (i.unit === 'ea' && i.packQty > 1) return { measure: 'count', qty: i.packQty, text: `${i.packQty} pieces` };
  if (count) return { measure: 'count', qty: Number(count[1]), text: label };
  return { measure: 'count', qty: 1, text: label && label !== 'each' ? label : '1 piece' };
}

export function buildSpec(ingredients = readJson('catalog/ingredients.json'), overrides = readJson('sources/spec-overrides.json')) {
  return ingredients.map((i) => {
    const o = overrides.items[i.id] ?? {};
    const name = i.name.toLowerCase();
    const key = tokens(i.name).filter((w) => !GENERIC.has(w));
    const must = o.must ?? (key.length ? key : tokens(i.name).slice(-1));
    // `allow` drops words from the default exclusions (e.g. sriracha is sold as "Sriracha Sauce").
    // Spices are sold as "cumin powder", "chili powder": powder only rules out non-spices.
    const spice = i.unit === 'tsp' || /powder|ground|seasoning|spice/i.test(i.name);
    const not = o.not ?? [...NOT, ...CONDITIONAL_NOT.filter((w) => !name.includes(w) && !(spice && w === 'powder'))].filter((w) => !must.some((g) => g.includes(w)) && !(o.allow ?? []).includes(w)).concat(o.alsoNot ?? []);
    return {
      ingredientId: i.id,
      name: i.name,
      buy: buyTarget(i, o),
      search: o.search ?? i.name.replace(/\(.*?\)/g, '').replace(/\s+/g, ' ').trim(),
      must,
      not,
      gramsEach: o.gramsEach ?? overrides.gramsEach[i.id] ?? null,
    };
  });
}
