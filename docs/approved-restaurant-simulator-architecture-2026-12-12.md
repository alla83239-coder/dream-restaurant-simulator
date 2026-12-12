# Approved Restaurant Simulator Architecture — Red-Team Baseline
**Decision baseline:** 2026-12-12  
**Status:** Architecture supplied by project owner; use as the controlling target for the next reconciliation and implementation pass.

## 1. Product definition

Golden Service Quest is a full Restaurant Management Simulator integrated with professional culinary learning and professional English. It is not a textbook with game inserts and is not the separate safety-only v6 mission reader.

One restaurant develops through seven connected cases. The restaurant's operational state persists across cases. Actions in one workstation must update the shared data used by other workstations.

## 2. Learning sequence

The three learning components form one connected route:

1. **Culinary Essentials** — professional knowledge, theory, procedures, technology, equipment, food safety, recipes and foodservice economics.
2. **EXCELLENT!** — professional English practice using verified source-aligned reading, listening, vocabulary, grammar, speaking and writing materials.
3. **Restaurant Simulator** — practical application through professional decisions, operational workspaces, interactive production and service workflows, documents and incident response.

The sequence is Culinary Essentials → EXCELLENT! → practical simulator. Story scenes connect the components but do not replace the source learning.

## 3. Seven-case campaign — controlling case order

| Case | Name | Main outcome |
|---|---|---|
| 1 | Restaurant Concept | Establish the concept, market position and business direction. |
| 2 | Restaurant Design | Design the restaurant and kitchen, choose equipment and validate safe operational flows. |
| 3 | Menu and Product Development | Build the menu, standardized recipes, product specifications and initial cost model. |
| 4 | Purchasing and Inventory | Source products, compare suppliers, order, receive, inspect, store and rotate stock. |
| 5 | Kitchen Production I | Organize mise en place and core production methods and product groups. |
| 6 | Kitchen Production II | Work with major product groups, baking, pastry and dessert production. |
| 7 | Restaurant Opening and Management | Recruit and coordinate the team, launch the restaurant and operate a complete service. |

Do not silently substitute the older route currently found in simulator/js/case-routing.js or simulator/v6/app.js. Existing code and content must be mapped to this route before migration. Preserve useful existing mechanics and source content; do not delete or rewrite the old application as a shortcut.

## 4. Restaurant desktop — required workspaces

The primary interface is the manager's restaurant computer, not a conventional game menu. The approved desktop application catalog is:

1. Dashboard — restaurant status, revenue, rating and occupancy.
2. Kitchen — order board and kitchen coordination.
3. Dining Room — guests, reservations, tables and service.
4. Bar — beverage orders, recipes, preparation and issue.
5. Inventory — stock, stock levels and inventory control.
6. Purchasing — suppliers, purchase orders and delivery documents.
7. Staff — roles, team, shifts and workload.
8. Finance — revenue, expenses, food cost and profit.
9. Marketing — concept, promotion and competitors.
10. Guest Feedback — reviews, complaints and recovery.
11. Reports — operational and management reports.
12. Training — source learning materials and Language Lab.

Applications must share the same restaurant data. For example, an order accepted in Dining Room must appear on the relevant Kitchen or Bar board; production and service status changes must propagate back to the order and guest record. Do not render an application as a decorative or inert button.

The desktop can introduce functionality progressively through the campaign, but the approved catalog and its role in the overall system must remain coherent. Hiding a not-yet-available function must not be confused with omitting it from the architecture.

## 5. Permanent team — six professional roles

Keep the approved six-role team:

- Restaurant Manager — overall management, finance, staffing, crisis decisions and coordination.
- Head Chef — kitchen, technology, food quality and allocation of kitchen work.
- Sous Chef — mise en place, ingredient preparation and production-stage control.
- Restaurant Supervisor — dining room, reservations, seating, waitstaff and service quality.
- Bar Manager — beverage menu, bar orders, recipes, stock and issue.
- Purchasing & Inventory Manager — suppliers, purchasing, receiving, storage, inventory and FIFO.

