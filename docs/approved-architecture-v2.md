# Golden Service Quest — approved architecture v2
**Status:** Approved design baseline; implementation not yet migrated  
**Date:** 2026-12-12  
**Branch:** architecture-v2-red-team

## 1. Decision and scope

This document records the approved direction for the next production iteration. It supersedes conflicting interface and role assumptions in earlier design drafts, but it does not delete or silently rewrite existing missions, source maps, or working simulator code. Existing functionality is retained until each replacement has passed content, regression, browser and SCORM checks.

Golden Service Quest is one continuous restaurant-management simulation presented as a realistic desktop computer used by the restaurant team. The learner opens work applications on that desktop and performs operational work. It is not a conventional game hub with unrelated mini-games. All applications read and update one shared restaurant state.

The same restaurant, six recurring characters, premises, menu, equipment, staff, suppliers, stock, guest history, finances and reputation persist through all seven cases. The restaurant evolves from an idea and business plan to a fully operating establishment.

## 2. Learning architecture

The learning sequence in each case is:

1. **Culinary Essentials (CE):** the primary professional knowledge spine. Preserve the actual source terminology, chapter structure, explanations, procedures, diagrams, tables, recipes, examples, calculations and Review & Applications tasks. Use all relevant supplied resources, not only the six module PDFs: study guides, worksheets, review activities, glossary, math skills, equipment cards, recipe cards, catering activities and the business-plan template.
2. **EXCELLENT! (Catering and Cooking):** the language curriculum aligned to the same professional topic. Use verified reading, vocabulary, grammar, listening, speaking, writing, workbook, Dossier and audio/video sources where relevant. It is not an isolated parallel course.
3. **Language Lab:** the integrated practice environment. Each activity has a professional purpose and an explicit source record. The six strands (Reading, Listening, Vocabulary, Grammar, Writing, Speaking) are used where the actual source supports them; do not manufacture six activities just to fill a pattern.
4. **Restaurant desktop simulation:** the learner applies professional knowledge and English in realistic work. The simulation is the main applied layer, not a quiz bank.

If CE and EXCELLENT! have no directly corresponding item, create an original task only when needed for a clear learning outcome and label it **Project-authored task**. Never attribute authored content to either textbook. No source mapping is verified solely because a filename or topic sounds relevant.

### Source provenance states

Every learning item must carry: source family, exact title, module/unit/chapter, page or task, media filename/track where relevant, source-inspection status, implementation location and QA status. Use these states:

- **Verified:** exact source inspected and content/media matched.
- **Partially verified:** some pages/tasks inspected; missing parts listed.
- **Pending inspection:** source exists but has not been inspected.
- **Project-authored:** original scenario or exercise, clearly not a textbook extract.
- **Not available:** expected source could not be located; do not fabricate a replacement.

The previous mapping that referenced EXCELLENT! M8W3, M8W4 or D5W3 is not accepted as verified. Keep those items out of learner-facing source attribution until the exact files and content are confirmed. The same rule applies to unconfirmed worksheet filenames and audio track mappings.

## 3. Desktop operating environment

The opening screen is the restaurant computer desktop: a persistent, professional operating system shell with taskbar, clock/shift indicator, user/role identity, notification centre, incident alerts and application shortcuts. The desktop is the navigation system; avoid duplicating a second game menu inside every application.

### Core applications

- **Management Dashboard:** whole-restaurant status, shift pulse, active incidents, staffing, urgent tasks and eight shared KPIs.
- **Kitchen:** order ticket board, prep lists, station allocation, production workflow, quality checks and pass.
- **Dining Room:** interactive floor plan, table states, reservations, guest seating, waiter sections, order taking, guest communication, billing and feedback.
- **Bar:** beverage tickets, stock, recipes, equipment, preparation, service handoff and feedback.
- **Purchasing:** demand, supplier catalogue, quotes, purchase orders, supplier communication and delivery tracking.
- **Inventory:** receiving, inspection, lot records, storage locations, FIFO, stock counts, waste and replenishment.
- **Menu & Recipes:** menu items, standardized recipes, yields, portions, allergens, methods, equipment, plating standards, costs and availability.
- **People & Training:** roles, skills, job descriptions, shift roster, station assignment, briefing, training and performance.
- **Finance:** start-up budget, operating costs, revenue, cash flow, purchasing commitments, recipe/portion costing and event margins.
- **Guest Relations:** profiles, preferences, dietary needs, complaints, recovery, ratings, comments and loyalty.
- **Marketing & Reputation:** concept, target market, campaigns, competitor monitoring, reviews and reputation actions.
- **Reports & Business Plan:** persistent business plan, operating reports, audit evidence and case closeout.

