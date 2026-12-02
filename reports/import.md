# Price import report

Built 2026-12-02 11:11 UTC.

- Rows in Muse files: **555**: 520 passed, 0 flagged, 35 rejected
- Published prices in history: **49**
- Ingredients with no published price yet (Muse or Statistics Canada): **173** of 253

## Waiting for your approval

New Muse files are not published until you approve them. Add each file name on its own line in
`sources/approvals.txt` (and, for a flagged row you checked, its `file.csv:line`).

- `2026-12-02-superstore-2.csv`: 471 rows ready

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
| 2026-12-02-superstore.csv:20 | chicken_breast | Boneless Skinless Chicken Breasts | can't compare "1 each" with 1000 g |
| 2026-12-02-superstore.csv:23 | chicken_thigh | Extra Lean Boneless Skinless Chicken Thighs | can't compare "1 each" with 1200 g |
| 2026-12-02-superstore.csv:32 | chickpeas | Chickpeas | not available |
| 2026-12-02-superstore.csv:43 | carrot | Carrots, Bunched | can't compare "1 each" with 907 g |
| 2026-12-02-superstore.csv:55 | onion | Diced Onions | name contains "diced" |

## No published price yet

Approved Muse rows and Statistics Canada averages count; staged files do not.

`burger_bun`, `corn_tortilla`, `sub_roll`, `flour_tortilla`, `feta`, `cheese_curds`, `paneer`, `parmesan`, `queso_fresco`, `ricotta`, `ricotta_salata`, `sour_cream`, `pie_pastry`, `edamame`, `udon`, `fish_cake`, `lumpia_wrapper`, `white_fish`, `annatto_oil`, `hominy`, `chili_bean_paste`, `chili_oil`, `sesame_paste`, `chipotle_adobo`, `coconut_milk`, `coconut_water`, `tostadas`, `dark_soy`, `dashi`, `guajillo`, `dried_seaweed`, `soba`, `soya_chunks`, `wheat_noodle`, `fermented_black_beans`, `shrimp_paste`, `fish_sauce`, `rice_noodle`, `aburaage`, `gochujang`, `curry_roux`, `rice_cakes`, `doenjang`, `liver_spread`, `massaman_paste`, `mirin`, `nori`, `oyster_sauce`, `panang_paste`, `danmuji`, `mole_paste`, `rice_flour`, `rice_paper`, `vermicelli`, `rice_vinegar`, `sesame_seeds`, `rice_wine`, `sinigang_mix`, `bamboo_shoot`, `sriracha`, `glass_noodles`, `tamarind`, `green_curry_paste`, `red_curry_paste`, `yellow_curry_paste`, `vermicelli_wheat`, `sesame_oil`, `tonkatsu_sauce`, `pancetta`, `ground_chicken`, `ground_pork`, `ground_turkey`, `mackerel`, `italian_sausage`, `prosciutto`, `mexican_chorizo`, `ham_steak`, `smoked_turkey`, `anchovy`, `apple_cider_vinegar`, `basil_pesto`, `beef_stock`, `brown_sugar`, `bulgur`, `fava_beans`, `pinto_beans`, `capers`, `chicken_stock`, `chickpea_flour`, `polenta`, `cornstarch`, `couscous`, `dijon`, `dried_apricots`, `egg_noodle`, `evaporated_milk`, `jumbo_shells`, `honey`, `maple_syrup`, `panko`, `barley`, `pineapple`, `black_olives`, `raisins`, `enchilada_sauce`, `red_wine_vinegar`, `gnocchi`, `tomato_paste`, `cashews`, `veg_stock`, `white_vinegar`, `wild_rice_blend`, `worcestershire`, `bok_choy`, `spinach`, `cauliflower`, `chayote`, `cherry_tomato`, `nopales`, `daikon`, `eggplant`, `parsley`, `basil`, `dill`, `galangal`, `ginger`, `mint`, `sage`, `shiitake`, `green_beans`, `green_onion`, `jalapeno`, `lemongrass`, `makrut_lime_leaf`, `mango`, `bean_sprouts`, `napa_cabbage`, `okra`, `plantain`, `poblano`, `radish`, `snow_peas`, `thai_basil`, `zucchini`, `dumpling_wrapper`, `wide_rice_noodle`, `kimchi`, `chow_mein_noodle`, `miso`, `bay_leaf`, `black_pepper`, `chili_powder`, `cinnamon_stick`, `cumin_seed`, `curry_powder`, `oregano`, `rosemary`, `thyme`, `garam_masala`, `cinnamon`, `coriander`, `cumin`, `sumac`, `turmeric`, `white_pepper`, `italian_seasoning`, `steak_spice`, `mustard_seed`, `paprika`, `chili_flakes`, `salt`, `smoked_paprika`, `star_anise`
