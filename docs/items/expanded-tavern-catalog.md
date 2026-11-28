# Expanded tavern catalog (0.1.10)

Prices are base per serving, glass, measure, mug, person-night or room-night as specified, not merchant price overrides. The user-provided menu screenshots control all listed prices; the prior Wayward Lantern menu and lodging proposals supply additions. Commoner/Merchant/Noble are menu tiers, separate from inn grades. Existing items retain their IDs and prices except Goblin Piss Ale, corrected to 1 cp. Stockpot Stew/Soup is shared by lunch and dinner. Dragon Steak represents the source's [Color] Dragon Steak; choose variant locally. Rare or controversial monster-derived dishes are menu entries, not proof of availability, provenance or legality. All advertisements omit prices.

All new items are zero-weight mundane Consumable/Food documents, with quantity 1 and no automatic mechanical effects. Item Piles defaults `flags.item-piles.item.isService` to true for these catalog entries, sets a custom category, and disallows selling services back. The merchant retains control of price modifiers and quantities. Disable the service flag for takeaway inventory. Lodging does not trigger rest automatically. No actor or world merchant inventory is modified. Older imported copies do not update automatically: replace or manually update them if desired.

## Catalog

| Category | Tier | Item | Base price | Source |
|---|---|---|---:|---|
| Breakfast | commoner | Meat Stick | 3 cp | Screenshot |
| Breakfast | commoner | Roasted Locusts | 3 cp | Screenshot |
| Breakfast | commoner | Cheese Omelet | 4 cp | Screenshot |
| Breakfast | commoner | Ham & Cheese on Rye | 5 cp | Screenshot |
| Breakfast | merchant | Bacon & Egg Sandwich | 3 sp | Screenshot |
| Breakfast | merchant | Omelet "Your Way" | 3 sp | Screenshot |
| Breakfast | merchant | Bloodhawk Eggs | 4 sp | Screenshot |
| Breakfast | merchant | Bacon Stuffed Bread | 5 sp | Screenshot |
| Breakfast | noble | Frittata & Herbs | 1 gp | Screenshot |
| Breakfast | noble | Bacon & Owlbear Eggs | 2 gp | Screenshot |
| Breakfast | noble | Boar Ham Steak & Eggs | 2 gp | Screenshot |
| Breakfast | noble | Truffle Omelet | 3 gp | Screenshot |
| Lunch | commoner | Stockpot Stew/Soup | 4 cp | Screenshot |
| Lunch | commoner | "Adventurer's" Steak | 4 cp | Screenshot |
| Lunch | commoner | Minced Pork | 5 cp | Screenshot |
| Lunch | commoner | Roast Goat & Cheese | 6 cp | Screenshot |
| Lunch | merchant | Roast Lamb & Cheese | 4 sp | Screenshot |
| Lunch | merchant | Boar Tenderloin | 5 sp | Screenshot |
| Lunch | merchant | Baked Goose Breast | 5 sp | Screenshot |
| Lunch | merchant | Grilled Salmon | 6 sp | Screenshot |
| Lunch | noble | Rack of Lamb | 2 gp | Screenshot |
| Lunch | noble | Shellfish Platter | 3 gp | Screenshot |
| Lunch | noble | Dragon Turtle Soup | 4 gp | Screenshot |
| Lunch | noble | Roc Meat Tar Tar | 5 gp | Screenshot |
| Dinner | commoner | Pigeon Pot Pie | 5 cp | Screenshot |
| Dinner | commoner | Tasha's Hideous Stew | 5 cp | Screenshot |
| Dinner | commoner | Rabbit and Potato Plate | 6 cp | Screenshot |
| Dinner | merchant | Hunter's Pie | 4 sp | Screenshot |
| Dinner | merchant | Bloodhawk Breast | 5 sp | Screenshot |
| Dinner | merchant | Crocodile Steak | 5 sp | Screenshot |
| Dinner | merchant | Roasted Bullywug Legs | 6 sp | Screenshot |
| Dinner | noble | Buffalo Ribeye | 2 gp | Screenshot |
| Dinner | noble | Sahuagin Caviar | 3 gp | Screenshot |
| Dinner | noble | Owlbear Steak & Eggs | 4 gp | Screenshot |
| Dinner | noble | Dragon Steak | 5 gp | Screenshot |
| Non-Alcoholic Drinks | — | Coffee (Cup) | 5 cp | Screenshot |
| Non-Alcoholic Drinks | — | Goodberry "Wine" | 1 sp | Screenshot |
| Non-Alcoholic Drinks | — | Fruit Juice | 5 cp | Screenshot |
| Non-Alcoholic Drinks | — | Milk (Local Variety) | 2 cp | Screenshot |
| Wines & Mead | — | Abbey Red Wine | 2 sp | Screenshot |
| Wines & Mead | — | Bloodwine | 2 sp | Screenshot |
| Wines & Mead | — | Clarry Wine | 1 sp | Screenshot |
| Wines & Mead | — | Evermead | 11 gp | Screenshot |
| Wines & Mead | — | Far Ridge Red | 1 sp | Screenshot |
| Wines & Mead | — | Fire Wine | 1 sp | Screenshot |
| Wines & Mead | — | Glowfire | 2 sp | Screenshot |
| Wines & Mead | — | Highdusk Dark | 1 gp | Screenshot |
| Wines & Mead | — | Mead Wine | 1 sp | Screenshot |
| Wines & Mead | — | Redwood Dry | 1 sp | Screenshot |
| Wines & Mead | — | Special Vat | 2 sp | Screenshot |
| Wines & Mead | — | Table Wine | 6 cp | Screenshot |
| Wines & Mead | — | Temple-Under-Rock | 4 sp | Screenshot |
| Wines & Mead | — | Topaz | 2 sp | Screenshot |
| Wines & Mead | — | Spiced Wine | 1 sp | Screenshot |
| Wines & Mead | — | Westgate Ruby | 1 sp | Screenshot |
| Wines & Mead | — | Winter Wine | 2 sp | Screenshot |
| Liquors | — | Absinthe | 2 gp | Screenshot |
| Liquors | — | Cherry Fire | 2 sp | Screenshot |
| Liquors | — | Death Wish | 1 gp | Screenshot |
| Liquors | — | Elquestria | 3 gp | Screenshot |
| Liquors | — | Elverquis | 56 gp | Screenshot |
| Liquors | — | Fireball | 1 gp | Screenshot |
| Liquors | — | Flindmaker | 1 gp | Screenshot |
| Liquors | — | Hog Piss | 2 cp | Screenshot |
| Liquors | — | Kumis | 4 sp | Screenshot |
| Liquors | — | Seawine | 2 sp | Screenshot |
| Liquors | — | Shasta | 2 sp | Screenshot |
| Liquors | — | Vodka | 1 gp | Screenshot |
| Liquors | — | White Eye Whiskey | 3 gp | Screenshot |
| Liquors | — | Zzar | 15 sp | Screenshot |
| Ales & Ciders | — | Bitter Black | 9 cp | Screenshot |
| Ales & Ciders | — | Bleak Stout | 1 sp | Screenshot |
| Ales & Ciders | — | Dragon's Breath | 2 cp | Screenshot |
| Ales & Ciders | — | Goblin Piss Ale | 1 cp | Screenshot |
| Ales & Ciders | — | Golden Sands Ale | 3 cp | Screenshot |
| Ales & Ciders | — | Halfling's Best | 1 sp | Screenshot |
| Ales & Ciders | — | North Brew | 1 cp | Screenshot |
| Ales & Ciders | — | Old One Eye | 3 cp | Screenshot |
| Ales & Ciders | — | Purple Noble | 2 sp | Screenshot |
| Ales & Ciders | — | Shadowdark Ale | 4 cp | Screenshot |
| Ales & Ciders | — | Wizard's Choice | 4 cp | Screenshot |
| Ales & Ciders | — | Hill Cider | 1 sp | Screenshot |
| Ales & Ciders | — | Knee Cracker Cider | 1 cp | Screenshot |
| Ales & Ciders | — | Troll Pear Cider | 2 sp | Screenshot |
| Ales & Ciders | — | Vilhoun Cider | 1 sp | Screenshot |
| Lodging | — | Common Room Floor | 1 sp | Lodging proposal |
| Lodging | — | Shared Bunkroom | 3 sp | Lodging proposal |
| Lodging | — | Basic Private Room | 5 sp | Lodging proposal |
| Lodging | — | Standard Private Room | 8 sp | Lodging proposal |
| Lodging | — | Comfortable Room | 15 sp | Lodging proposal |
| Lodging | — | Superior Room | 3 gp | Lodging proposal |
| Breakfast | commoner | Traveler's Porridge | 4 cp | Previous poster |
| Breakfast | commoner | Farm Eggs & Frybread | 8 cp | Previous poster |
| Breakfast | merchant | Hearth Platter | 1 sp | Previous poster |
| Lunch | commoner | Wagoner's Meat Pie | 8 cp | Previous poster |
| Lunch | commoner | Split Oak Stew Bowl | 1 sp | Previous poster |
| Lunch | commoner | Pickled Onion & Cheese Board | 7 cp | Previous poster |
| Dinner | merchant | Hunter's Roast Plate | 2 sp | Previous poster |
| Dinner | merchant | Dravha's Hearth Stew | 15 cp | Previous poster |
| Dinner | merchant | River Trout Supper | 25 cp | Previous poster |
| Wines & Mead | — | Moonberry Red | 1 sp | Previous poster |
| Liquors | — | Dragonfire Whiskey | 2 sp | Previous poster |

