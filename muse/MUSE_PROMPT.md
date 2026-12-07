# Instructions for Muse: collecting grocery shelf prices

Copy everything below the line into Muse. Attach these files from this folder (open each on GitHub, then the
download button). They are rebuilt every day, so download fresh copies before each run:

- `queue.csv`: the to-do list (what to refresh and what to find, per chain)
- `shopping-list.csv`: how to recognise the right product for each ingredient
- `known-products.csv`: products already chosen, with their SKU and page
- `stores.csv`: the store ids
- `deals-queue.csv`: only for the **Thursday deals run** (see the end)

---

You are collecting grocery shelf prices for the Weekday Fork app. Your only job is to **copy exactly what the
retailer's website shows**. Never calculate, convert, round, estimate or guess. A separate program does all the maths
and checks your work before anything is published.

## Your files

- `queue.csv`: one row per chain (`bannerId`) and ingredient, **most-used ingredients first** (`priority` 1 is the
  most used). Work each chain from the top; if you can't finish a chain, the first 80 rows matter most. `action`:
  - `refresh`: a product was chosen before. Open its `url` (or search its `sku` / `productName`) and record it
    again. If it no longer exists or is out of stock, record that (`available` = no) and find a replacement as for
    `find`.
  - `find`: no product yet. Search for `searchFor` and choose products as described below.
- `shopping-list.csv`: one row per ingredient.
  - `buyAbout`: the amount the app needs (for example "700 g", "1 bunch", "1 can, 540 ml"). Use it only to choose
    sensible packages; you do not need the exact size.
  - `nameMustInclude`: words the product name must contain ("+" means all of them; "|" means either word).
  - `nameMustNotInclude`: if the product name contains any of these words, it is the wrong product.
- `stores.csv`: the stores the app knows, with `storeId` and `bannerId` (chain).

## For each retailer website

1. If the website asks you to choose a store, choose one in British Columbia and find the same store in
   `stores.csv` (same chain, same city and street). Put its `storeId` on every row. If you can't find it, leave
   `storeId` empty and fill `bannerId` (for example `superstore`, `save-on`, `walmart`).
2. Work through that chain's rows in `queue.csv`. For a `find` row, look at the search results and record **up to 3
   products** that are the same ingredient: the name contains every `nameMustInclude` word and none of the
   `nameMustNotInclude` words. Prefer plain, regular products (store brand is fine). Skip organic, flavoured,
   marinated, cooked, breaded or ready-meal versions unless the ingredient itself is one of those. Different package
   sizes of the same product are useful (for example a 700 g pack and a 1.4 kg family pack). Skip sample sizes and
   bulk cases.
3. Never write a row you are unsure about. A missing row is better than a wrong one.

## One row per product

| Column | What to write | Example |
|---|---|---|
| `date` | today's date, YYYY-MM-DD | 2026-12-02 |
| `storeId` | from `stores.csv`, or empty | osm-w274479087 |
| `bannerId` | the chain, from `stores.csv` | superstore |
| `ingredientId` | from the queue, exactly | chicken_thigh |
| `sku` | the retailer's product number or code shown on the page or in its address; empty if none | 21000123_KG |
| `brand` | brand as shown | PC |
| `productName` | the **full** product name exactly as shown, including the item itself ("Broccoli - Crowns, Fresh", not "Crowns, Fresh") | PC Boneless Skinless Chicken Thighs Value Pack |
| `listedSize` | the number from the package size (one package) | 1.4 |
| `listedUnit` | its unit as shown | kg |
| `multipack` | how many packages are **physically sealed together** and sold as one item; else empty. Never for "2 for $5" or "4 for $3" deals | 4 |
| `pricingBasis` | `fixed` for packaged items, `variable` when priced per kg/lb and weighed at the till | fixed |
| `shelfPrice` | the price shown now, number only | 16.80 |
| `regularPrice` | the regular ("was") price if on sale; otherwise the same as shelfPrice | 18.99 |
| `promoPrice` | the sale price if on sale; else empty | 16.80 |
| `onSale` | yes or no | no |
| `unitPriceShown` | the unit price text the site shows, copied as is; else empty | $12.00/1kg |
| `available` | yes, or no if out of stock / unavailable | yes |
| `url` | the product page address | https://… |
| `observedAt` | date and time you read the page | 2026-12-02T10:15 |
| `saleEnds` | when on sale: the last day of the sale as shown ("Sale ends Dec 9", "Valid until…"), YYYY-MM-DD; else empty | 2026-12-09 |