Applications may be locked until their case or role permissions allow access. Do not display unrelated future-case stages as active navigation. Show a locked app only when the story deliberately explains why it is unavailable; otherwise hide it.

## 4. Roles and character ownership

The six recurring characters and their exact roles are inherited from the approved Master Production Plan (2026-11-29). Do not rename them, swap responsibilities or introduce substitute core heroes. Each owns their professional domain and task queue. Mara coordinates the founding team in Case 1 and leads the final critic assessment in Case 7; the other five contribute their expertise in Case 1 and take primary ownership in their designated case. During incidents they coordinate across departments. The learner performs the decision-making role within the current case, with the responsible character providing role-specific context and dialogue.

| Character | Role | Responsibilities | Main cases |
|---|---|---|---|
| Mara Kovač | Restaurant Manager | Front of house, guests, reputation, critic | 1, 7 |
| Luca Ferraro | Head of Procurement | Suppliers, purchasing, receiving, storage | 2 |
| Elena Novak | Head Chef | Menu, recipes, food cost, kitchen | 3 |
| Theo Banks | Operations Manager | Shifts, stations, service, complaints | 4 |
| Sara Haddad | Safety & Compliance | HACCP, fire, allergens, inspections | 5 |
| Noah Reid | Events & Delivery | Events, logistics, packaging, delivery | 6 |

Role-specific screens must show role-relevant tasks, authority and data. A role must not be a decorative avatar: assigning a task changes its owner/status, and the role's completion updates shared state. The manager dashboard can see all departments but must not replace the specialist workflow.

## 5. End-to-end order lifecycle

### Kitchen ticket (sticker-style order card)

Each order ticket contains:
- guest avatar and guest name (or reservation/group label);
- unique order/ticket number and table/event reference;
- received time, elapsed time, due/priority status;
- dishes, quantities, modifiers and cooking preferences;
- allergies and dietary requirements, visually prominent and never hidden in generic notes;
- guest notes and service context;
- assigned staff member and kitchen station;
- status, timestamps and any delay/incident flag.

Ticket statuses are explicit and auditable: **Received → Acknowledged → Assigned → Mise en place → In preparation → Quality check → At pass → Collected by waiter → Served → Guest feedback**. Cancellation, remake, hold and blocked states are separate outcomes with reasons; do not force them into the normal sequence.

### Kitchen workflow

1. Receive ticket automatically from Dining Room or the appropriate event workflow.
2. Confirm ticket details and safety-critical modifiers.
3. Assign responsible staff and station.
4. Prepare ingredients and mise en place using recipe-linked quantities and stock.
5. Perform the actual cooking/preparation interaction appropriate to the dish.
6. Run quality check against recipe, appearance, doneness/temperature only where source-backed criteria are available, portion and allergen controls.
7. Assemble/plate at the pass.
8. Notify the assigned waiter for collection.
9. Record delivery and guest feedback.

A quality or safety failure cannot be bypassed by selecting a faster option. A remake consumes time and stock and may affect guest satisfaction, but it is preferable to serving an unsafe or unacceptable dish.

### Dining Room workflow

1. Manage reservation and guest arrival.
2. Select an available table on the interactive floor plan and seat the party.
3. Confirm guest count, preferences and dietary/allergen information.
4. Take order and clarify modifiers.
5. Route food tickets to Kitchen and beverage tickets to Bar; both queues receive the correct order lines and table reference.
6. Track preparation and coordinate pacing.
7. Deliver items and record service status.
8. Present bill, record payment and close the table.
9. Capture rating, comment and recovery request where relevant.