Each role has its own professional workspace and responsibilities. The manager sees the overall operation but does not replace every specialist. During incidents, the team works through a shared incident center.

## 6. Shared restaurant state and end-to-end workflows

The simulator must maintain one coherent state for, at minimum:

- restaurant concept, premises, floor plan, zones and equipment;
- menu, standardized recipes, ingredients, yields, portions, allergens and prices;
- suppliers, specifications, quotes, purchase orders, invoices and delivery notes;
- stock lots, quantities, status, storage location, dates, temperature records and FIFO position;
- staff, roles, skills, shifts, station assignments and workload;
- reservations, tables, guests, orders, tickets, dishes, drinks, payments and service status;
- guest feedback, complaints, recovery actions and reputation;
- incidents, decisions, consequences and corrective actions;
- revenue, purchasing cost, food cost, waste, expenses and profit;
- learning evidence, case completion and assessment outcomes.

A rejected or quarantined lot must never be available for production or service. Replacements, stock issues, waste and adjustments must be traceable. Shared data must not be duplicated in separate app-specific stores.

## 7. Kitchen production cycle

The order workflow must support the complete cycle:

1. Receive an order from Dining Room or Bar.
2. Show table, guest, server, timing, dish/drink details, preferences, allergens and priority.
3. Assign tasks and stations according to staff skills and workload.
4. Check stock and select ingredients.
5. Prepare ingredients and mise en place.
6. Execute the relevant preparation and cooking process with equipment, time and temperature controls.
7. Check quality, doneness, portion, presentation and order requirements.
8. Coordinate completion at the pass.
9. Notify the waiter and update the order to Served after delivery.
10. Collect guest feedback and update service/reporting data.

Use task-appropriate interactions: drag-and-drop, sequencing, equipment selection, ingredient handling, temperature/time controls, process simulators, pass assembly and visual quality checks. A text question or a single Done button is not a substitute for a practical simulation where hands-on work is required.

## 8. Dynamic incident system

Incidents can be scheduled, triggered by decisions or emerge as consequences. They must have cross-workspace effects and a response chain, not a single Resolve button.

Categories include competitors, kitchen, equipment, supply, dining room, bar, personnel, finance and reputation. Positive opportunities may also occur. Each incident records facts, responsible roles, actions, consequences and follow-up. Responses must be evidence-based, ethical and lawful.

Core restaurant indicators include Guest Satisfaction, Food Quality, Food Safety, Service Speed, Team Performance, Inventory Control, Financial Health and Restaurant Reputation. Speed or financial gains must not reward unsafe food handling or quality failures.

## 9. Curriculum mapping from the approved source plan

The supplied curriculum map places source topics as follows:

- **Case 1:** Culinary Essentials Module 2 and Module 3; selected EXCELLENT! D3W1, D3W2 and supplementary M1 units.
- **Case 2:** Culinary Essentials Module 1 and relevant Module 4 equipment/facilities topics; EXCELLENT! M2W2, M2W3, M6W1 and supplementary M7W1.
- **Case 3:** Culinary Essentials Module 4 menu, nutrition, standardized recipes, measurement and food cost; relevant EXCELLENT! pastry, fats, potato, sushi, menu and nutrition activities.
- **Case 4:** Culinary Essentials Module 1 food safety/flow, Module 4 purchasing, equipment, cost factors and recipes; relevant EXCELLENT! supplier, regional-product, fermentation and market-price materials.
- **Case 5:** Culinary Essentials Module 5 cooking methods, seasonings, breakfast, garde manger, salads, sandwiches, appetizers, stocks, sauces and soups; relevant EXCELLENT! heat transfer, vacuum cooking and related food tasks.
- **Case 6:** Culinary Essentials Module 5 fish, shellfish, poultry, meat, pasta, grains, fruit, vegetables and legumes; Module 6 baking, pastry, breads and desserts; relevant EXCELLENT! pastry, utensils, sushi, yoghurt and healthy recipes.
- **Case 7:** Culinary Essentials Modules 2 and 3 service, employability, management, standards and employment; Module 4 menu pricing and food cost; Module 1 safety/HACCP as final operational checks; relevant EXCELLENT! service, staff, table-setting and guest-experience activities.