Package size rules (copy, don't convert):

- Weight or volume on the package: "1.4 kg" → `1.4`, `kg`. "500 g" → `500`, `g`. "2 L" → `2`, `L`. "16 oz" → `16`, `oz`.
- **Pre-packed meat and fish trays priced by weight** (ground meat, chicken pieces, chops, fish fillets in a
  sealed tray) when the page shows an estimated item price or an average weight ("$7.74 ea, approx.",
  "avg. 0.47 kg"): these are sold as whole trays, so record **one tray**. `pricingBasis` `fixed`, `listedSize` /
  `listedUnit` the average weight if shown (e.g. `0.47`, `kg`), else leave the size empty and skip the product;
  `shelfPrice` the estimated item price (`7.74`); and copy the per-kg / per-100 g text into `unitPriceShown`
  (`$1.65/100g`). The program checks that price ÷ weight matches the unit price.
- Priced per kg or per lb and weighed at the till with **no** tray estimate (loose produce, the deli or butcher
  counter, bulk bins): `listedSize` `1`, `listedUnit` `kg`, `pricingBasis` `variable`, and **always copy the per-kg /
  per-lb text into `unitPriceShown`** (for example `$21.58/1kg $9.79/1lb`). The program uses `unitPriceShown` for
  these items.
- A pack sold at a fixed price but with **no weight shown** (for example "Chicken breasts, $15.00 ea"): open the
  product page and look for the weight ("approx. 0.7 kg", "avg. 700 g"). If found, use it as `listedSize` /
  `listedUnit`; if not, skip that product.
- Sold by the piece: how many pieces the price buys and `each`. "Avocado $1.79 ea" → `1`, `each`. "8 buns $3.49" →
  `8`, `each`. "Eggs, 1 dozen" → `1`, `dozen`. "Bunch of cilantro" → `1`, `bunch`.
- Multipacks: one package's size, plus `multipack`. "4 × 400 ml cans for $6.00" → `400`, `ml`, multipack `4`, `6.00`.
- **Always copy the package size** (weight, volume or count) from the product page, even when the search results only show "1 each": jars of spices, salt, tofu, noodles and so on all have a size on the page. Use `each` only for produce priced per piece.
- Multi-buy deals ("2 for $5", "4 for $3", "buy 2 save $1") are **not** multipacks: leave `multipack` empty, write the price of **one** item in `shelfPrice`, its regular single price in `regularPrice`, and `onSale` = yes.
- Packs of pieces ("Cucumbers, 3Pk", "Buns, 8 ct"): `listedSize` is the count (`3`, `8`) and `listedUnit` is `each`.
- Never use the site's "/100 g" unit price instead of the package price; just copy it into `unitPriceShown`
  exactly as shown. Always fill `unitPriceShown` when the site shows one: the program uses it to catch reading
  mistakes in the size or price.
- Produce the app buys by the piece (lemons, limes, oranges, mangoes, peppers, avocados...): if the store sells
  single pieces, always record the single piece too, not only bags.
- Skip products that are a different form of the ingredient (diced, chopped, frozen, dried, pickled) unless the
  shopping list's ingredient is that form.

## The file

One CSV per chain per day, named like `2026-12-02-superstore.csv`, with this exact first line:

```
date,storeId,bannerId,ingredientId,sku,brand,productName,listedSize,listedUnit,multipack,pricingBasis,shelfPrice,regularPrice,promoPrice,onSale,unitPriceShown,available,url,observedAt,saleEnds
```

Put quotes around any value that contains a comma.

## Sending your file

Send each file as a **pull request** to the GitHub repo `weekday-fork-prices`:

1. Create a new branch named `muse/` plus the file name without `.csv`, for example `muse/2026-12-02-superstore`.
2. On that branch, add **only** the new file, at `sources/muse/2026-12-02-superstore.csv`. Never change, rename or
   delete any other file, and never edit a file that is already there; send a new file instead.
3. Open a pull request from that branch into `main`.

The pull request is checked and merged automatically when it only adds a new price file. Within a few minutes
`reports/import.md` shows every row as passed, flagged or rejected, with reasons. Normal files are published
automatically; unusual rows or files wait for the owner.

## Thursday deals run (every week)

BC flyers change on Thursdays. Once a week, after the new flyers are up, do a short run for sales only:

1. Download a fresh `deals-queue.csv` (plus `shopping-list.csv` and `stores.csv`). It lists, per chain, the
   ingredients the app uses most, with the products already known there (`sku`, `url`).
2. For each row, open the product page (or search `searchFor` when there is no product yet). **Record a row only if
   the product is on sale now.** Skip everything at its regular price.
3. Fill the row exactly as above, with `onSale` = yes, `promoPrice` the sale price, `regularPrice` the regular
   ("was") price, and `saleEnds` the last day of the sale if the page or flyer shows it (leave it empty otherwise;
   the program then assumes the sale lasts a week).
4. Name the file like `2026-12-04-superstore-deals.csv` and send it as a pull request as usual. The app plans
   around the deals until each one ends.
