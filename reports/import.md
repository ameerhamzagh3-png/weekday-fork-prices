# Price import report

Built 2026-12-02 10:15 UTC.

- Rows in Muse files: **54**: 46 passed, 2 flagged, 6 rejected
- Published prices in history: **0**
- Ingredients with no published price yet (Muse or Statistics Canada): **176** of 253

## Waiting for your approval

New Muse files are not published until you approve them. Add each file name on its own line in
`sources/approvals.txt` (and, for a flagged row you checked, its `file.csv:line`).

- `2026-12-02-superstore.csv`: 46 rows ready

## Flagged for review

Unusual but possibly genuine prices. Check the product page, then approve the row or leave it out.

| Row | Ingredient | Product | Why |
|---|---|---|---|
| 2026-12-02-superstore.csv:38 | spaghetti | Spaghetti | $1.97 is more than 3x away from the BC average $6.53 |
| 2026-12-02-superstore.csv:40 | spaghetti | Spaghetti Club Size | $2.02 is more than 3x away from the BC average $6.53 |

## Rejected rows

Fix the row (or the spec in `sources/spec-overrides.json`) and upload again.

| Row | Ingredient | Product | Reason |
|---|---|---|---|
| 2026-12-02-superstore.csv:20 | chicken_breast | Boneless Skinless Chicken Breasts | can't compare "1 each" with 1000 g |
| 2026-12-02-superstore.csv:23 | chicken_thigh | Extra Lean Boneless Skinless Chicken Thighs | can't compare "1 each" with 1200 g |
| 2026-12-02-superstore.csv:32 | chickpeas | Chickpeas | not available |
| 2026-12-02-superstore.csv:43 | carrot | Carrots, Bunched | can't compare "1 each" with 907 g |
| 2026-12-02-superstore.csv:45 | garlic | Garlic Bulbs | size 1 kg is too far from 3 bulbs |
| 2026-12-02-superstore.csv:55 | onion | Diced Onions | name contains "diced" |

## No published price yet

Approved Muse rows and Statistics Canada averages count; staged files do not.

`burger_bun`, `corn_tortilla`, `sub_roll`, `flour_tortilla`, `feta`, `cheese_curds`, `paneer`, `parmesan`, `queso_fresco`, `ricotta`, `ricotta_salata`, `sour_cream`, `pie_pastry`, `edamame`, `udon`, `fish_cake`, `lumpia_wrapper`, `white_fish`, `annatto_oil`, `hominy`, `chili_bean_paste`, `chili_oil`, `sesame_paste`, `chipotle_adobo`, `coconut_milk`, `coconut_water`, `tostadas`, `dark_soy`, `dashi`, `guajillo`, `dried_seaweed`, `soba`, `soya_chunks`, `wheat_noodle`, `fermented_black_beans`, `shrimp_paste`, `fish_sauce`, `rice_noodle`, `aburaage`, `gochujang`, `curry_roux`, `rice_cakes`, `doenjang`, `liver_spread`, `massaman_paste`, `mirin`, `nori`, `oyster_sauce`, `panang_paste`, `danmuji`, `mole_paste`, `rice_flour`, `rice_paper`, `vermicelli`, `rice_vinegar`, `sesame_seeds`, `rice_wine`, `sinigang_mix`, `bamboo_shoot`, `soy_sauce`, `sriracha`, `glass_noodles`, `tamarind`, `green_curry_paste`, `red_curry_paste`, `yellow_curry_paste`, `vermicelli_wheat`, `sesame_oil`, `tonkatsu_sauce`, `pancetta`, `ground_chicken`, `ground_pork`, `ground_turkey`, `mackerel`, `italian_sausage`, `prosciutto`, `mexican_chorizo`, `ham_steak`, `smoked_turkey`, `anchovy`, `apple_cider_vinegar`, `basil_pesto`, `beef_stock`, `brown_sugar`, `bulgur`, `fava_beans`, `pinto_beans`, `capers`, `chicken_stock`, `chickpea_flour`, `polenta`, `cornstarch`, `couscous`, `dijon`, `dried_apricots`, `egg_noodle`, `evaporated_milk`, `jumbo_shells`, `honey`, `maple_syrup`, `panko`, `barley`, `pineapple`, `black_olives`, `raisins`, `enchilada_sauce`, `red_wine_vinegar`, `gnocchi`, `tomato_paste`, `cashews`, `veg_stock`, `white_vinegar`, `wild_rice_blend`, `worcestershire`, `bok_choy`, `spinach`, `cauliflower`, `chayote`, `cherry_tomato`, `cilantro`, `nopales`, `daikon`, `eggplant`, `parsley`, `basil`, `dill`, `galangal`, `ginger`, `mint`, `sage`, `shiitake`, `garlic`, `green_beans`, `green_onion`, `jalapeno`, `lemongrass`, `makrut_lime_leaf`, `mango`, `bean_sprouts`, `napa_cabbage`, `okra`, `plantain`, `poblano`, `radish`, `snow_peas`, `thai_basil`, `zucchini`, `dumpling_wrapper`, `wide_rice_noodle`, `kimchi`, `chow_mein_noodle`, `miso`, `bay_leaf`, `black_pepper`, `chili_powder`, `cinnamon_stick`, `cumin_seed`, `curry_powder`, `oregano`, `rosemary`, `thyme`, `garam_masala`, `cinnamon`, `coriander`, `cumin`, `sumac`, `turmeric`, `white_pepper`, `italian_seasoning`, `steak_spice`, `mustard_seed`, `paprika`, `chili_flakes`, `salt`, `smoked_paprika`, `star_anise`
