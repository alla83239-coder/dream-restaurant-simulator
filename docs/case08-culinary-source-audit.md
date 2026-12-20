# Case 08 — Culinary source and equipment audit

**Audit date:** 2026-12-20  
**Scope:** connected local source library `C:\Users\User\Desktop\Для GOLDEN\Culinary Essentials`; Case 08 Michelin Celebration & Franchise.  
**Status:** source titles and selected recipe cards inspected; equipment-card visual identification and full recipe-to-simulator validation remain open.

## 1. Verified source spine

| Source | Verified content | Case 08 use |
|---|---|---|
| Module 4, Career Spotlight — Banquets and Catering, pp. 368–369 | Client brief, creative menu/decor/setup, food and beverage sales forecasting/budgeting, interdepartmental coordination, banquet roles; practice for a 100-guest wedding and three-course menu | Event brief, client requirements, role allocation, menu and event proposal |
| Module 4, Unit 4.4.2 — Menu Planning and Design, pp. 313–316 | Variety, balance, visual appeal, placement, serving size, proportion, nutrition, flexibility, food-allergy information and truthful menu descriptions | Menu design and guest-facing menu validation |
| Module 4, Unit 4.5 — Standardized Recipe Basics | Standardized recipe as the production control; recipe data must be checked against the source before encoding | Recipe/yield/portion and production specifications |
| Culinary Catering Activities, Catering Project 2 — Sit-Down Banquet | Banquet for 150; theme and guest brief; menu with portion sizes; room arrangement; equipment/rental cost list; catering contract; work schedule; project portfolio and performance evaluation | The closest direct project model for the Michelin gala |
| EXCELLENT! Module 5 — Menus | Menu planning, menu formats, banquet/tasting menu context, menu descriptions, dietary requirements and comparative language | Case 08 Language Lab |
| EXCELLENT! Module 7 — Service | Guest welcome, table service, beverage service and complaint responses | VIP/press guest journey and live service |

The Case 08 Language Lab contains original applied tasks based on these source topics. It does not reproduce coursebook test items or claim that authored scenario passages are verbatim source material.

## 2. Selected recipe-card candidates — inspected individually

The recipe-card PDF is 152 pages and its contents list includes 150 cards. The following candidates were inspected by card text; they are source candidates, not yet approved menu items.

| Recipe card | Source yield / portion | Production and equipment implications | Audit note |
|---|---|---|---|
| #67 Baked Salmon with Mustard-Dill Crust | 10 servings; 6 oz | Oven, mixing bowl, baking pan, portioning; bake and verify internal temperature as specified on source card | Contains salmon and eggs; allergen communication required. Scaling from 10 covers must be calculated and independently checked. |
| #93 Fresh Vegetable Cannelloni | 50 servings; 6 oz | Sauté pan, oven, hotel pan, pasta sheets; multi-component mise en place and batch assembly | Contains yogurt, buttermilk and Parmesan. The card's stated holding note is not a substitute for checking current local food-safety requirements. |
| #68 Broiled Catfish | 50 servings; 5 oz | Broiler, sheet/pan setup, portioned fish, probe thermometer | Card explicitly says not to prepare in advance because the fish will dry out; this has implications for the gala production schedule and pass timing. |
| #91 Baked Macaroni with Mornay Sauce | 50 servings; 4 oz | Pasta boiling, sauce preparation, hotel pans, oven, hot holding | Dairy-based sauce; source card specifies heating to 165°F/74°C for 15 seconds and holding at 135°F/57°C or above. Recheck against current jurisdictional requirements before operational use. |
| #150 Chocolate Mousse | 1 lb 8 oz yield; 3 oz serving | Whipping equipment, double boiler, bowls, piping bags, refrigerated storage | Contains heavy cream, egg yolks and egg whites. Source method heats yolks but does not state a cook step for egg whites; do not adopt as a production-safe recipe without current food-safety review and an approved egg-white control. |

**Important source-data anomaly:** Recipe Card #69 (Roasted Tuna with Garden Vegetables) contains an apparent temperature conversion inconsistency in its HACCP line (OCR/source text shows 145°F paired with 163°C). Do not import this line into runtime or use it as an operational threshold without checking the page image and a current authoritative food code. This is a source-verification flag, not a value to silently correct.

## 3. Equipment-card audit — not yet cleared

`Culinary_Equipment_Cards.pdf` contains 51 pages, but the extracted text is image-dominant and exposes letter labels (A, B, C…) rather than reliable equipment names. Therefore:
- Do not infer the equipment identities from OCR.
- The PDF pages need visual inspection and a manually verified card-number → equipment-name index.
- Until that index exists, equipment matching is **Pending visual verification**.
- The gala simulator may refer to generic operational stations (oven, sauté station, broiler, refrigeration, probe thermometer, hotel pans) only as project-authored planning requirements; do not claim those exact assets are identified by a numbered Equipment Card.

## 4. Recipe and equipment audit requirements before runtime recipe integration

For every gala recipe candidate, record:
1. exact recipe-card number and page;
2. source yield and serving size;
3. scaled quantity calculation and rounding rule;
4. ingredients and allergens;
5. equipment and capacity constraints;
6. mise en place and production sequence;
7. cook/hold/cool instructions from the card;
8. sensory and plating criteria;
9. waste, cost and procurement impact;
10. any source discrepancy or jurisdiction-specific safety review.

The simulator must not hard-code recipe yields, cooking temperatures, holding limits, equipment capacities or allergen guarantees from unverified OCR. Recipe scaling must be calculated from the source yield and checked; the operational safety layer must use current applicable standards rather than historic textbook values alone.

## 5. Current implementation boundary

The first Case 08 interactive workflow and its Language Lab have been added on the isolated branch `fix/eight-case-michelin-integration`. Its current production stage is a planning/checkpoint workflow; it is **not yet** a full recipe-driven kitchen simulation. The next implementation pass must connect selected, approved recipe data to real kitchen tickets, station assignment, prep progress, pass checks and the event report. The existing Final Safety Audit in `case08-project.js` remains a separate learning project and must be preserved.

## 6. Next audit actions

- Visually identify all 51 Equipment Card pages and create a verified equipment index.
- Inspect the complete recipe cards proposed for the gala, including source page images where OCR is ambiguous.
- Cross-check `Culinary_Math_Skills.pdf` and the recipe cards for the scaling methods used by the simulator.
- Review the Business Plan Project Template and the Unit 4.5 materials for the franchise business-plan and standardized-recipe evidence.
- Validate all safety thresholds against current local requirements before using them as runtime acceptance criteria.
