#!/usr/bin/env node
// Copies the ids the engine prices from the Weekday Fork app repo: ingredients (id, unit, pack) and BC stores
// (id, banner). Run after the app's catalog changes:  node scripts/sync-catalog.mjs ../weeknight-fork/data
import { readFileSync, writeFileSync } from 'node:fs';
const dir = process.argv[2] ?? '../weeknight-fork/data';
const ing = JSON.parse(readFileSync(`${dir}/ingredients.json`, 'utf8')).ingredients;
const stores = JSON.parse(readFileSync(`${dir}/bc-stores.json`, 'utf8')).stores;
writeFileSync('catalog/ingredients.json', JSON.stringify(ing.map(({ id, name, unit, packQty, packLabel }) => ({ id, name, unit, packQty, packLabel })), null, 1) + '\n');
writeFileSync('catalog/stores.json', JSON.stringify(stores.map(({ id, bannerId, name, city }) => ({ id, bannerId, name, city })), null, 1) + '\n');
console.log(`catalog: ${ing.length} ingredients, ${stores.length} stores`);
