Put Muse's price files here, one CSV per retailer and day, e.g. `2026-12-02-superstore.csv`.

Columns, exactly: `date,storeId,bannerId,ingredientId,productName,listedSize,listedUnit,shelfPrice,regularPrice,onSale,url`

Instructions for Muse: [muse/MUSE_PROMPT.md](../../muse/MUSE_PROMPT.md). Prices older than 90 days stop counting
automatically; delete old files whenever you like. What was accepted or rejected: [reports/import.md](../../reports/import.md).