### Bar workflow

1. Receive beverage ticket from Dining Room.
2. Check stock and availability.
3. Select the correct recipe, glassware and equipment.
4. Prepare the drink through a suitable interactive process.
5. Check presentation and ticket modifiers.
6. Hand off to waiter or serve according to the scenario.
7. Record completion and guest feedback.

### Required shared-state behaviour

A ticket is created once and referenced by all relevant applications. Dining Room must not create a disconnected kitchen copy. Changes to a modifier, cancellation or hold must propagate to the receiving station. A dish cannot be marked served before it has passed the pass/collection sequence. Feedback attaches to the same ticket/table/guest record. The dashboard aggregates live status rather than maintaining a second manually edited copy.

## 6. Shared restaurant state and performance

The canonical state includes business identity and plan; premises and floor plan; furniture and equipment; people, roles and skills; suppliers and contracts; stock lots and costs; menu and recipes; reservations, tables and tickets; production and service; incidents and corrective actions; guest feedback; events and delivery; finance; marketing and reputation; learner evidence and progression.

Eight distinct KPIs are required:

1. Guest Satisfaction
2. Food Quality
3. Food Safety
4. Service Speed
5. Team Performance
6. Inventory Control
7. Financial Health
8. Restaurant Reputation

Do not collapse these into one generic score. Show current value, trend, evidence and the operational causes behind changes. KPI weights and thresholds must be explicit simulation rules, not presented as real-world industry standards unless a source supports them.

Speed must not compensate for food-safety failures. Safety is a hard constraint: unsafe food cannot be served for points, revenue or time bonuses. Food quality also has a minimum acceptable threshold. Financial choices must expose trade-offs rather than reward cutting essential controls.

## 7. Dynamic incidents and narrative engine

Every case contains planned unexpected events and may include controlled variation. An incident is not a one-click pop-up. It has a trigger, evidence, affected systems, responsible roles, response options, consequences, recovery and a persistent record.

Incident families:
- competitor interference or unethical market behaviour;
- kitchen production incident;
- equipment failure;
- supplier/receiving/stock disruption;
- dining-room or guest incident;
- bar incident;
- staffing and team conflict;
- finance/cash-flow pressure;
- reputation/review crisis;
- positive opportunity (large booking, strong review, collaboration, festival invitation or special event).

Competitor storylines must be resolved through lawful, ethical and evidence-based actions. Do not reward retaliation, fabricated reviews, defamation or tampering.

Incidents can propagate across systems. Example: refrigerator failure affects Inventory temperature/lot status, Kitchen availability and production plan, Dining Room wait times, Guest Relations, Finance and Reputation. The learner must coordinate roles, protect guests and record the corrective action. A successful response may reduce damage but should not erase the event history.

## 8. Seven-case campaign and case blueprints

The seven cases are sequential phases in the same restaurant's development. The proposed case order is retained from the current source map; operational ownership and desktop integration are added here. Exact source page/task mapping remains subject to source verification.

| Case | Phase and professional focus | Primary owner | Main desktop work | Campaign output |
|---|---|---|---|---|
| 1 | Restaurant Idea & Business Plan | Restaurant Manager | Dashboard, Market/Marketing, Premises/Design, Finance, Business Plan, People | Concept, target market, USP, premises brief, floor-plan baseline, start-up budget, business plan |
| 2 | Purchasing & Supply Chain | Purchasing & Inventory Manager | Purchasing, Inventory, Finance, Supplier Communication | Approved suppliers, purchase orders, receiving evidence, stock lots and FIFO |
| 3 | Menu & Recipe Development | Head Chef | Menu & Recipes, Kitchen, Inventory, Finance | Menu, standardized recipes, yields, portions, allergens, food costs and prep standards |
| 4 | Restaurant Opening & First Service | Restaurant Supervisor | People & Training, Dining Room, Kitchen, Bar, Guest Relations | Staff/shift readiness, reservations, routed tickets, completed service, bills and feedback |
| 5 | Safety, Quality & Emergency Response | Safety lead (shared authority; manager accountable) | Incident Centre, Inventory, Kitchen, People & Training, Reports | Hazard controls, incident records, corrective actions, verification and restart decisions |
| 6 | Catering, Events & Delivery | Events lead assigned from the team; manager accountable | Guest Relations, Menu, Kitchen, Bar, Inventory, Finance, Delivery/Reports | Client brief, scaled production plan, event execution, logistics and margin |
| 7 | Full Restaurant Operation & Critical Review | Restaurant Manager | All applications | Integrated service, critic/guest review, KPI analysis, final business plan and improvement plan |

