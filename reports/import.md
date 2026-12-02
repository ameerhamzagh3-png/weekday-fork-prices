# Price import report

Built 2026-12-02 11:05 UTC.

- Rows in Muse files: **555**: 372 passed, 33 flagged, 150 rejected
- Published prices in history: **48**
- Ingredients with no published price yet (Muse or Statistics Canada): **173** of 253

## Waiting for your approval

New Muse files are not published until you approve them. Add each file name on its own line in
`sources/approvals.txt` (and, for a flagged row you checked, its `file.csv:line`).

- `2026-12-02-superstore-2.csv`: 339 rows ready

## Flagged for review

Unusual but possibly genuine prices. Check the product page, then approve the row or leave it out.

| Row | Ingredient | Product | Why |
|---|---|---|---|
| 2026-12-02-superstore-2.csv:7 | eggs | Large Size Eggs 12 Pack | $4.26 vs $6.50 last time |
| 2026-12-02-superstore-2.csv:8 | milk | 2% Regular Milk | $4.97 vs $7.99 last time |
| 2026-12-02-superstore-2.csv:11 | cheddar | Old Cheddar Cheese | $7.79 vs $5.02 last time |
| 2026-12-02-superstore-2.csv:14 | soy_sauce | Soy Sauce | $2.54 vs $5.91 last time |
| 2026-12-02-superstore-2.csv:15 | soy_sauce | Soy Sauce | $2.79 vs $5.91 last time |
| 2026-12-02-superstore-2.csv:19 | bacon | Original Natural Bacon | $7.69 vs $4.97 last time |
| 2026-12-02-superstore-2.csv:23 | chicken_thigh | Halal Boneless Skinless Chicken Thighs | $22.50 vs $34.37 last time |
| 2026-12-02-superstore-2.csv:27 | canola_oil | 100% Pure Canola Oil | $6.92 vs $10.64 last time |
| 2026-12-02-superstore-2.csv:34 | rice_jasmine | Thai Hom Mali Scented Jasmine Rice | $5.50 vs $12.77 last time |
| 2026-12-02-superstore-2.csv:35 | spaghetti | Spaghetti | $1.97 is more than 3x away from the BC average $6.53 |
| 2026-12-02-superstore-2.csv:37 | spaghetti | Spaghetti Club Size | $2.02 is more than 3x away from the BC average $6.53 |
| 2026-12-02-superstore-2.csv:38 | carrot | Carrots, 2 lb bag | $3.99 vs $2.40 last time |
| 2026-12-02-superstore-2.csv:42 | garlic | Garlic, 5 Count | $0.96 vs $1.65 last time |
| 2026-12-02-superstore-2.csv:46 | potato_russet | Russet Potatoes, 10 lb Bag | $3.00 vs $7.97 last time |
| 2026-12-02-superstore-2.csv:49 | onion | Yellow Onions, 3 lb Bag | $3.75 vs $1.95 last time |
| 2026-12-02-superstore-2.csv:271 | macaroni | Elbow Macaroni | $1.97 is more than 3x away from the BC average $6.53 |
| 2026-12-02-superstore-2.csv:272 | macaroni | Elbow Macaroni Club Size | $2.02 is more than 3x away from the BC average $6.53 |
| 2026-12-02-superstore-2.csv:311 | penne | Penne Rigate Pasta | $1.97 is more than 3x away from the BC average $6.53 |
| 2026-12-02-superstore.csv:5 | eggs | Large Size Eggs 12 Pack | $4.26 vs $6.50 last time |
| 2026-12-02-superstore.csv:8 | milk | 2% Regular Milk | $4.97 vs $7.99 last time |
| 2026-12-02-superstore.csv:12 | cheddar | Old Cheddar Cheese | $7.79 vs $5.02 last time |
| 2026-12-02-superstore.csv:14 | soy_sauce | Soy Sauce | $2.54 vs $5.91 last time |
| 2026-12-02-superstore.csv:15 | soy_sauce | Soy Sauce | $2.79 vs $5.91 last time |
| 2026-12-02-superstore.csv:18 | bacon | Original Natural Bacon | $7.69 vs $4.97 last time |
| 2026-12-02-superstore.csv:24 | chicken_thigh | Halal Boneless Skinless Chicken Thighs | $22.50 vs $34.37 last time |
| 2026-12-02-superstore.csv:29 | canola_oil | 100% Pure Canola Oil | $6.92 vs $10.64 last time |
| 2026-12-02-superstore.csv:35 | rice_jasmine | Thai Hom Mali Scented Jasmine Rice | $5.50 vs $12.77 last time |
| 2026-12-02-superstore.csv:41 | carrot | Carrots | $3.99 vs $2.40 last time |
| 2026-12-02-superstore.csv:46 | garlic | Garlic, 5 Count | $0.96 vs $1.65 last time |
| 2026-12-02-superstore.csv:50 | potato_russet | Russet Potatoes, 10 lb Bag | $3.00 vs $7.97 last time |
| 2026-12-02-superstore.csv:53 | onion | Yellow Onions, 3 lb Bag | $3.75 vs $1.95 last time |

