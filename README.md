# Weekday Fork prices

A free, legal grocery price book for the Weekday Fork app (British Columbia). GitHub Actions rebuilds it every day and
publishes it with GitHub Pages at `https://<user>.github.io/weekday-fork-prices/v1/book.json`. No server, no database,
no paid services.

## Sources (tiers, most specific first)

| Tier | Source | Licence | Updates |
|---|---|---|---|
| `store` | Shelf prices recorded in `sources/manual-prices.csv` (receipts, store visits) and Open Prices records at the app's stores | yours / ODbL | when added |
| `banner` | Median of the chain's recent store prices (last 90 days) | — | daily |
| `bc_avg` | Statistics Canada Table 18-10-0245-01, BC monthly average retail prices (77 ingredients mapped) | Statistics Canada Open Licence | monthly |

Not used: retailer websites and apps. Their terms forbid automated collection and they block bots. A licensed feed
or a retailer's permission can be added later as another source in `src/` without changing the app.

## Adding shelf prices (the fastest way to get real store prices)

Edit `sources/manual-prices.csv` on GitHub (pencil icon) and add a line per item:

```
date,storeId,ingredientId,price,packQty,note
2026-12-01,osm-w274479087,bacon,7.49,375,receipt
```

- `storeId`: from `catalog/stores.json` (search the store name and city).
- `ingredientId` and the pack size the app uses: `catalog/ingredients.json`.
- `price`: the regular shelf price (not a sale) in dollars; `packQty`: the size you saw, in the ingredient's unit
  (g, ml or ea). The engine converts it to the app's pack.
- Commit; the workflow rebuilds and publishes within a few minutes. Prices older than 90 days drop out.

You can also add prices through the Open Prices app (Open Food Facts); they reach the book automatically.

## Commands

```
npm test          # unit tests
npm run build     # fetch sources and write public/v1/book.json
npm run sync -- ../weeknight-fork/data   # after the app's ingredients or stores change
```

## Book format (`v1`)

```json
{ "version": 1, "asOf": "2026-12-02T11:17:00Z", "coverage": { "bc_avg": 77, "banners": 0, "stores": 0 },
  "ingredients": { "bacon": {
      "bc_avg":  { "c": 536, "at": "2026-09", "src": "statcan-18-10-0245", "match": "approx" },
      "banners": { "save-on": { "c": 599, "at": "2026-11-30", "src": "median", "n": 2 } },
      "stores":  { "osm-w274479087": { "c": 549, "at": "2026-11-30", "src": "manual" } } } } }
```

`c` is integer cents CAD for one app pack. The app picks store, then banner, then BC average, then its own estimate.
