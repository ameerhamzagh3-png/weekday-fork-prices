# Price import report

Built 2026-12-27 17:23 UTC.

- Rows in Muse files: **2865**: 2528 passed, 12 flagged, 325 rejected
- Published prices in history: **2529**
- Ingredients with no published price yet (Muse or Statistics Canada): **29** of 263

## Approved automatically

Muse files that passed the checks in `sources/auto-approve.json`. Their accepted rows are published; flagged rows still wait below.

- `2026-12-24-freshco-deals.csv`
- `2026-12-24-no-frills-deals.csv`
- `2026-12-24-pricesmart-deals.csv`
- `2026-12-24-safeway-deals.csv`
- `2026-12-24-save-on-deals.csv`
- `2026-12-24-superstore-deals.csv`
- `2026-12-24-thrifty-deals.csv`
- `2026-12-24-tnt-deals.csv`
- `2026-12-24-walmart-deals.csv`

## Waiting for your approval

Held back from automatic approval:

- `2026-12-07-no-frills.csv`: a row is more than 10 days old
- `2026-12-07-safeway.csv`: a row is more than 10 days old
- `2026-12-17-freshco-deals.csv`: a row is more than 10 days old
- `2026-12-17-no-frills-deals.csv`: a row is more than 10 days old
- `2026-12-17-pricesmart-deals.csv`: a row is more than 10 days old
- `2026-12-17-safeway-deals.csv`: a row is more than 10 days old
- `2026-12-17-save-on-deals.csv`: a row is more than 10 days old
- `2026-12-17-superstore-deals.csv`: a row is more than 10 days old
- `2026-12-17-thrifty-deals.csv`: a row is more than 10 days old
- `2026-12-17-walmart-deals.csv`: a row is more than 10 days old

Add each file name on its own line in
`sources/approvals.txt` (and, for a flagged row you checked, its `file.csv:line`).

- `2026-12-07-no-frills.csv`: 410 rows ready
- `2026-12-07-safeway.csv`: 361 rows ready
- `2026-12-17-freshco-deals.csv`: 36 rows ready
- `2026-12-17-no-frills-deals.csv`: 21 rows ready
- `2026-12-17-pricesmart-deals.csv`: 71 rows ready
- `2026-12-17-safeway-deals.csv`: 31 rows ready
- `2026-12-17-save-on-deals.csv`: 9 rows ready
- `2026-12-17-superstore-deals.csv`: 36 rows ready
- `2026-12-17-thrifty-deals.csv`: 5 rows ready
- `2026-12-17-walmart-deals.csv`: 8 rows ready

## Household prices waiting

Prices from 3 or more app households at one store that agree within 15% (anonymous totals only). To publish one,
add its key on its own line in `sources/approvals.txt`.

None.

## Flagged for review

Unusual but possibly genuine prices. Check the product page, then approve the row or leave it out.

