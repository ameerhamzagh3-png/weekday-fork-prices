# Price import report

Built 2026-12-04 07:10 UTC.

- Rows in Muse files: **1054**: 1004 passed, 1 flagged, 49 rejected
- Published prices in history: **710**
- Ingredients with no published price yet (Muse or Statistics Canada): **38** of 263

## Waiting for your approval

New Muse files are not published until you approve them. Add each file name on its own line in
`sources/approvals.txt` (and, for a flagged row you checked, its `file.csv:line`).

- `2026-12-03-save-on.csv`: 294 rows ready

## Flagged for review

Unusual but possibly genuine prices. Check the product page, then approve the row or leave it out.

| Row | Ingredient | Product | Why |
|---|---|---|---|
| 2026-12-03-save-on.csv:140 | white_beans | San Remo - Oils Cannellini Beans, 398 Millilitre | $5.41 is more than 3x away from the BC average $1.80 |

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
| 2026-12-02-superstore-2.csv:239 | pinto_beans | Pinto Beans | not available |
| 2026-12-02-superstore-2.csv:275 | evaporated_milk | Evaporated Milk | price and size don't match the unit price shown ($0.65/100ml) |
| 2026-12-02-superstore-2.csv:317 | black_olives | Black Olives, Sliced Ripe | name contains "sliced" |
| 2026-12-02-superstore-2.csv:318 | black_olives | Black Olives, Sliced | name contains "sliced" |
| 2026-12-02-superstore-2.csv:386 | cucumber | English Cucumber 3Ct | name says 3-pack but size is 9 each |
| 2026-12-02-superstore-2.csv:392 | dill | Dill | not available |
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
| 2026-12-02-superstore-missing.csv:6 | doenjang | Red Soybean Paste | name contains "hanamaruki" |
| 2026-12-02-superstore-missing.csv:7 | sesame_seeds | Sesame Seeds | not available |
| 2026-12-02-superstore-missing.csv:10 | ginger | Ginger | not available |
| 2026-12-02-superstore.csv:20 | chicken_breast | Boneless Skinless Chicken Breasts | can't compare "1 each" with 1000 g |
| 2026-12-02-superstore.csv:23 | chicken_thigh | Extra Lean Boneless Skinless Chicken Thighs | can't compare "1 each" with 1200 g |
| 2026-12-02-superstore.csv:32 | chickpeas | Chickpeas | not available |
| 2026-12-02-superstore.csv:43 | carrot | Carrots, Bunched | can't compare "1 each" with 907 g |
| 2026-12-02-superstore.csv:55 | onion | Diced Onions | name contains "diced" |
| 2026-12-03-save-on.csv:47 | chili_oil | Crispy Garlic Hot Chili Oil | name contains "crispy" |
| 2026-12-03-save-on.csv:53 | coconut_water | Western Family - 100% Pure Coconut Water, 240mL Cans, 4 Each | can't compare "4 each" with 1000 ml |
| 2026-12-03-save-on.csv:167 | macaroni | Barilla - Gluten Free Elbows Macaroni Pasta, 340 Gram | name contains "gluten free" |
| 2026-12-03-save-on.csv:206 | panko | Panko Bread Crumbs - Gluten Free | name contains "gluten free" |
| 2026-12-03-save-on.csv:237 | bell_pepper | Tri-Coloured, 3 Pack | name says 3-pack but size is 1 each |
| 2026-12-03-save-on.csv:248 | cucumber | Windset Farms - Long English Cucumbers, 3Pk, 1 Each | name says 3-pack but size is 1 each |
| 2026-12-03-save-on.csv:251 | basil | Western Family - Fresh Sweet Basil, 20 Gram | price and size don't match the unit price shown ($13.45/100g) |
| 2026-12-03-save-on.csv:255 | sage | Western Family - Fresh Sage, 20 Gram | price and size don't match the unit price shown ($13.45/100g) |
| 2026-12-03-save-on.csv:260 | green_onion | Green Onions - Scallions, Bunch, Fresh, 1 Each | multipack 2 contradicts "1 Each" in the name (multi-buy deals are not multipacks) |
| 2026-12-03-save-on.csv:265 | lemon | Lemons - Large, Fresh, 1 Each | multipack 4 contradicts "1 Each" in the name (multi-buy deals are not multipacks) |
| 2026-12-03-save-on.csv:266 | lime | Limes - Fruit, Fresh, 1 Each | multipack 4 contradicts "1 Each" in the name (multi-buy deals are not multipacks) |
| 2026-12-03-save-on.csv:267 | mango | Mangoes - Ataulfo Honey, Fresh, 1 Each | multipack 3 contradicts "1 Each" in the name (multi-buy deals are not multipacks) |
| 2026-12-03-save-on.csv:299 | coriander | Coriander, Ground | price and size don't match the unit price shown ($20.56/100g) |
| 2026-12-03-tnt.csv:175 | chili_powder | Cuihong Spicy Chili Powder (1kg) | size 1 kg is too far from 60 g jar |
| 2026-12-03-tnt.csv:176 | five_spice | Cui Hong Five-Spice Dipping Powder (10x10g) | size 10 g is too far from 100 g jar |

## No published price yet

Approved Muse rows and Statistics Canada averages count; staged files do not.

`sub_roll`, `queso_fresco`, `ricotta_salata`, `lumpia_wrapper`, `filo`, `annatto_oil`, `hominy`, `chili_bean_paste`, `chili_oil`, `guajillo`, `soya_chunks`, `fermented_black_beans`, `shrimp_paste`, `aburaage`, `massaman_paste`, `panang_paste`, `danmuji`, `mole_paste`, `rice_paper`, `yellow_curry_paste`, `vermicelli_wheat`, `pork_belly`, `mackerel`, `chicken_wings`, `anchovy`, `beef_stock`, `chicken_stock`, `ditalini`, `lasagna_noodles`, `veg_stock`, `nopales`, `galangal`, `green_papaya`, `makrut_lime_leaf`, `wide_rice_noodle`, `kimchi`, `five_spice`, `chili_flakes`
