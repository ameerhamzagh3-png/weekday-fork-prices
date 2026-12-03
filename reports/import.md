# Price import report

Built 2026-12-03 04:19 UTC.

- Rows in Muse files: **564**: 524 passed, 0 flagged, 40 rejected
- Published prices in history: **520**
- Ingredients with no published price yet (Muse or Statistics Canada): **46** of 253

## Waiting for your approval

New Muse files are not published until you approve them. Add each file name on its own line in
`sources/approvals.txt` (and, for a flagged row you checked, its `file.csv:line`).

- `2026-12-02-superstore-missing.csv`: 4 rows ready

## Flagged for review

Unusual but possibly genuine prices. Check the product page, then approve the row or leave it out.

None.

## Rejected rows

Fix the row (or the spec in `sources/spec-overrides.json`) and upload again.

| Row | Ingredient | Product | Reason |
|---|---|---|---|
| 2026-12-02-superstore-2.csv:105 | edamame | Frozen Edamame Club Size | not available |
| 2026-12-02-superstore-2.csv:115 | chili_oil | Chiu Chow Style Chili Crisp Oil | not available |
| 2026-12-02-superstore-2.csv:126 | dashi | Bonito Fish Stock | name lacks "dashi" |
| 2026-12-02-superstore-2.csv:151 | vermicelli | Rooster Kongmoon Rice Stick Vermicelli | not available |
| 2026-12-02-superstore-2.csv:152 | vermicelli | President's Choice Rice Vermicelli Noodles | not available |
| 2026-12-02-superstore-2.csv:156 | sesame_seeds | No Name Sesame Seeds | not available |
| 2026-12-02-superstore-2.csv:180 | pork_shoulder | Pork Shoulder Blade Club Pack | sold by weight and on sale: the regular per-kg price is not shown |
| 2026-12-02-superstore-2.csv:239 | pinto_beans | Pinto Beans | not available |
| 2026-12-02-superstore-2.csv:275 | evaporated_milk | Evaporated Milk | price and size don't match the unit price shown ($0.65/100ml) |
| 2026-12-02-superstore-2.csv:317 | black_olives | Black Olives, Sliced Ripe | name contains "sliced" |
| 2026-12-02-superstore-2.csv:318 | black_olives | Black Olives, Sliced | name contains "sliced" |
| 2026-12-02-superstore-2.csv:363 | bok_choy | Baby Bok Choy Jr | sold by weight and on sale: the regular per-kg price is not shown |
| 2026-12-02-superstore-2.csv:364 | bok_choy | Shanghai Bok Choy | sold by weight and on sale: the regular per-kg price is not shown |
| 2026-12-02-superstore-2.csv:377 | celery | Celery Root | can't compare "1 kg" with 1 bunch |
| 2026-12-02-superstore-2.csv:381 | daikon | LoBok (Daikon Radish) | sold by weight and on sale: the regular per-kg price is not shown |
| 2026-12-02-superstore-2.csv:386 | cucumber | English Cucumber 3Ct | price and size don't match the unit price shown ($1.26/1ea) |
| 2026-12-02-superstore-2.csv:392 | dill | Dill | not available |
| 2026-12-02-superstore-2.csv:393 | ginger | Ginger | sold by weight and on sale: the regular per-kg price is not shown |
| 2026-12-02-superstore-2.csv:407 | lemon | Naturally Imperfect Lemons, 4 lb Bag | size 1.85 kg is too far from 1 piece |
| 2026-12-02-superstore-2.csv:415 | orange | Mandarin Oranges | name contains "mandarin" |
| 2026-12-02-superstore-2.csv:416 | orange | Seedless Mandarin Oranges, 5 lb bag | name contains "mandarin" |
| 2026-12-02-superstore-2.csv:424 | snow_peas | Snow Peas | not available |
| 2026-12-02-superstore-2.csv:432 | zucchini | Yellow Zucchini | not available |
| 2026-12-02-superstore-2.csv:444 | black_pepper | Ground Black Pepper | not available |
| 2026-12-02-superstore-2.csv:454 | cumin_seed | Cumin Seeds, Jeera | size 1 kg is too far from 60 g jar |
| 2026-12-02-superstore-2.csv:481 | turmeric | Turmeric Ground | size 1 kg is too far from 60 g jar |
| 2026-12-02-superstore-2.csv:484 | white_pepper | Ground White Pepper | not available |
| 2026-12-02-superstore-2.csv:486 | italian_seasoning | Italian Gluten-Free One Step Seasoning | size 2 x 123 g is too far from 20 g jar |
| 2026-12-02-superstore-2.csv:500 | star_anise | Star Anise | not available |
| 2026-12-02-superstore-2.csv:502 | star_anise | Star Anise | not available |
| 2026-12-02-superstore-missing.csv:2 | chili_oil | Chiu Chow Style Chili Crisp Oil | not available |
| 2026-12-02-superstore-missing.csv:5 | doenjang | White Soybean Paste | not available |
| 2026-12-02-superstore-missing.csv:7 | sesame_seeds | Sesame Seeds | not available |
| 2026-12-02-superstore-missing.csv:9 | daikon | LoBok (Daikon Radish) | sold by weight and on sale: the regular per-kg price is not shown |
| 2026-12-02-superstore-missing.csv:10 | ginger | Ginger | not available |
| 2026-12-02-superstore.csv:20 | chicken_breast | Boneless Skinless Chicken Breasts | can't compare "1 each" with 1000 g |
| 2026-12-02-superstore.csv:23 | chicken_thigh | Extra Lean Boneless Skinless Chicken Thighs | can't compare "1 each" with 1200 g |
| 2026-12-02-superstore.csv:32 | chickpeas | Chickpeas | not available |
| 2026-12-02-superstore.csv:43 | carrot | Carrots, Bunched | can't compare "1 each" with 907 g |
| 2026-12-02-superstore.csv:55 | onion | Diced Onions | name contains "diced" |

## No published price yet

Approved Muse rows and Statistics Canada averages count; staged files do not.

`sub_roll`, `queso_fresco`, `ricotta_salata`, `fish_cake`, `lumpia_wrapper`, `annatto_oil`, `hominy`, `chili_bean_paste`, `chili_oil`, `dashi`, `guajillo`, `soya_chunks`, `fermented_black_beans`, `shrimp_paste`, `aburaage`, `curry_roux`, `rice_cakes`, `doenjang`, `massaman_paste`, `panang_paste`, `danmuji`, `mole_paste`, `rice_paper`, `sesame_seeds`, `sinigang_mix`, `bamboo_shoot`, `tamarind`, `yellow_curry_paste`, `vermicelli_wheat`, `mackerel`, `mexican_chorizo`, `anchovy`, `beef_stock`, `chicken_stock`, `veg_stock`, `nopales`, `daikon`, `galangal`, `ginger`, `green_onion`, `makrut_lime_leaf`, `bean_sprouts`, `wide_rice_noodle`, `kimchi`, `miso`, `chili_flakes`