This mapping is the curriculum target supplied by the project owner. The complete file-by-file inventory, exact exercise/page mapping and media matching remain separate verification artefacts. Do not claim every EXCELLENT! source item or audio mapping is verified solely because it appears in this high-level map.

## 10. Repository reconciliation findings — 2026-12-12

The current default branch contains three distinct baselines:

1. **simulator/** — legacy Golden Service Quest 5.x. Its current route assigns Case 02 to supply chain, Case 03 to menu, Case 04 to restaurant opening, Case 05 to emergencies, Case 06 to catering and Case 07 to the restaurant critic. This conflicts with the controlling case order above.
2. **simulator/v6/** — a separate eight-mission safety-focused reader (Welcome, Safety Inspection, Sanitation, Safe Foodhandler, HACCP, Follow the Food, Emergency Response, Final Safety Audit). It is not the seven-case Restaurant Management Simulator.
3. **docs/ and missions/** — previous archive/source audits and mission design records. The 2026-12-01 archive audit identifies the 8 November integrated archive as the functional reference baseline and records 343 files, including 122 Culinary Essentials PDFs, 159 JPGs, 2 PNGs and 19 MP3s. It also warns that the archive's EXCELLENT! corpus was incomplete. These historical inventory findings must be retained and reconciled with any later source packages; do not overwrite or assume they cover new materials.

The latest inspected runtime metadata also remains inconsistent: simulator/index.html labels itself 5.2.0 while simulator/README.txt labels itself 5.3.0. This is a release/version-control issue to resolve during build planning.

The Case 02 procurement fixes made against the legacy route remain local functional improvements to the receiving workflow. They do not prove that the new Case 02 (Restaurant Design) is implemented. Procurement functionality belongs under the new Case 04 and should be reused only after a data-flow and route migration plan is approved.

## 11. Red-team acceptance gates

Before calling the new architecture implemented, verify:

- one authoritative seven-case route and no conflicting legacy case numbering in learner navigation;
- all 12 desktop apps are accounted for, with no dead or decorative controls;
- six role workspaces and permissions/responsibilities are coherent;
- a single shared restaurant state drives all apps;
- Dining Room orders propagate to Kitchen/Bar and return through service/feedback;
- stock is calculated from recipes, demand and inventory; rejected/quarantined lots cannot be issued;
- accepted, rejected, missing, replaced, wasted and adjusted quantities reconcile;
- floor plan, equipment and workflow choices constrain later production;
- case-to-case data persists without duplication or reset;
- incident chains create cross-functional consequences and require documented responses;
- Culinary Essentials, EXCELLENT!, media and simulator actions are mapped to exact source items;
- all long source text is retained in sequential screens and all media is verified against the correct activity;
- SCORM 1.2 persistence, resume, completion and score reporting are tested in the target LMS;
- browser, touch, keyboard, desktop and responsive behavior are tested end to end.

## 12. Safe next implementation sequence

1. Freeze destructive changes to the legacy and v6 applications.
2. Reconcile the existing archive inventory and source indexes with the newly supplied materials.
3. Produce the definitive Source Inventory, Curriculum Matrix, seven Case Design Cards and Media Map; preserve source IDs, filenames and page/track references.
4. Map every existing feature and asset to the new seven-case route and 12-app desktop. Mark each item keep, adapt, relocate, rebuild or retire; do not discard it silently.
5. Define the shared data model and migration path from the archive state before implementing new workspaces.
6. Implement and test the desktop shell and cross-app state, then complete each case in the approved order.
7. Run functional, source-integrity, accessibility, responsive and SCORM 1.2 end-to-end tests.

**Do not continue treating the legacy Case 02 procurement screen as the current Case 02. Do not replace the integrated archive with the safety-only v6 reader. Preserve existing work and migrate its useful functionality into the approved architecture.**