### Case 1 — Restaurant Idea & Business Plan
**Purpose:** establish the restaurant as a viable business and the shared world in which later cases will operate.  
**Learning focus:** foodservice industry and career/business opportunities; trends and customer profiles; entrepreneurship; concept, mission/vision, USP, market and competitor analysis; premises and operational assumptions; start-up budget, finance and risk.  
**Core interactions:** compare business formats; analyse target guests and competitors; select concept with evidence; map premises and zones; allocate initial funds; construct the business plan progressively using the CE Business Plan Project Template.  
**Unexpected event:** a competitor announces a similar concept or a landlord changes a key lease condition. Learner investigates evidence, revises the value proposition or premises/financial assumptions and documents the decision.  
**Carry forward:** company identity, concept, target market, USP, business model, location criteria, initial layout, equipment needs, team responsibilities, budget, risk register and business-plan sections.  
**Boundary:** no live purchasing, stock receiving, recruitment execution or restaurant service. Those belong to later cases.

### Case 2 — Purchasing & Supply Chain
**Purpose:** turn menu/recipe demand and the approved operating plan into reliable, safe stock.  
**Learning focus:** purchasing specifications, supplier evaluation, ordering, receiving, inspection, documentation, storage, FIFO, stock control and food flow.  
**Core interactions:** calculate demand from the approved planning list; compare supplier offers; negotiate/approve; issue purchase orders; reconcile delivery documents; inspect items; accept/reject with reasons; assign storage; record stock and rotation.  
**Unexpected event:** shortage, damaged packaging, late vehicle, incorrect product/specification or unsafe delivery condition. Learner documents discrepancy and arranges a compliant alternative/top-up.  
**Carry forward:** supplier performance, purchase commitments, inventory lots, cost, receiving evidence, stock availability and risk history.  
**Boundary:** do not create or alter the approved menu/recipe set here; Case 3 owns menu and recipe development. Case 2 may use a controlled provisional demand list only if clearly labelled.

### Case 3 — Menu & Recipe Development
**Purpose:** create the menu and production standards the restaurant can actually execute.  
**Learning focus:** nutrition and meal planning; menu planning/design/pricing; standardized recipes; measurement and conversion; food costing; ingredient groups, culinary methods, baking/pastry as appropriate.  
**Core interactions:** build menu categories; choose dishes consistent with concept and resources; create recipe cards; scale yield/portions; calculate ingredient and portion costs; identify allergens/dietary attributes; perform practical prep/cooking/plating stations; validate stock availability and equipment capacity.  
**Unexpected event:** ingredient price spike/seasonal shortage, recipe test failure, equipment capacity conflict or guest dietary requirement not adequately served. Learner revises transparently without hiding allergens or compromising safety.  
**Carry forward:** approved menu, recipes, yield, portion sizes, allergens, prep times, equipment/station needs, costs and quality criteria.  
**Boundary:** do not run a full guest service; that is Case 4 and Case 7.