| Row | Ingredient | Product | Why |
|---|---|---|---|
| 2026-12-03-save-on.csv:140 | white_beans | San Remo - Oils Cannellini Beans, 398 Millilitre | $5.41 is more than 3x away from the BC average $1.80 |
| 2026-12-07-safeway.csv:99 | sirloin | Sterling Silver Top Sirloin Steak | $92.96 is more than 3x away from the BC average $15.83 |
| 2026-12-07-safeway.csv:100 | sirloin | Top Sirloin Steak | $91.70 is more than 3x away from the BC average $15.83 |
| 2026-12-07-safeway.csv:102 | ground_beef | Ground Beef Lean | $25.68 is more than 3x away from the BC average $8.40 |
| 2026-12-07-safeway.csv:152 | lettuce | Mann's Better Romaine Lettuce 198 g | $25.12 is more than 4x away from the BC average $3.64 |
| 2026-12-17-save-on-deals.csv:14 | diced_tomatoes | Western Family - Diced Tomatoes In Juice, 796 Millilitre | $3.19 vs $1.06 last time |
| 2026-12-24-save-on-deals.csv:22 | crushed_tomatoes | Only Goodness - Crushed Tomatoes, No Salt Added, 796 Millilitre | $3.19 vs $1.06 last time |
| 2026-12-24-save-on-deals.csv:49 | diced_tomatoes | Western Family - Diced Tomatoes In Juice, 796 Millilitre | $3.19 vs $1.06 last time |
| 2026-12-24-save-on-deals.csv:51 | avocado | Avocados - Ripe, Fresh, 1 Each | $2.99 vs $1.00 last time |
| 2026-12-24-thrifty-deals.csv:14 | butter | Donia Farms Grass Fed Butter Sea Salted 250 g | $21.77 is more than 3x away from the BC average $5.82 |
| 2026-12-24-thrifty-deals.csv:45 | mayo | Chosen Foods Mayonnaise Classic Avocado Oil Squeeze Bottle 332 ml | $38.31 is more than 3x away from the BC average $6.95 |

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
| 2026-12-07-no-frills.csv:32 | black_pepper | No Name Ground Black Pepper | not available |
| 2026-12-07-no-frills.csv:37 | rice_short | President's Choice Sticky Rice | name lacks "short" |
| 2026-12-07-no-frills.csv:38 | rice_short | Unico Rice Superfino Arborio | name lacks "short" |
| 2026-12-07-no-frills.csv:41 | lemon | No Name Naturally Imperfect Lemons, 4 lb Bag | size 1.85 kg is too far from 1 piece |
| 2026-12-07-no-frills.csv:102 | ground_beef | Butcher's Choice Lean Ground Beef | not available |
| 2026-12-07-no-frills.csv:106 | green_beans | Green Beans | not available |
| 2026-12-07-no-frills.csv:112 | shrimp | Marina Raw Wild Shrimp, Easy Peel | not available |
| 2026-12-07-no-frills.csv:115 | turmeric | Suraj Turmeric Ground | not available |
| 2026-12-07-no-frills.csv:121 | mushroom | No Name Naturally Imperfect White Mushrooms | not available |
| 2026-12-07-no-frills.csv:133 | onion_red | Farmer's Market Red Onions, 10 lb Bag | size 4.54 kg is too far from 1 piece |
| 2026-12-07-no-frills.csv:134 | chickpeas | No Name Chickpeas | not available |
| 2026-12-07-no-frills.csv:135 | chickpeas | President's Choice Blue Menu Chickpeas | not available |
| 2026-12-07-no-frills.csv:147 | potato_baby | President's Choice Mixed Little Gems | name lacks "potatoes" |
| 2026-12-07-no-frills.csv:155 | white_fish | Basa Fillets | not available |
| 2026-12-07-no-frills.csv:156 | beef_stock | Knorr Instant Stock Mix for a great flavour Beef in a practical packaging | size 175 g is too far from 900 ml |
| 2026-12-07-no-frills.csv:161 | lettuce | Romaine Heart, 3 Pack | name lacks "lettuce" |
| 2026-12-07-no-frills.csv:172 | pork_chop | Pork Loin, Boneless | not available |
| 2026-12-07-no-frills.csv:203 | stewing_beef | Free From Boneless Stewing Beef | not available |
| 2026-12-07-no-frills.csv:211 | zucchini | Yellow Zucchini | not available |
| 2026-12-07-no-frills.csv:218 | thai_basil | Vietnamese Basil | not available |
| 2026-12-07-no-frills.csv:230 | sesame_seeds | Sesame Seeds | not available |
| 2026-12-07-no-frills.csv:232 | avocado | Avocado Bag | price and size don't match the unit price shown ($4.99/1ea) |
| 2026-12-07-no-frills.csv:239 | daikon | Green Radish | not available |
| 2026-12-07-no-frills.csv:247 | sweet_potato | Sweet Potatoes, 5 lb bag | not available |
| 2026-12-07-no-frills.csv:254 | salmon | Coho Salmon Fillets | not available |
| 2026-12-07-no-frills.csv:256 | vermicelli | Kongmoon Rice Stick Vermicelli | not available |
| 2026-12-07-no-frills.csv:257 | vermicelli | Rice Vermicelli | not available |
| 2026-12-07-no-frills.csv:324 | edamame | Frozen Edamame Club Size | not available |
| 2026-12-07-no-frills.csv:336 | cauliflower | Cauliflower | not available |
| 2026-12-07-no-frills.csv:340 | italian_seasoning | Italian Gluten-Free One Step Seas | name lacks "seasoning" |
| 2026-12-07-no-frills.csv:353 | italian_sausage | Free From Mild Italian Pork Sausages | not available |
| 2026-12-07-no-frills.csv:372 | napa_cabbage | Baby Napa (Sweet Napa) | not available |
| 2026-12-07-no-frills.csv:373 | napa_cabbage | Baby Napa (Suey Choy) | not available |
| 2026-12-07-no-frills.csv:375 | okra | Okra (1 pack) | not available |
| 2026-12-07-no-frills.csv:379 | rice_paper | Rice Paper | name lacks "wrappers" |
| 2026-12-07-no-frills.csv:385 | chickpea_flour | Besan | name lacks "chickpea" |
| 2026-12-07-no-frills.csv:386 | enchilada_sauce | Red Enchilada Sause | name lacks "sauce" |
| 2026-12-07-no-frills.csv:393 | moong_dal | Huskless Split Mung Beans | name lacks "yellow" |
| 2026-12-07-no-frills.csv:406 | ham_steak | Premium Lean Hickory Smoked Ham Steak | not available |
| 2026-12-07-no-frills.csv:411 | pie_pastry | Pie Shells, Original | not available |
| 2026-12-07-no-frills.csv:422 | snow_peas | Snow Peas | not available |
| 2026-12-07-no-frills.csv:424 | anchovy | Millionnaires Flat Fillets of Anchovies | name lacks "oil" |
| 2026-12-07-no-frills.csv:440 | fava_beans | Tamam Faba Beans Foul Medamas | name lacks "fava" |
| 2026-12-07-no-frills.csv:441 | fava_beans | Tamam Extra Large Faba Beans | name lacks "fava" |
| 2026-12-07-no-frills.csv:442 | fava_beans | Tamam Faba Beans Foul Mudammas | not available |
| 2026-12-07-no-frills.csv:443 | filo | President's Choice Phyllo Pastry | name lacks "filo" |
| 2026-12-07-no-frills.csv:444 | filo | ALFA Medium Phyllo Pastry | name lacks "filo" |
| 2026-12-07-no-frills.csv:453 | mole_paste | La Costena Mole | name lacks "paste" |
| 2026-12-07-no-frills.csv:454 | pork_belly | Pork Belly Skinless Portions | name lacks "boneless" |
| 2026-12-07-no-frills.csv:461 | watercress | Watercress | not available |
| 2026-12-07-no-frills.csv:462 | wild_rice_blend | Dainty Long Grain & Wild Rice | name lacks "blend" |
| 2026-12-07-safeway.csv:13 | onion | Yellow Onions Small 1 Count | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-07-safeway.csv:20 | ginger | Ginger Root | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-07-safeway.csv:23 | carrot | Carrots Bulk 1 Count | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-07-safeway.csv:45 | tomato | Roma Tomato (Plum Tomato) 2 Count | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-07-safeway.csv:46 | tomato | Aylmer Plum Tomatoes 796 ml | can't compare "796 ml" with 6 roma tomatoes |
| 2026-12-07-safeway.csv:57 | bell_pepper | Red Bell Peppers 1 Count | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-07-safeway.csv:58 | chicken_stock | Knorr Instant Stock Mix Chicken For A Great Flavour 150 g | size 150 g is too far from 900 ml |
| 2026-12-07-safeway.csv:60 | potato_russet | Russet Potatoes 1 Count | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-07-safeway.csv:65 | green_cabbage | Green Cabbage 1 Count | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-07-safeway.csv:80 | veg_stock | Knorr Instant Stock Mix Vegetable 150 g | size 150 g is too far from 900 ml |
| 2026-12-07-safeway.csv:110 | shrimp | Marina Del Rey Frozen Ecuador Shrimp Raw Peeled 10/20 Count 340 g | not available |
| 2026-12-07-safeway.csv:111 | shrimp | Ultra Frozen Black Tiger Shrimp Raw Peeled Large 340 g | not available |
| 2026-12-07-safeway.csv:120 | peas | Best Buy Frozen Green Peas 750 g | not available |
| 2026-12-07-safeway.csv:121 | ground_pork | Lean Ground Pork | not available |
| 2026-12-07-safeway.csv:127 | onion_red | Pearl Red Onions 284 g | not available |
| 2026-12-07-safeway.csv:128 | onion_red | Red Onion | not available |
| 2026-12-07-safeway.csv:155 | broccoli | Sweet Baby Broccoli 1 Bunch | not available |
| 2026-12-07-safeway.csv:167 | corn | Best Buy Frozen Whole Kernel Corn 2 kg | not available |
| 2026-12-07-safeway.csv:168 | gochujang | Panache Chili Sauce Gochujang 350 ml | not available |
| 2026-12-07-safeway.csv:169 | gochujang | Kikkoman Takumi Teriyaki Sauce Gochujang Spicy Miso 472 ml | not available |
| 2026-12-07-safeway.csv:170 | gochujang | Ajumma Republic Chili Sauce Gochujang 315 g | not available |
| 2026-12-07-safeway.csv:187 | pita | Thin Style Pita Bread Whole Wheat 6 EA | not available |
| 2026-12-07-safeway.csv:188 | pita | Byblos Pita Bread White 7-Inch 6 EA | not available |
| 2026-12-07-safeway.csv:191 | jalapeno | Green Jalapeno Peppers 4 Count | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-07-safeway.csv:192 | jalapeno | Simply Fresh Jalapeno Peppers 225 g | not available |
| 2026-12-07-safeway.csv:195 | stewing_beef | Stewing Beef Cubes | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-07-safeway.csv:196 | stewing_beef | Beef Stewing Cubes Boneless Value Pack | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-07-safeway.csv:197 | stewing_beef | Barakah Meadows Halal Stewing Beef Boneless 454 g | not available |
| 2026-12-07-safeway.csv:198 | thyme | Club House Thyme Leaves 53 g | not available |
| 2026-12-07-safeway.csv:199 | zucchini | Zucchini Squash 1 Count | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-07-safeway.csv:200 | zucchini | Zucchini Squash Yellow 1 Count | not available |
| 2026-12-07-safeway.csv:209 | wholegrain_bread | Dempster's Bread Fibre With Whole Grains 600 g | not available |
| 2026-12-07-safeway.csv:218 | sesame_seeds | McCormick Gourmet Sesame Seeds Black 44 g | not available |
| 2026-12-07-safeway.csv:225 | daikon | Lo Bok Daikon Radish 1 Count | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-07-safeway.csv:231 | smoked_paprika | Club House Smoked Paprika 116 g | not available |
| 2026-12-07-safeway.csv:232 | smoked_paprika | Triple Smoke Smoked Paprika 100 g | not available |
| 2026-12-07-safeway.csv:233 | sweet_potato | Golden Sweet Potatoes | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-07-safeway.csv:234 | sweet_potato | Orange Flesh Yams Sweet Potato | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-07-safeway.csv:235 | sweet_potato | Berlo's Best Sweet Potatoes 2.27 kg | not available |
| 2026-12-07-safeway.csv:239 | salmon | Fresh Atlantic Salmon Fillets | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-07-safeway.csv:240 | salmon | Ocean Wise Previously Frozen Salmon Fillets Wild Sockeye | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-07-safeway.csv:244 | vermicelli | Kim Phat Gluten-Free 10mm Rice Vermicelli 400 g | not available |
| 2026-12-07-safeway.csv:250 | apple_cider_vinegar | Allen's Pure Apple Cider Vinegar 500 ml | not available |
| 2026-12-07-safeway.csv:251 | kabocha | Kabocha Squash 1 Count | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-07-safeway.csv:252 | pineapple | Large Pineapple Chunks | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-07-safeway.csv:253 | pineapple | Pineapple Chunks Small | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-07-safeway.csv:281 | wheat_noodle | Blue Dragon Wheat Noodles Ramen Noodles 6 Nests 300 g | not available |
| 2026-12-07-safeway.csv:288 | dill | Dill 1 Bunch | not available |
| 2026-12-07-safeway.csv:289 | dill | Pickling Dill Weed | not available |
| 2026-12-07-safeway.csv:297 | white_pepper | Club House Pepper White Ground 34 g | not available |
| 2026-12-07-safeway.csv:304 | dark_soy | Kim Phat Soy Sauce Dark 500 ml | not available |
| 2026-12-07-safeway.csv:305 | dark_soy | Pearl River Bridge Soy Sauce Dark 500 ml | not available |
| 2026-12-07-safeway.csv:306 | dumpling_wrapper | Hon's Dumpling Wrappers | not available |
| 2026-12-07-safeway.csv:307 | dumpling_wrapper | Mian Noodle Dumpling Wrappers 450 g | not available |
| 2026-12-07-safeway.csv:328 | curry_powder | Teja Curry Powder 100 g | not available |
| 2026-12-07-safeway.csv:329 | edamame | Japan Foods Welpac Shelled Edamame 454 g (frozen) | not available |
| 2026-12-07-safeway.csv:338 | burger_bun | ACE Bakery Gourmet Burger Buns Classic 296 g | not available |
| 2026-12-07-safeway.csv:341 | cauliflower | Cauliflower Large 1 Count | not available |
| 2026-12-07-safeway.csv:342 | cauliflower | Orange Cauliflower | not available |
| 2026-12-07-safeway.csv:347 | italian_seasoning | McCormick Gourmet Italian Seasoning With Flax 23 g | not available |
| 2026-12-07-safeway.csv:349 | macaroni | Pasta Fermentata Elbow Macaroni Sourdough Pasta 454 g | not available |
| 2026-12-07-safeway.csv:353 | paneer | Tre Stelle Cheese Paneer 350 g | not available |
| 2026-12-07-safeway.csv:357 | red_wine_vinegar | LIV99 Vinegar Red Wine 500 ml | not available |
| 2026-12-07-safeway.csv:359 | ditalini | Barilla Pasta Ditali 410 g | not available |
| 2026-12-07-safeway.csv:360 | italian_sausage | No MSG Mild Italian Sausage | not available |
| 2026-12-07-safeway.csv:361 | italian_sausage | Mild Italian Style Turkey Sausage | not available |
| 2026-12-07-safeway.csv:362 | italian_sausage | Self Serve Sausage Turkey Mild Italian Style 125 G | not available |
| 2026-12-07-safeway.csv:367 | orzo | Panache Pasta Orzo 500 g | not available |
| 2026-12-07-safeway.csv:369 | polenta | Grace Cornmeal 2 kg | not available |
| 2026-12-07-safeway.csv:375 | chow_mein_noodle | Hon's Chow Mein Noodles 454 g | not available |
| 2026-12-07-safeway.csv:377 | doenjang | CJ Soybean Paste 500 g | not available |
| 2026-12-07-safeway.csv:383 | okra | Regular Okra 1 Bunch | not available |
| 2026-12-07-safeway.csv:384 | okra | Okra Indian | not available |
| 2026-12-07-safeway.csv:387 | orange | Orange Navel California 4.54 kg | not available |
| 2026-12-07-safeway.csv:390 | rosemary | Club House Rosemary Leaves 40 g | not available |
| 2026-12-07-safeway.csv:391 | soba | Blue Dragon Noodles Soba 250 g | not available |
| 2026-12-07-safeway.csv:393 | tostadas | Charras Corn Tostadas Jalapeno 350 g | not available |
| 2026-12-07-safeway.csv:394 | bulgur | Salem Premium Choice Yellow Fine Bulgur 908 g | not available |
| 2026-12-07-safeway.csv:396 | enchilada_sauce | La Costeña Enchilada Sauce Red 420 ml | not available |
| 2026-12-07-safeway.csv:403 | pancetta | Mastro Pancetta | not available |
| 2026-12-07-safeway.csv:405 | sriracha | Lee Kum Kee Chili Sauce Sriracha 435 ml | not available |
| 2026-12-07-safeway.csv:406 | sriracha | Huy Fong Sriracha Chili Sauce Hot 229 ml | not available |
| 2026-12-07-safeway.csv:407 | bacon | Harvest Meats Naturally Smoked Bacon Thick Sliced 1 kg | not available |
| 2026-12-07-safeway.csv:410 | baking_powder | Bob's Red Mill Double Acting Baking Powder 397 g | not available |
| 2026-12-07-safeway.csv:411 | baking_powder | Magic Baking Powder 450 g | not available |
| 2026-12-07-safeway.csv:412 | baking_powder | Compliments Baking Powder 450 g | not available |
| 2026-12-07-safeway.csv:413 | bamboo_shoot | M'Lord Bamboo Shoots 199 ml | not available |
| 2026-12-07-safeway.csv:415 | canned_salmon | Raincoast Trading Wild Pink Salmon Skinless Boneless 150 g | not available |
| 2026-12-07-safeway.csv:417 | chayote | Chayote Squash 1 Count | not available |
| 2026-12-07-safeway.csv:420 | cheese_curds | Paradise Island Cheese Curds 400 g | not available |
| 2026-12-07-safeway.csv:424 | ham_steak | Compliments Ham Steak Hickory Smoked | not available |
| 2026-12-07-safeway.csv:427 | mexican_chorizo | Spolumbo's Chorizo Sausage | not available |
| 2026-12-07-safeway.csv:428 | mustard_seed | McCormick Gourmet Mustard Seed 57 g | not available |
| 2026-12-07-safeway.csv:429 | mustard_seed | Club House Mustard Seed 165 g | not available |
| 2026-12-07-safeway.csv:432 | pie_pastry | Compliments Deep Dish Pie Shells 9-Inch 340 g (frozen) | not available |
| 2026-12-07-safeway.csv:433 | plantain | Plantain 1 Bunch | not available |
| 2026-12-07-safeway.csv:436 | radish | Green Radish | not available |
| 2026-12-07-safeway.csv:441 | smoked_turkey | Piller's Smoked Turkey Breast 125 g | not available |
| 2026-12-07-safeway.csv:442 | smoked_turkey | Buddig Turkey Smoked 55 g | not available |
| 2026-12-07-safeway.csv:448 | bitter_melon | Bitter Melon | not available |
| 2026-12-07-safeway.csv:451 | coconut_water | Kosa Coconut Water 520 ml (can) | not available |
| 2026-12-07-safeway.csv:452 | coconut_water | Vita Coco Coconut Water 1 L | not available |
| 2026-12-07-safeway.csv:454 | dried_apricots | Compliments Apricots Dried Fruit 325 g | not available |
| 2026-12-07-safeway.csv:457 | fava_beans | California Garden Fava Beans Plain 450 g | not available |
| 2026-12-07-safeway.csv:462 | jumbo_shells | Lancia Pasta Jumbo Shells 340 g | not available |
| 2026-12-07-safeway.csv:463 | lasagna_noodles | Barilla Pasta Oven-Ready Lasagne 255 g | not available |
| 2026-12-07-safeway.csv:466 | liver_spread | Paris Pâté Liver Meat Spread 78 g | not available |
| 2026-12-07-safeway.csv:468 | mango | Mangoes Red 3 Count | not available |
| 2026-12-07-safeway.csv:469 | mango | Yellow Ataulfo Mangoes 1 Count | not available |
| 2026-12-07-safeway.csv:471 | pork_belly | Pork Belly Boneless Skinless Portion Cryovac Value Size | not available |
| 2026-12-07-safeway.csv:474 | prosciutto | Marcangelo Deli Prosciutto 175 g | not available |
| 2026-12-07-safeway.csv:475 | steak_spice | Club House La Grille Montréal Steak Spice 188 g | name lacks "montreal" |
| 2026-12-17-freshco-deals.csv:18 | green_beans | Green Beans | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-17-freshco-deals.csv:29 | broccoli | Broccoli Crowns | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-17-no-frills-deals.csv:3 | ginger | Ginger | on sale and no regular price given |
| 2026-12-17-no-frills-deals.csv:14 | onion_red | Red Onion | on sale and no regular price given |
| 2026-12-17-pricesmart-deals.csv:22 | potato_russet | Potatoes - Russet Bulk, 320 Gram | size 320 g is too far from 2270 g |
| 2026-12-17-pricesmart-deals.csv:72 | avocado | Western Family - Avocado 4 Pack, 1 Each | multipack 4 contradicts "1 Each" in the name (multi-buy deals are not multipacks) |
| 2026-12-17-safeway-deals.csv:15 | onion_red | Red Onion 1 Count | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-17-safeway-deals.csv:31 | stewing_beef | Stewing Beef Cubes | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-17-safeway-deals.csv:32 | stewing_beef | Beef Stewing Cubes Boneless Value Pack | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-17-save-on-deals.csv:3 | canola_oil | Western Family - Pure Canola Oil | missing listedSize |
| 2026-12-17-save-on-deals.csv:4 | butter | Western Family - Salted Creamery Butter | missing listedSize |
| 2026-12-17-save-on-deals.csv:8 | peas | Green Peas | missing listedSize |
| 2026-12-17-save-on-deals.csv:15 | mozzarella | Western Family - Pizza Mozzarella Shredded Cheese | missing listedSize |
| 2026-12-17-save-on-deals.csv:16 | avocado | Avocados - Ripe, Fresh | missing listedSize |
| 2026-12-17-superstore-deals.csv:7 | ginger | Ginger | on sale and no regular price given |
| 2026-12-17-superstore-deals.csv:11 | green_cabbage | Cabbage, Green | on sale and no regular price given |
| 2026-12-17-superstore-deals.csv:21 | broccoli | Broccoli Crowns (By Weight) | on sale and no regular price given |
| 2026-12-17-superstore-deals.csv:23 | pork_chop | Boneless Centre Pork Chop, Club Pack | on sale and no regular price given |
| 2026-12-17-superstore-deals.csv:36 | daikon | LoBok (Daikon Radish) | on sale and no regular price given |
| 2026-12-17-superstore-deals.csv:39 | rice_short | Rice Superfino Arborio | name lacks "short" |
| 2026-12-17-superstore-deals.csv:40 | rice_short | Sticky Rice | name lacks "short" |
| 2026-12-17-superstore-deals.csv:45 | white_beans | White Kidney Beans | name lacks "cannellini" |
| 2026-12-24-freshco-deals.csv:3 | onion | Onions Yellow 1.36 kg | not available |
| 2026-12-24-freshco-deals.csv:5 | carrot | Carrots (3 lbs) 1.36 kg | not available |
| 2026-12-24-freshco-deals.csv:11 | lemon | Lemons Bag 908 g | not available |
| 2026-12-24-freshco-deals.csv:14 | bell_pepper | Rainbow Peppers Large 3 Count | not available |
| 2026-12-24-freshco-deals.csv:27 | green_beans | Green Beans | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-24-freshco-deals.csv:44 | lettuce | Romaine Hearts 3 Count | name lacks "lettuce" |
| 2026-12-24-freshco-deals.csv:45 | broccoli | Broccoli Crowns | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-24-freshco-deals.csv:49 | tomato_paste | Martelli Concentrated Tomato Paste 147 ml | not available |
| 2026-12-24-freshco-deals.csv:50 | corn | Green Giant Whole Kernel Corn Frozen Vegetables 750 g | not available |
| 2026-12-24-no-frills-deals.csv:5 | green_cabbage | Cabbage, Green | on sale and no regular price given |
| 2026-12-24-no-frills-deals.csv:12 | parsley | Italian Parsley | not available |
| 2026-12-24-pricesmart-deals.csv:19 | tomato | Tomatoes - Roma, Fresh, 90 Gram | size 90 g is too far from 6 roma tomatoes |
| 2026-12-24-pricesmart-deals.csv:21 | bell_pepper | Bell Peppers - Red, Hot House, 226 Gram | name contains "hot" |
| 2026-12-24-pricesmart-deals.csv:25 | potato_russet | Potatoes - Russet Potatoes Bulk, 320 Gram | size 320 g is too far from 2270 g |
| 2026-12-24-pricesmart-deals.csv:70 | mozzarella | Cracker Barrel - Mozza Shredded Cheese, 320 Gram | name lacks "mozzarella" |
| 2026-12-24-safeway-deals.csv:3 | onion | Onions Yellow 1.36 kg | not available |
| 2026-12-24-safeway-deals.csv:5 | carrot | Carrots (3 lbs) 1.36 kg | not available |
| 2026-12-24-safeway-deals.csv:26 | onion_red | Red Onion 1 Count | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-24-safeway-deals.csv:32 | beef_stock | Compliments Bouillon Concentrate Beef 500 ml | name lacks "stock or broth" |
| 2026-12-24-safeway-deals.csv:34 | broccoli | Broccoli Crowns | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-24-safeway-deals.csv:38 | pork_chop | S/C Boneless Pork Loin Center Chop | not available |
| 2026-12-24-safeway-deals.csv:39 | pork_chop | Pork Loin Centre & Rib Chops Boneless Family Size | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-24-safeway-deals.csv:40 | pork_chop | Pork Loin Center & Rib Chops Boneless | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-24-safeway-deals.csv:41 | tomato_paste | Panache Tomato Paste In Tube 147 ml | not available |
| 2026-12-24-safeway-deals.csv:42 | ketchup | Primal Kitchen Ketchup Style Sauce 320 ml | name contains "sauce" |
| 2026-12-24-safeway-deals.csv:47 | stewing_beef | Stewing Beef Cubes | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-24-safeway-deals.csv:48 | stewing_beef | Beef Stewing Cubes Boneless Value Pack | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-24-superstore-deals.csv:4 | rice_jasmine | Jasmine Rice | not available |
| 2026-12-24-superstore-deals.csv:14 | ground_pork | Free From Lean Ground Pork | not available |
| 2026-12-24-thrifty-deals.csv:11 | potato_russet | Compliments Russet Potato Poly Bag 4.54 kg | not available |
| 2026-12-24-thrifty-deals.csv:20 | sirloin | Sterling Silver Top Sirloin Steak Value Pack | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-24-thrifty-deals.csv:21 | sirloin | Sterling Silver Top Sirloin Steak | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-24-thrifty-deals.csv:22 | sirloin | Sterling Silver Grilling Family Size Top Sirloin Steak | not available |
| 2026-12-24-thrifty-deals.csv:23 | panko | Kikkoman Panko Bread Crumbs Whole Wheat 227 g | not available |
| 2026-12-24-thrifty-deals.csv:24 | panko | Martelli Bread Crumbs Plain Panko 227 g | not available |
| 2026-12-24-thrifty-deals.csv:34 | beef_stock | Compliments Bouillon Concentrate Beef 500 ml | name lacks "stock or broth" |
| 2026-12-24-thrifty-deals.csv:37 | pork_chop | Boneless Pork Loin Centre Chops | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-24-thrifty-deals.csv:38 | pork_chop | S/C Boneless Pork Loin Center Chop | not available |
| 2026-12-24-thrifty-deals.csv:39 | pork_chop | Boneless Pork Loin Centre Cut Chops | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-24-thrifty-deals.csv:40 | tomato_paste | Panache In Tube Tomato Paste 147 ml | not available |
| 2026-12-24-thrifty-deals.csv:41 | peanuts | Roasted, Unsalted Peanuts | sold by weight but no per-kg or per-lb price in unitPriceShown |
| 2026-12-24-thrifty-deals.csv:43 | milk | Natrel Lactose-Free 2% Milk 2 L | name contains "lactose" |
| 2026-12-24-thrifty-deals.csv:46 | pita | Zorbas White Pita Bread 450 g | not available |
| 2026-12-24-thrifty-deals.csv:47 | pita | Zorbas Multigrain Pita Bread 450 g | not available |
| 2026-12-24-tnt-deals.csv:7 | broccoli | Crown Broccoli (1.5lb) | price and size don't match the unit price shown ($1.88/lb) |
| 2026-12-24-walmart-deals.csv:13 | cheddar | Armstrong Old Cheddar Cheese | missing listedSize |
| 2026-12-24-walmart-deals.csv:14 | cheddar | Balderson Old White Cheddar Cheese | missing listedSize |
| 2026-12-24-walmart-deals.csv:15 | cheddar | Balderson Old Cheddar Cheese | missing listedSize |
| 2026-12-24-walmart-deals.csv:19 | mozzarella | Armstrong Pizza Mozzarella Shredded Cheese | missing listedSize |

## No published price yet

Approved Muse rows and Statistics Canada averages count; staged files do not.

`sub_roll`, `queso_fresco`, `ricotta_salata`, `lumpia_wrapper`, `filo`, `annatto_oil`, `hominy`, `chili_bean_paste`, `guajillo`, `soya_chunks`, `fermented_black_beans`, `shrimp_paste`, `aburaage`, `massaman_paste`, `panang_paste`, `danmuji`, `mole_paste`, `rice_paper`, `yellow_curry_paste`, `vermicelli_wheat`, `mackerel`, `nopales`, `galangal`, `green_papaya`, `makrut_lime_leaf`, `wide_rice_noodle`, `kimchi`, `five_spice`, `chili_flakes`
