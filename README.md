# Weekday Fork prices

The grocery price book for the Weekday Fork app (British Columbia). GitHub Actions rebuilds it every day (and within
minutes of any change to `sources/`) and publishes it with GitHub Pages:

- `https://<user>.github.io/weekday-fork-prices/v1/book.json`: one price per app pack (read by every app version)
- `https://<user>.github.io/weekday-fork-prices/v2/book.json`: the same, plus the real packages each store or chain
  sells, so the app can buy the cheapest mix of package sizes

No server, no database, no paid services.

## Sources (tiers, most specific first)

| Tier | Source | Updates |
|---|---|---|
| `store` | Shelf prices collected by Muse from retailer websites (`sources/muse/`), recorded by hand (`sources/manual-prices.csv`) or from Open Prices | when added and approved |
| `banner` | Median of the chain's recent prices (last 90 days), including chain-wide online prices from Muse | daily |
| `bc_avg` | Statistics Canada Table 18-10-0245-01, BC monthly average retail prices (77 ingredients mapped). Statistics Canada Open Licence | monthly |

## Muse workflow

1. **Muse's files** (in `muse/`, rebuilt daily from the app's ingredient list, so new recipes are covered automatically):
   - `MUSE_PROMPT.md`: the instructions to give Muse.
   - `queue.csv`: per chain and ingredient, `refresh` a known product or `find` one.
   - `shopping-list.csv`: what to buy and how to recognise the right product (must / must-not words).
   - `known-products.csv`: products already chosen, with SKU and page, so Muse refreshes instead of searching.
   - `stores.csv`: store ids.
2. **Muse uploads** one CSV per chain per day to `sources/muse/` (raw observations: name, size, unit, regular and sale
   price, pricing basis, availability, link; no calculations).
3. **The engine checks every row** (`src/muse.mjs`) and writes `reports/import.md`:
   - *rejected*: wrong product (must / must-not words), sizes that can't be compared or are far from the pack,
     sale price without a regular price, out of stock, missing values. Nothing is guessed.
   - *flagged*: plausible but unusual: more than 3x from the Statistics Canada BC average, or more than 1.5x from the
     last published price for that store or chain.
   - *passed*: everything checks out.
4. **You approve** in `sources/approvals.txt`: a file name publishes its passed rows; `file.csv:line` publishes a
   flagged row you checked. Until then the file stays staged and nothing reaches the app.
5. **Published rows go into `history/observations.csv`** (kept forever; the app prices from the last 90 days). Raw Muse
   files are never changed by the engine.

The maths (`src/muse.mjs`, `src/spec.mjs`): kg / lb / oz to g, L to ml, counts and dozens, multipacks, cans, per-kg
produce via typical piece weights, and variable-weight items. Every price is scaled to the app's pack: a 1.4 kg pack at
$16.80 is $12.00/kg, so the app's 1.2 kg pack is $14.40. In v2 the real package (1.4 kg for $16.80) is kept too.

Tuning: if the report shows the right product rejected, or a wrong one passing, adjust that ingredient in
`sources/spec-overrides.json` (search text, must / must-not words, piece weight).

## Adding shelf prices by hand

Edit `sources/manual-prices.csv` on GitHub (pencil icon) and add a line per item:

```
date,storeId,ingredientId,price,packQty,note
2026-12-01,osm-w274479087,bacon,7.49,375,receipt
```

`storeId` from `catalog/stores.json`; `ingredientId` and the app's pack size from `catalog/ingredients.json`. These are
published without the approval step (you entered them yourself).

## Commands

```
npm test                                  # unit tests
npm run sync -- ../weeknight-fork/data    # after the app's ingredients or stores change (new recipes)
npm run spec                              # rebuild Muse's shopping list and store list
npm run build                             # fetch sources, check Muse files, write the books, report and queue
```

## Book format

```json
{ "version": 2, "asOf": "2026-12-02T11:17:00Z", "coverage": { "bc_avg": 77, "banners": 1, "stores": 1 },
  "ingredients": { "chicken_thigh": {
      "bc_avg":  { "c": 1500, "at": "2026-09", "src": "statcan-18-10-0245", "match": "approx" },
      "banners": { "superstore": { "c": 1440, "at": "2026-12-02", "src": "median", "n": 1, "packs": [ … ] } },
      "stores":  { "osm-w274479087": { "c": 1440, "at": "2026-12-02", "src": "muse",
                   "packs": [ { "q": 1400, "c": 1680, "name": "PC Boneless Skinless Chicken Thighs Value Pack", "sku": "21000123", "at": "2026-12-02" },
                              { "q": 700, "c": 910, "name": "…", "at": "2026-12-02" } ] } } } } }
```

`c` is integer cents CAD for one app pack. `packs` (v2 only): `q` the package size in the ingredient's base unit,
`c` its whole regular price, `per: true` when sold by weight. v1 is the same file without `packs` and `version: 1`.
The app picks store, then chain, then BC average, then its own estimate.
