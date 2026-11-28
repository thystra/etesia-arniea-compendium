# Innkeeper Fare

<!-- docs/items/innkeeper-fare.md -->

Module version: **0.1.10**

See [Expanded tavern catalog](expanded-tavern-catalog.md) for the current screenshot-based additions, lodging and merchant service defaults. This page retains the original inn-grade stocking guidance.

## Campaign convention

Etesian inns and taverns commonly fall into four broad quality grades:

- **Wooden:** the sketchiest dives, flop-houses, dock bars, rough frontier taverns, and places where cleanliness is aspirational.
- **Bronze:** basic but serviceable inns. Common fare for travelers, laborers, soldiers, and locals.
- **Silver:** comfortable establishments with fresh ingredients, dependable drink, and competent staff.
- **Gold:** premium establishments with trained cooks, better cellars, imported ingredients, and higher expectations.

The tier is a stocking guideline, not a prohibition. Higher-tier inns often carry popular lower-tier products. **Goblin Piss Ale** is the obvious example: although priced and classified as a Bronze ale, it is popular enough that Silver and Gold houses may keep a keg for regulars, adventurers, or orcish guests.

## Foundry implementation

All fare entries are:

- Item type: **Consumable**
- Consumable type: **Food**
- Weight: **0 lb**
- Quantity: **1**
- Mundane and identified
- Priced per serving
- Tagged with `innkeeperFare`, `innTier`, and `fareCategory` module flags
- Configured with consumable `autoDestroy` enabled, but no automatic buff/debuff activity

The zero-weight rule is intentional. These entries exist primarily so players can purchase food and drink from merchant/innkeeper sheets without creating inventory-encumbrance bookkeeping for a meal or mug.

## Suggested prices

| Tier | Category | Item | Suggested price |
|---|---|---|---:|
| Wooden | Ale | Rotgut Ale | 1 cp |
| Wooden | Food | Gruel | 2 cp |
| Wooden | Food | Pickled Offal | 1 cp |
| Wooden | Food | Stale Bread | 1 cp |
| Wooden | Liquor | Harsh Spirits | 2 cp |
| Wooden | Wine | Sour Red | 2 cp |
| Bronze | Ale | Goblin Piss Ale | 1 cp |
| Bronze | Food | Cheese & Nuts | 3 cp |
| Bronze | Food | Spiced Sausage | 3 cp |
| Bronze | Food | Stew & Bread | 5 cp |
| Bronze | Liquor | Dwarven Firewhiskey | 5 cp |
| Bronze | Wine | House Red | 5 cp |
| Silver | Ale | Northwatch Pale Ale | 1 sp |
| Silver | Food | Honey Cake | 5 cp |
| Silver | Food | Roast Chicken | 1 sp |
| Silver | Food | Roasted Vegetables | 5 cp |
| Silver | Liquor | Clearleaf Brandy | 2 sp |
| Silver | Wine | Etesian Hill Wine | 2 sp |
| Gold | Ale | Ironfang Strong Ale | 5 sp |
| Gold | Food | Fine Chocolate Truffle | 2 sp |
| Gold | Food | Herb-Roasted Venison | 5 sp |
| Gold | Food | Smoked Salmon | 2 sp |
| Gold | Liquor | Dragon's Breath Brandy | 1 gp |
| Gold | Wine | Stonevale Reserve | 1 gp |

Prices are campaign-facing defaults, not universal fixed law. Remote supply problems, festivals, sieges, monopoly taverns, or wealthy city districts can move prices by 25-100 percent. The listed wine and liquor prices are per glass or measure, not per bottle.

## Stocking guidance

### Wooden
Stock Wooden fare, plus Goblin Piss Ale when the tavern can get it. Food is cheap, filling, preserved, overcooked, or all four.

### Bronze
Stock Bronze fare plus most Wooden items. A Bronze inn is the default roadside or neighborhood establishment.

### Silver
Stock Silver and Bronze fare, with selected Wooden specialties. Goblin Piss Ale remains common because people actually like it.

### Gold
Stock Gold and Silver fare. Bronze products may appear as familiar favorites, staff drinks, regional specialties, or deliberate rustic offerings. Truly Wooden fare appears only as a joke, emergency ration, or very specific local tradition.

## Intoxication

These items do not impose automatic intoxication mechanics. Alcohol remains a roleplaying consumable unless the GM chooses to call for Constitution saves or apply a separate intoxication system.



## Merchant display naming (v0.1.11)

Item Piles sorts by item name. Compendium documents therefore use `Food, Breakfast, <name>`, `Food, Lunch, <name>`, `Food, Dinner, <name>`, `Food, Snack, <name>`, `Food, Dessert, <name>`, `Ale, <name>`, `Cider, <name>`, `Wine, <name>`, `Liquor, <name>`, `Drink, <name>` or `Room, <type>`. Repeated trailing category words (Ale, Cider, Wine, Room) are omitted where appropriate. The menu tables and poster artwork retain the original product titles; base prices and all other item data are unchanged. Stockpot Stew/Soup is listed under Lunch, but remains suitable for dinner. Already imported merchant copies must be renamed or refreshed manually; no world migration is performed.

<!-- EOF: docs/items/innkeeper-fare.md -->