### Case 4 — Restaurant Opening & First Service
**Purpose:** staff and operate the first complete service using the persistent menu, inventory and floor plan.  
**Learning focus:** recruitment and employability, job roles, training, dining-room environment, service basics, serving customers, guest experience and kitchen/service coordination.  
**Core interactions:** recruit and assign staff; build shift/section roster; prepare tables; manage reservations and seating; take orders; route food/drink tickets; complete Kitchen and Bar workflows; bill/payment; capture guest feedback and recover complaints.  
**Unexpected event:** late staff member, double booking, delayed ticket, guest complaint, allergy clarification or bar stock issue. The incident affects connected queues and KPIs.  
**Carry forward:** staff skills and availability, shift reports, service times, sales, complaints, tips if used by the scenario, guest ratings and operational lessons.  
**Boundary:** emergency safety drills are not the main objective here; genuine safety risks still trigger immediate protective action and are recorded for Case 5.

### Case 5 — Safety, Quality & Emergency Response
**Purpose:** test and strengthen safety systems across the restaurant, not isolate safety as a kitchen-only topic.  
**Learning focus:** sanitation, safe foodhandler practices, HACCP, hazards, flow of food, monitoring, corrective action, documentation, verification, workplace responsibilities and standards.  
**Core interactions:** inspect multiple zones; identify hazard; stop/isolate affected food/process; choose corrective action; record monitoring and incident evidence; verify safe restart; brief affected staff; update the risk register.  
**Unexpected event:** refrigerator failure, cross-contamination concern, suspected allergen exposure, equipment/fire hazard, failed inspection or a serious guest complaint.  
**Carry forward:** verified controls, incident and corrective-action history, training gaps, equipment/maintenance needs and compliance readiness.  
**Boundary:** never award progress for serving food that has failed a safety control. Do not present simulation thresholds as legal advice; source/local regulatory validation is required.

### Case 6 — Catering, Events & Delivery
**Purpose:** scale the restaurant's systems for a client event beyond the normal dining room.  
**Learning focus:** catering opportunities, client brief, menu adaptation, quantity scaling, costing, staffing, holding/service equipment, production scheduling, packaging, transport and delivery.  
**Core interactions:** interpret client brief; confirm guest count and dietary needs; design event menu from approved recipes; scale quantities; calculate margin; allocate staff/equipment; plan hot/cold holding and dispatch; execute service/delivery; obtain client feedback.  
**Unexpected event:** guest-count change, transport delay, missing equipment, weather/venue constraint, dietary change or supplier shortage.  
**Carry forward:** event margin, logistics performance, client satisfaction, capacity lessons and catering portfolio.  
**Boundary:** do not invent food-safety temperatures or transport limits; use verified source/local rules and label scenario assumptions.

### Case 7 — Full Restaurant Operation & Critical Review
**Purpose:** demonstrate integrated management of the same restaurant under normal service and an evaluative guest/critic visit.  
**Learning focus:** management, standards, marketing, food/service quality, guest experience, financial performance, professional communication and reflective improvement.  
**Core interactions:** review dashboard evidence; set pre-shift priorities; brief all role owners; run Dining Room, Kitchen and Bar service; respond to a developing incident; capture critic/guest feedback; analyse eight KPIs; revise final business plan and produce improvement priorities.  
**Unexpected event:** critic arrival during a busy service, a high-profile complaint, a competitor claim, or a positive collaboration opportunity.  
**Final output:** complete restaurant business plan, evidence-based operating report, KPI analysis, incident-response record and improvement plan.  
**Boundary:** final result must be based on accumulated evidence and hard safety/quality gates, not a single quiz score.

## 9. Cross-case safety strand

Food safety is continuous across the campaign:
- Case 1: premises, workflow and equipment choices must consider safe operation.
- Case 2: supplier approval, receiving, storage, traceability and FIFO.
- Case 3: recipe controls, allergen declaration, preparation and cross-contamination prevention.
- Case 4: safe service, guest dietary communication and correct ticket transfer.
- Case 5: explicit HACCP inspection, incidents, corrective action and verification.
- Case 6: scaled production, holding, packaging, transport and delivery.
- Case 7: final audit of safe systems during integrated service.

Case 5 is the intensive assessment point, not the only place where safety exists.

## 10. Red-team acceptance gates before implementation

A module is not complete because it renders. It must pass all relevant gates:

1. **Source fidelity:** every CE and EXCELLENT! item has exact source provenance; no fabricated pages, transcripts or media.
2. **Operational continuity:** one ticket/order/guest/stock lot is shared across applications; no duplicate disconnected records.
3. **Role logic:** assigned staff owns the task; role queues, permissions and escalation work.
4. **State integrity:** refresh/resume and case transition preserve all approved campaign data; migrations are non-destructive.
5. **Interaction integrity:** every button, form, drag/drop, modal, ticket transition and navigation action works with keyboard/touch alternatives.
6. **Cross-zone incidents:** at least one incident per case affects two or more applications and creates a persistent resolution record.
7. **KPI integrity:** all eight KPIs have explicit causes; food safety cannot be traded for speed or revenue.
8. **Progression:** later-case tools are hidden or clearly locked; unrelated future stages are not shown as active steps.
9. **Accessibility/responsive:** readable contrast, focus states, labels, screen sizing and usable desktop/tablet layouts.
10. **SCORM:** manifest resources, suspend/resume, status, score and exit are tested in package and target Moodle; static CI is not Moodle QA.
11. **Visual consistency:** realistic cinematic imagery, premium graphite/coffee/gold/white system, Montserrat; no inconsistent cartoon style.
12. **Regression:** preserve working routes and learner progress; every replacement is compared against the prior build.

## 11. Migration sequence

1. Freeze current source/runtime baseline and keep a rollback point.
2. Complete source inventory and resolve unverified EXCELLENT! assets and audio mappings.
3. Approve exact case-to-source matrix and screen-level content inventory.
4. Define canonical data schema and event/ticket state machine.
5. Build desktop shell and shared state in a separate implementation branch.
6. Implement one vertical slice end-to-end: Dining Room order → Kitchen ticket → pass → waiter handoff → Guest feedback → dashboard/KPI update.
7. Red-team that slice with refresh/resume, duplicate actions, cancellation, modification, delays, role changes and incident propagation.
8. Migrate one case at a time; do not rewrite all seven simultaneously.
9. Run browser regression, SCORM package validation and real Moodle testing separately.
10. Merge only after acceptance evidence is recorded.

**Current status:** this is the approved design baseline. The production application has not yet been migrated to this architecture. Existing root and v6 applications remain separate until a deliberate, tested consolidation plan is approved.


---

# Approved amendment — eight-case campaign (2026-12-19)

**Authority:** this amendment records the user's explicit approval of an eight-case campaign. It supersedes every seven-case campaign count and every “post-game franchise” placement elsewhere in this document. The eight Module 1 safety missions are a nested learning sequence, not campaign cases.

## Canonical campaign
1. **Restaurant Concept & Business Plan** — concept, market, premises, business model, team and start-up plan.
2. **Purchasing & Supply Chain** — supplier selection, purchasing, receiving, traceability, storage and stock control.
3. **Menu & Recipe Development** — menu engineering, standardized recipes, yields, portions, allergens, methods and food cost.
4. **Restaurant Opening & First Service** — staffing, training, dining-room readiness, reservations, routed orders, production and guest recovery.
5. **Safety, Quality & Emergency Response** — inspections, HACCP, hazards, incidents, corrective action, verification and safe restart.
6. **Catering, Events & Delivery** — client brief, event menu, quantity scaling, production, staffing, logistics, transport, delivery and margin.
7. **Full Restaurant Operation & Critical Review** — integrated operation, critic visit, KPI analysis, final operating report and improvement plan.
8. **Michelin Celebration & Franchise** — a complete independent final case combining the restaurant's Michelin-star celebration banquet with franchise development and a documented expansion decision.

## Case 8 — Michelin Celebration & Franchise
Case 8 is **not** an epilogue, post-game screen or optional bonus. It has its own entry, case workspace, story arc, learning sequence, Language Lab, operational simulation, unexpected incidents, assessment, report and formal closeout.

**Premise:** after Case 7, the restaurant prepares a high-profile gala banquet to celebrate receiving Michelin stars. The event attracts VIP guests, potential franchise partners and media. The learner must demonstrate consistent execution under pressure and decide whether the business is ready to scale.