## Rejected rows

Fix the row (or the spec in `sources/spec-overrides.json`) and upload again.

| Row | Ingredient | Product | Reason |
|---|---|---|---|
| 2026-12-02-superstore-2.csv:50 | burger_bun | Hamburger Buns | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:51 | burger_bun | Gusto! Original Hamburger Buns | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:52 | burger_bun | Burger Buns Gigantico | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:53 | corn_tortilla | Corn Tortillas | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:54 | corn_tortilla | Corn Tortillas | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:55 | corn_tortilla | Corn Tortillas Soft Taco Size | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:56 | flour_tortilla | Large Flour Tortillas | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:57 | flour_tortilla | Medium Flour Tortillas | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:58 | flour_tortilla | Soft Flour Tortillas, Large 8 ct | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:59 | naan | Original Naan Flatbreads | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:60 | naan | Traditional Naan Rounds | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:61 | naan | Santosh Naan Plain, 5-Pack | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:62 | pita | White Pita Breads | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:63 | wholegrain_bread | Whole Wheat Bread | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:64 | wholegrain_bread | Thick Slice 100% Whole Wheat Bread | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:65 | wholegrain_bread | 12 Grain Bread | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:66 | feta | Feta Cheese | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:67 | feta | Cheese, Feta | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:68 | feta | Feta Cheese In Brine | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:69 | cheese_curds | Squeak'rs White Cheese Curds | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:70 | paneer | Paneer | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:71 | paneer | Malai Paneer 20% M.F. | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:72 | paneer | Paneer | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:73 | parmesan | Parmesan Shredded Cheese | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:74 | parmesan | Grated Parmesan Cheese | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:75 | parmesan | Shredded Parmesan Cheese, Very Fine Shred | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:76 | greek_yogurt | 0% M.F. Plain Greek Yogurt | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:77 | greek_yogurt | Plain Greek Yogurt Club Size 0% M.F. | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:78 | greek_yogurt | Greek 0% Yogurt, Plain, High Protein | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:79 | ricotta | Ricotta | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:80 | ricotta | Ricotta | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:81 | ricotta | Ricotta Cheese | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:82 | texmex_cheese | Tex Mex Shredded Cheese Blend | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:83 | texmex_cheese | Tex Mex Shredded Cheese | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:84 | texmex_cheese | Tex Mex Shredded Cheese | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:85 | mozzarella | Shredded Mozzarella | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:86 | mozzarella | Pizza Mozzarella Shredded Cheese | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:87 | mozzarella | Mozzarella Shredded Cheese | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:88 | sour_cream | Sour Cream | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:89 | sour_cream | Sour Cream | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:90 | sour_cream | Sour Cream | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:91 | heavy_cream | 33% Whipping Cream | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:92 | heavy_cream | 33% Whipping Cream | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:93 | heavy_cream | 33% Whipping Cream | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:94 | corn | Peaches N Cream Corn | name lacks "frozen" |
| 2026-12-02-superstore-2.csv:95 | corn | Peaches & Cream Corn | name lacks "frozen" |
| 2026-12-02-superstore-2.csv:96 | corn | Whole Kernel Corn | name lacks "frozen" |
| 2026-12-02-superstore-2.csv:97 | peas | Summer Sweet Peas | name lacks "frozen" |
| 2026-12-02-superstore-2.csv:98 | peas | Assorted Sizes Green Peas | name lacks "frozen" |
| 2026-12-02-superstore-2.csv:99 | peas | Frozen Green Peas Club Size | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:100 | pie_pastry | Deep Dish Pie Shells | name lacks "frozen" |
| 2026-12-02-superstore-2.csv:101 | pie_pastry | Pie Shells, Original | name lacks "frozen" |
| 2026-12-02-superstore-2.csv:102 | pie_pastry | Deep Dish Pie Shells | name lacks "frozen" |
| 2026-12-02-superstore-2.csv:103 | edamame | Edamame | name lacks "frozen" |
| 2026-12-02-superstore-2.csv:104 | edamame | Frozen Edamame | name lacks "shelled" |
| 2026-12-02-superstore-2.csv:105 | edamame | Frozen Edamame Club Size | not available |
| 2026-12-02-superstore-2.csv:106 | udon | Sanuki-Style Udon | name lacks "frozen" |
| 2026-12-02-superstore-2.csv:107 | udon | Udon Noodles | name lacks "frozen" |
| 2026-12-02-superstore-2.csv:108 | udon | Udon Noodles | name lacks "frozen" |
| 2026-12-02-superstore-2.csv:109 | shrimp | Peeled Raw Pacific White Shrimp | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:110 | shrimp | Raw Shrimp P&D Tail On 16/20 | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:111 | shrimp | Raw Wild Shrimp, Easy Peel | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:112 | white_fish | Basa Fillets | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:113 | white_fish | Basa Fillets | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:114 | white_fish | Tilapia Fillets | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:115 | chili_oil | Chiu Chow Style Chili Crisp Oil | not available |
| 2026-12-02-superstore-2.csv:116 | sesame_paste | Sesame Paste | name lacks "chinese" |
| 2026-12-02-superstore-2.csv:117 | chipotle_adobo | Chipotle Peppers in Adobo Sauce | name contains "sauce" |
| 2026-12-02-superstore-2.csv:118 | coconut_milk | Coconut Milk | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:119 | coconut_milk | Canned Coconut Milk | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:120 | coconut_milk | Coconut Milk | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:121 | coconut_water | 100% Coconut Water | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:122 | coconut_water | 1 Coconut Water | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:123 | coconut_water | 100% Pure Coconut Water | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:124 | tostadas | Corn Tostadas Original Flavor With Sea Salt | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:125 | dark_soy | Premium Dark Soy Sauce | multipack must be a whole number of packages |
| 2026-12-02-superstore-2.csv:126 | dashi | Bonito Fish Stock | name lacks "dashi" |
| 2026-12-02-superstore-2.csv:138 | gochujang | O Food Gochujang (Korea Chili Sauce) | name contains "sauce" |
| 2026-12-02-superstore-2.csv:143 | nori | T&T Sushi Nori Roasted Seaweed Sheets | can't compare "27 g" with 10 pieces |
| 2026-12-02-superstore-2.csv:151 | vermicelli | Rooster Kongmoon Rice Stick Vermicelli | not available |
| 2026-12-02-superstore-2.csv:152 | vermicelli | President's Choice Rice Vermicelli Noodles | not available |
| 2026-12-02-superstore-2.csv:156 | sesame_seeds | No Name Sesame Seeds | not available |
| 2026-12-02-superstore-2.csv:158 | sriracha | Huy Fong Sriracha Sauce | name contains "sauce" |
| 2026-12-02-superstore-2.csv:159 | sriracha | Lee Kum Kee Sriracha Sauce | name contains "sauce" |
| 2026-12-02-superstore-2.csv:160 | sriracha | Flying Goose Sriracha Hot Chili Sauce Original | name contains "sauce" |
| 2026-12-02-superstore-2.csv:164 | red_curry_paste | Thai Kitchen Red Curry Paste | name contains "kit" |
| 2026-12-02-superstore-2.csv:180 | pork_shoulder | Pork Shoulder Blade Club Pack | sold by weight and on sale: the regular per-kg price is not shown |
| 2026-12-02-superstore-2.csv:239 | pinto_beans | Pinto Beans | not available |
| 2026-12-02-superstore-2.csv:242 | chickpea_flour | Desi Chickpea Flour | size 5 kg is too far from 900 g |
| 2026-12-02-superstore-2.csv:243 | chickpea_flour | Chick Peas Flour | name lacks "chickpea" |
| 2026-12-02-superstore-2.csv:247 | cornstarch | Gluten-Free Corn Starch | name lacks "cornstarch" |
| 2026-12-02-superstore-2.csv:248 | cornstarch | 100% Pure Corn Starch | name lacks "cornstarch" |
| 2026-12-02-superstore-2.csv:249 | cornstarch | Corn Starch | name lacks "cornstarch" |
| 2026-12-02-superstore-2.csv:267 | brown_lentils | Brown Lentils | size 4.989 kg is too far from 900 g |
| 2026-12-02-superstore-2.csv:275 | evaporated_milk | Evaporated Milk | price and size don't match the unit price shown ($0.65/100ml) |
| 2026-12-02-superstore-2.csv:278 | split_peas | Green Spilt Peas | size 5 kg is too far from 900 g |
| 2026-12-02-superstore-2.csv:307 | panko | Panko Bread Crumbs | name lacks "breadcrumbs" |
| 2026-12-02-superstore-2.csv:308 | panko | Whole Wheat Panko Bread Crumbs | name lacks "breadcrumbs" |
| 2026-12-02-superstore-2.csv:317 | black_olives | Black Olives, Sliced Ripe | name contains "sliced" |
| 2026-12-02-superstore-2.csv:318 | black_olives | Black Olives, Sliced | name contains "sliced" |
| 2026-12-02-superstore-2.csv:354 | worcestershire | Worchestershire Sauce | name lacks "worcestershire" |
| 2026-12-02-superstore-2.csv:363 | bok_choy | Baby Bok Choy Jr | sold by weight and on sale: the regular per-kg price is not shown |
| 2026-12-02-superstore-2.csv:364 | bok_choy | Shanghai Bok Choy | sold by weight and on sale: the regular per-kg price is not shown |
| 2026-12-02-superstore-2.csv:377 | celery | Celery Root | can't compare "1 kg" with 1 bunch |
| 2026-12-02-superstore-2.csv:381 | daikon | LoBok (Daikon Radish) | sold by weight and on sale: the regular per-kg price is not shown |
| 2026-12-02-superstore-2.csv:386 | cucumber | English Cucumber 3Ct | price and size don't match the unit price shown ($1.26/1ea) |
| 2026-12-02-superstore-2.csv:389 | basil | Basil | can't compare "28 g" with 1 bunch |
| 2026-12-02-superstore-2.csv:390 | basil | Fresh Basil | can't compare "80 g" with 1 bunch |
| 2026-12-02-superstore-2.csv:392 | dill | Dill | not available |
| 2026-12-02-superstore-2.csv:393 | ginger | Ginger | sold by weight and on sale: the regular per-kg price is not shown |
| 2026-12-02-superstore-2.csv:395 | mint | Mint | can't compare "28 g" with 1 bunch |
| 2026-12-02-superstore-2.csv:396 | sage | Sage | can't compare "28 g" with 20 pieces |
| 2026-12-02-superstore-2.csv:403 | jalapeno | Jalapeno Hot Peppers | size 226 g is too far from 1 piece |
| 2026-12-02-superstore-2.csv:406 | lemon | Lemons, 3 lb bag | size 1.36 kg is too far from 1 piece |
| 2026-12-02-superstore-2.csv:407 | lemon | Naturally Imperfect Lemons, 4 lb Bag | size 1.85 kg is too far from 1 piece |
| 2026-12-02-superstore-2.csv:409 | lime | Naturally Imperfect Limes | size 680 g is too far from 1 piece |
| 2026-12-02-superstore-2.csv:414 | orange | Navel Oranges | size 2.27 kg is too far from 1 piece |
| 2026-12-02-superstore-2.csv:415 | orange | Mandarin Oranges | size 1.36 kg is too far from 1 piece |
| 2026-12-02-superstore-2.csv:416 | orange | Seedless Mandarin Oranges, 5 lb bag | size 5 lb is too far from 1 piece |
| 2026-12-02-superstore-2.csv:419 | radish | Radishes | can't compare "1 ea" with 250 g |
| 2026-12-02-superstore-2.csv:421 | onion_red | Red Onions, 3 lb Bag | size 1.36 kg is too far from 1 piece |
| 2026-12-02-superstore-2.csv:424 | snow_peas | Snow Peas | not available |
| 2026-12-02-superstore-2.csv:426 | thai_basil | Thai Basil | can't compare "28 g" with 1 bunch |
| 2026-12-02-superstore-2.csv:432 | zucchini | Yellow Zucchini | not available |
| 2026-12-02-superstore-2.csv:433 | dumpling_wrapper | Dumpling Wrappers | can't compare "400 g" with 40 pieces |
| 2026-12-02-superstore-2.csv:441 | bay_leaf | Bay Leaves | can't compare "25 g" with 20 pieces |
| 2026-12-02-superstore-2.csv:442 | bay_leaf | Bay Leaves | can't compare "20 g" with 20 pieces |
| 2026-12-02-superstore-2.csv:443 | bay_leaf | Bay Leaves | can't compare "13 g" with 20 pieces |
| 2026-12-02-superstore-2.csv:444 | black_pepper | Ground Black Pepper | not available |
| 2026-12-02-superstore-2.csv:450 | cinnamon_stick | Cinnamon Sticks | can't compare "100 g" with 10 pieces |
| 2026-12-02-superstore-2.csv:451 | cinnamon_stick | Cinnamon Sticks | can't compare "100 g" with 10 pieces |
| 2026-12-02-superstore-2.csv:452 | cumin_seed | Cumin Seeds, Jeera | size 400 g is too far from 60 g jar |
| 2026-12-02-superstore-2.csv:454 | cumin_seed | Cumin Seeds, Jeera | size 1 kg is too far from 60 g jar |
| 2026-12-02-superstore-2.csv:467 | garam_masala | Garam Masala | size 400 g is too far from 60 g jar |
| 2026-12-02-superstore-2.csv:477 | cumin | Ground Cumin, Pisa Jeera | size 400 g is too far from 60 g jar |
| 2026-12-02-superstore-2.csv:480 | turmeric | Ground Turmeric | size 400 g is too far from 60 g jar |
| 2026-12-02-superstore-2.csv:481 | turmeric | Turmeric Ground | size 1 kg is too far from 60 g jar |
| 2026-12-02-superstore-2.csv:484 | white_pepper | Ground White Pepper | not available |
| 2026-12-02-superstore-2.csv:486 | italian_seasoning | Italian Gluten-Free One Step Seasoning | size 2 x 123 g is too far from 20 g jar |
| 2026-12-02-superstore-2.csv:488 | steak_spice | La Grille Montreal Steak Spice Seasoning | size 825 g is too far from 100 g |
| 2026-12-02-superstore-2.csv:492 | paprika | Paprika | size 400 g is too far from 60 g jar |
| 2026-12-02-superstore-2.csv:500 | star_anise | Star Anise | not available |
| 2026-12-02-superstore-2.csv:501 | star_anise | Star Anise Spice | can't compare "20 g" with 20 pieces |
| 2026-12-02-superstore-2.csv:502 | star_anise | Star Anise | not available |
| 2026-12-02-superstore.csv:20 | chicken_breast | Boneless Skinless Chicken Breasts | can't compare "1 each" with 1000 g |
| 2026-12-02-superstore.csv:23 | chicken_thigh | Extra Lean Boneless Skinless Chicken Thighs | can't compare "1 each" with 1200 g |
| 2026-12-02-superstore.csv:32 | chickpeas | Chickpeas | not available |
| 2026-12-02-superstore.csv:43 | carrot | Carrots, Bunched | can't compare "1 each" with 907 g |
| 2026-12-02-superstore.csv:45 | garlic | Garlic Bulbs | size 1 kg is too far from 3 bulbs |
| 2026-12-02-superstore.csv:55 | onion | Diced Onions | name contains "diced" |

