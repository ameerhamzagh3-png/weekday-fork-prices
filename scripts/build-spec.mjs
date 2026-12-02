#!/usr/bin/env node
// Writes the files Muse works from: muse/shopping-list.csv (what to find for each ingredient) and muse/stores.csv
// (store ids to report). Run after npm run sync:  npm run spec
import { writeFileSync } from 'node:fs';
import { buildSpec } from '../src/spec.mjs';
import { readJson } from '../src/util.mjs';

const q = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
const rows = buildSpec();
writeFileSync('muse/shopping-list.csv', ['ingredientId,ingredient,buyAbout,searchFor,nameMustInclude,nameMustNotInclude',
  ...rows.map((r) => [r.ingredientId, r.name, r.buy.text, r.search, r.must.join(' + '), r.not.join(', ')].map(q).join(','))].join('\n') + '\n');
const stores = readJson('catalog/stores.json');
writeFileSync('muse/stores.csv', ['storeId,bannerId,name,city', ...stores.map((s) => [s.id, s.bannerId, s.name, s.city].map(q).join(','))].join('\n') + '\n');
console.log(`muse/shopping-list.csv: ${rows.length} ingredients; muse/stores.csv: ${stores.length} stores`);