**Operational scope:**
- Analyse the gala brief: date, covers, guest/VIP profile, press, venue/room plan, service format, budget and constraints.
- Design a special menu consistent with the established restaurant concept. Link every dish to controlled recipes, ingredients, allergens, equipment, stations, preparation, yield, portion and cost.
- Calculate food/beverage cost, labour, venue/equipment/logistics, contingency, revenue and projected margin. Show editable assumptions and formulas.
- Plan procurement, supplier capacity, lead times, receiving, storage, stock and traceability.
- Build production schedule, mise en place, station plan, staff roster, briefing, floor/table plan, service sequence, pass/QC and closeout.
- Run the banquet through the same shared restaurant state and ticket lifecycle as earlier cases. Dining Room, Kitchen, Bar, Purchasing, Inventory, People, Finance and Guest Relations reference the same event, tickets, stock lots and guest records.
- Manage VIPs, press enquiries, communications permissions, reviews and reputation ethically. Never fabricate endorsements or guarantee awards.
- Resolve incidents: supplier shortfall, equipment failure, timing conflict, dietary/allergen change, VIP request, press issue, staffing gap or complaint. Each has evidence, affected systems, responsible role, response options, consequences, recovery and persistent record.
- Evaluate franchise fee/royalty assumptions, investment, support/training, brand and recipe standards, supply-chain capacity, quality assurance, legal/contract review prompts, territory, operational risks, cash flow and scalability. Financial figures are scenario assumptions, not industry facts.
- Make a documented go / conditional-go / no-go decision. A successful banquet does not automatically prove franchise readiness.

**Six approved characters remain unchanged:** Mara Kovač (manager, VIP/guest relations, press and reputation); Luca Ferraro (suppliers, purchasing, receiving and supply-chain capacity); Elena Novak (gala menu, recipes, kitchen production and quality); Theo Banks (staffing, service sequence, floor plan and operations); Sara Haddad (safety, allergens, HACCP and compliance); Noah Reid (event logistics, equipment, delivery and event coordination). All six coordinate within their existing specialist roles; do not introduce a replacement core character.

**Required deliverables:** gala brief; special menu and controlled recipe pack; costing/budget/margin report; purchase and receiving evidence; production/station/staff plans; floor plan and event run sheet; incident/corrective-action register; guest/VIP/press feedback and reputation report; franchise feasibility model and risk register; documented expansion decision; final Case 8 assessment report.

**Language Lab:** a dedicated source-mapped lab, not a generic vocabulary mini-game. Candidate professional domains include event proposals, banquet menus, dietary/allergen communication, production and service briefings, supplier correspondence, event reports, press/VIP communication and franchise negotiation. Every textbook activity must cite exact inspected EXCELLENT! source title, module/unit, page/task and verified media filename/track. Uninspected items remain Pending inspection; original prompts/dialogue are Project-authored. Do not infer audio mappings.

**Culinary Essentials source candidates to inspect page by page:** Culinary Catering Activities; Career Spotlight — Banquets and Catering; holding/service equipment; menu planning/design/pricing; standardized recipes and measurement/conversion; food-cost control; food safety/HACCP; equipment, math and recipe cards; Business Plan Project Template. These are candidates, not a claim that every page has been imported. Record exact page/task, coverage, implementation location and QA status before marking Verified.

**Acceptance gates:** same canonical shared state as Cases 1–7; menu/recipes/quantities/allergens/costs/procurement reconcile; no ticket bypasses quality/safety controls; incidents propagate and persist; franchise decision uses transparent assumptions and risk/capacity evidence; own Language Lab/report/assessment/closeout; Case 8 appears in routing, progression, SCORM, reporting and QA.

## Structural distinction
The eight Module 1 safety missions are nested within the safety strand. They are **not** the eight campaign cases. The campaign has exactly the eight phases above; Case 5 is the intensive safety/quality case, while safety practices continue throughout all cases. Review every runtime route, dashboard label, progress calculation, unlock rule, report, SCORM state, test and release note for obsolete seven-case counts. Changing a displayed number without implementing Case 8 is not completion.