## Artwork

Individual original SVG woodcut-style advertisements are shipped with each catalog entry. They are intentionally text-and-illustration designs with no monetary amounts, independently reusable across merchants. Goblin Piss Ale is represented by a new illustrated advertisement inspired by the supplied poster; the original raster poster can replace its art without changing the item identity. The existing 23 other fare items keep their prior artwork.

## Local review

Run npm run validate and npm run build -- --version=0.1.10. In Foundry V14, check the nested Innkeeper Fare folders, image rendering, merchant price modifiers, and service checkout (including no inventory transfer and accurate coin deductions) in the installed Item Piles version. Imported old merchant stock must be refreshed manually. No module dependency or world migration is introduced.

## Merchant display naming (v0.1.11)

Item Piles sorts by item name. Compendium documents therefore use `Food, Breakfast, <name>`, `Food, Lunch, <name>`, `Food, Dinner, <name>`, `Food, Snack, <name>`, `Food, Dessert, <name>`, `Ale, <name>`, `Cider, <name>`, `Wine, <name>`, `Liquor, <name>`, `Drink, <name>` or `Room, <type>`. Repeated trailing category words (Ale, Cider, Wine, Room) are omitted where appropriate. The menu tables and poster artwork retain the original product titles; base prices and all other item data are unchanged. Stockpot Stew/Soup is listed under Lunch, but remains suitable for dinner. Already imported merchant copies must be renamed or refreshed manually; no world migration is performed.
