# Price import report

Built 2026-12-07 08:10 UTC.

- Rows in Muse files: **1338**: 1245 passed, 2 flagged, 91 rejected
- Published prices in history: **1246**
- Ingredients with no published price yet (Muse or Statistics Canada): **35** of 263

## Approved automatically

Muse files that passed the checks in `sources/auto-approve.json`. Their accepted rows are published; flagged rows still wait below.

None this run.

## Waiting for your approval

Add each file name on its own line in
`sources/approvals.txt` (and, for a flagged row you checked, its `file.csv:line`).

Nothing waiting.

## Household prices waiting

Prices from 3 or more app households at one store that agree within 15% (anonymous totals only). To publish one,
add its key on its own line in `sources/approvals.txt`.

None.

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
| 2026-12-02-superstore-missing.csv:6 | doenjang | Red Soybean Paste | name contains "red" |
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
| 2026-12-04-walmart.csv:13 | beef_stock | Knorr Beef Instant Stock Mix | size 175 g is too far from 900 ml |
| 2026-12-04-walmart.csv:15 | bitter_melon | Bitter Melon, Sold in singles | can't compare "1 each" with 450 g |
| 2026-12-04-walmart.csv:20 | black_pepper | Great Value Ground Black Pepper | can't compare "1 each" with 100 g jar |
| 2026-12-04-walmart.csv:21 | black_pepper | Great Value Ground Black Pepper | can't compare "1 each" with 100 g jar |
| 2026-12-04-walmart.csv:22 | black_pepper | Great Value Whole Black Peppercorns | can't compare "1 each" with 100 g jar |
| 2026-12-04-walmart.csv:50 | chicken_stock | Knorr Chicken Instant Stock Mix | size 150 g is too far from 900 ml |
| 2026-12-04-walmart.csv:57 | chili_powder | Club House Chili Powder | can't compare "1 each" with 60 g jar |
| 2026-12-04-walmart.csv:58 | chili_powder | Great Value Chili Powder | can't compare "1 each" with 60 g jar |
| 2026-12-04-walmart.csv:60 | chow_mein_noodle | Farkay Chinese Style Chow Mein Noodles | can't compare "1 each" with 400 g |
| 2026-12-04-walmart.csv:61 | chow_mein_noodle | Y & Y 3 Minute Chow Mein Noodles | can't compare "1 each" with 400 g |
| 2026-12-04-walmart.csv:65 | cinnamon | Great Value Ground Cinnamon | can't compare "1 each" with 60 g jar |
| 2026-12-04-walmart.csv:67 | cinnamon_stick | Great Value Cinnamon Sticks | size 1 each is too far from 10 pieces |
| 2026-12-04-walmart.csv:73 | coriander | Pti Coriander Whole | can't compare "1 each" with 60 g jar |
| 2026-12-04-walmart.csv:84 | cumin | GV GROUND CUMIN | can't compare "1 each" with 60 g jar |
| 2026-12-04-walmart.csv:85 | cumin | Great Value Ground Cumin | can't compare "1 each" with 60 g jar |
| 2026-12-04-walmart.csv:86 | cumin | Pti Cumin Powder | can't compare "1 each" with 60 g jar |
| 2026-12-04-walmart.csv:106 | enchilada_sauce | Old El Paso Red Enchilada Sauce | price and size don't match the unit price shown (1.0 ¢/100ml) |
| 2026-12-04-walmart.csv:116 | garam_masala | McCormick Gourmet Garam Masala Blend | can't compare "1 each" with 60 g jar |
| 2026-12-04-walmart.csv:137 | italian_seasoning | Club House, Italian Seasoning | can't compare "1 each" with 20 g jar |
| 2026-12-04-walmart.csv:138 | italian_seasoning | Great Value Italian Seasoning | can't compare "1 each" with 20 g jar |
| 2026-12-04-walmart.csv:147 | lasagna_noodles | Catelli Express Oven Ready Lasagne Pasta, 200g | price and size don't match the unit price shown (79.0 ¢/100g) |
| 2026-12-04-walmart.csv:182 | onion_red | Red Onion, 10 lb Bag | size 10 lb is too far from 1 piece |
| 2026-12-04-walmart.csv:189 | oregano | Great Value Oregano Leaves | can't compare "1 each" with 20 g jar |
| 2026-12-04-walmart.csv:190 | oregano | Great Value Oregano Leaves | can't compare "1 each" with 20 g jar |
| 2026-12-04-walmart.csv:195 | paprika | Club House Paprika | can't compare "1 each" with 60 g jar |
| 2026-12-04-walmart.csv:196 | paprika | Great Value Paprika | can't compare "1 each" with 60 g jar |
| 2026-12-04-walmart.csv:228 | rice_cakes | Great Value Original Rice Cakes | size 108 g is too far from 600 g |
| 2026-12-04-walmart.csv:236 | rosemary | Great Value Rosemary Leaves | can't compare "1 each" with 20 g jar |
| 2026-12-04-walmart.csv:240 | salt | Great Value Iodized Fine Sea Salt | can't compare "1 each" with 1000 g jar |
| 2026-12-04-walmart.csv:241 | salt | Great Value Iodized Table Salt | can't compare "1 each" with 1000 g jar |
| 2026-12-04-walmart.csv:242 | salt | Windsor® Iodized Table Salt | can't compare "1 each" with 1000 g jar |
| 2026-12-04-walmart.csv:260 | steak_spice | Club House La Grille Montreal Steak Spice Seasoning | can't compare "1 each" with 100 g |
| 2026-12-04-walmart.csv:261 | steak_spice | Club House, Montreal Steak Spice Poutine Gravy Mix | can't compare "1 each" with 100 g |
| 2026-12-04-walmart.csv:267 | thyme | Great Value Thyme Leaves | can't compare "1 each" with 20 g jar |
| 2026-12-04-walmart.csv:268 | tofu_firm | Soyganic Extra Firm Tofu | can't compare "1 each" with 454 g |
| 2026-12-04-walmart.csv:269 | tofu_firm | Soyganic Firm Tofu | can't compare "1 each" with 454 g |
| 2026-12-04-walmart.csv:270 | tofu_firm | Sunrise Extra Firm Tofu | can't compare "1 each" with 454 g |
| 2026-12-04-walmart.csv:271 | tofu_medium | Soyganic Firm Tofu | can't compare "1 each" with 454 g |
| 2026-12-04-walmart.csv:272 | tofu_medium | Sunrise Silken Tube Tofu | can't compare "1 each" with 454 g |
| 2026-12-04-walmart.csv:273 | tofu_medium | Sunrise Soya Foods Sunrise Medium Firm Tofu | can't compare "1 each" with 454 g |
| 2026-12-04-walmart.csv:276 | turmeric | Great Value Ground Turmeric | can't compare "1 each" with 60 g jar |
| 2026-12-04-walmart.csv:278 | udon | Heiwa Frozen Sanuki Style Udon, Net Weight (250 g x 5) | price and size don't match the unit price shown (55.0 ¢/100g) |

## No published price yet

Approved Muse rows and Statistics Canada averages count; staged files do not.

`sub_roll`, `queso_fresco`, `ricotta_salata`, `lumpia_wrapper`, `filo`, `annatto_oil`, `hominy`, `chili_bean_paste`, `chili_oil`, `guajillo`, `soya_chunks`, `fermented_black_beans`, `shrimp_paste`, `aburaage`, `massaman_paste`, `panang_paste`, `danmuji`, `mole_paste`, `rice_paper`, `yellow_curry_paste`, `vermicelli_wheat`, `pork_belly`, `mackerel`, `anchovy`, `beef_stock`, `chicken_stock`, `veg_stock`, `nopales`, `galangal`, `green_papaya`, `makrut_lime_leaf`, `wide_rice_noodle`, `kimchi`, `five_spice`, `chili_flakes`