## No published price yet

Approved Muse rows and Statistics Canada averages count; staged files do not.

`burger_bun`, `corn_tortilla`, `sub_roll`, `flour_tortilla`, `feta`, `cheese_curds`, `paneer`, `parmesan`, `queso_fresco`, `ricotta`, `ricotta_salata`, `sour_cream`, `pie_pastry`, `edamame`, `udon`, `fish_cake`, `lumpia_wrapper`, `white_fish`, `annatto_oil`, `hominy`, `chili_bean_paste`, `chili_oil`, `sesame_paste`, `chipotle_adobo`, `coconut_milk`, `coconut_water`, `tostadas`, `dark_soy`, `dashi`, `guajillo`, `dried_seaweed`, `soba`, `soya_chunks`, `wheat_noodle`, `fermented_black_beans`, `shrimp_paste`, `fish_sauce`, `rice_noodle`, `aburaage`, `gochujang`, `curry_roux`, `rice_cakes`, `doenjang`, `liver_spread`, `massaman_paste`, `mirin`, `nori`, `oyster_sauce`, `panang_paste`, `danmuji`, `mole_paste`, `rice_flour`, `rice_paper`, `vermicelli`, `rice_vinegar`, `sesame_seeds`, `rice_wine`, `sinigang_mix`, `bamboo_shoot`, `sriracha`, `glass_noodles`, `tamarind`, `green_curry_paste`, `red_curry_paste`, `yellow_curry_paste`, `vermicelli_wheat`, `sesame_oil`, `tonkatsu_sauce`, `pancetta`, `ground_chicken`, `ground_pork`, `ground_turkey`, `mackerel`, `italian_sausage`, `prosciutto`, `mexican_chorizo`, `ham_steak`, `smoked_turkey`, `anchovy`, `apple_cider_vinegar`, `basil_pesto`, `beef_stock`, `brown_sugar`, `bulgur`, `fava_beans`, `pinto_beans`, `capers`, `chicken_stock`, `chickpea_flour`, `polenta`, `cornstarch`, `couscous`, `dijon`, `dried_apricots`, `egg_noodle`, `evaporated_milk`, `jumbo_shells`, `honey`, `maple_syrup`, `panko`, `barley`, `pineapple`, `black_olives`, `raisins`, `enchilada_sauce`, `red_wine_vinegar`, `gnocchi`, `tomato_paste`, `cashews`, `veg_stock`, `white_vinegar`, `wild_rice_blend`, `worcestershire`, `bok_choy`, `spinach`, `cauliflower`, `chayote`, `cherry_tomato`, `nopales`, `daikon`, `eggplant`, `parsley`, `basil`, `dill`, `galangal`, `ginger`, `mint`, `sage`, `shiitake`, `green_beans`, `green_onion`, `jalapeno`, `lemongrass`, `makrut_lime_leaf`, `mango`, `bean_sprouts`, `napa_cabbage`, `okra`, `plantain`, `poblano`, `radish`, `snow_peas`, `thai_basil`, `zucchini`, `dumpling_wrapper`, `wide_rice_noodle`, `kimchi`, `chow_mein_noodle`, `miso`, `bay_leaf`, `black_pepper`, `chili_powder`, `cinnamon_stick`, `cumin_seed`, `curry_powder`, `oregano`, `rosemary`, `thyme`, `garam_masala`, `cinnamon`, `coriander`, `cumin`, `sumac`, `turmeric`, `white_pepper`, `italian_seasoning`, `steak_spice`, `mustard_seed`, `paprika`, `chili_flakes`, `salt`, `smoked_paprika`, `star_anise`
