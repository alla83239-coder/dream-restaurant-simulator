# Golden Service Quest — Simulation Architecture
Version: 1.0
Status: Production architecture baseline
Date: 2026-12-01

## 1. Learning architecture (source hierarchy)

Every case follows the same learning transfer sequence:

1. **Culinary Essentials** — professional theory and skill formation. Use the actual chapter, diagrams, tables, procedures, terminology and Review & Applications assigned to the case. Preserve the source structure and meaning.
2. **EXCELLENT! (Catering and Cooking)** — English-language practice. Use the actual corresponding units, texts, vocabulary, grammar, listening tracks, videos and workbook tasks. Audio and video must be verified against source references before being assigned.
3. **Golden Service Quest Simulator** — practical application of the professional knowledge and language skills. The learner performs work in a restaurant environment; this is the largest and most interactive layer.

These layers are complementary, not interchangeable. Culinary Essentials is not a substitute for language practice; EXCELLENT! is not the source of culinary theory. The simulator is not a quiz bank.

For every learner activity, maintain a source trace: `CE chapter/page/task`, `EXCELLENT unit/page/task/track`, and `simulator workspace/activity`. Mark a source link as verified only after the actual source is inspected.

## 2. Shared restaurant world

The seven cases operate on one persistent restaurant, not seven disconnected mock-ups. The canonical campaign state includes:

- `business`: company identity, concept, ownership, mission/vision, business model, location, target market, competitive position.
- `premises`: rooms, zones, dimensions, adjacency, entrances/exits, circulation paths, accessibility, seating capacity.
- `interior`: finishes, lighting, furniture, table layout, décor, atmosphere, budget and design score.
- `equipment`: equipment inventory, capacity, condition, purchase/lease cost, energy/maintenance, assigned station.
- `people`: founders, roles, skills, responsibilities, reporting lines, employment terms, availability, shifts and training.
- `suppliers`: supplier catalogue, price lists, lead times, minimum orders, reliability, certifications and contract terms.
- `inventory`: ingredient lots, quantity, unit, storage location, received date, expiry/use-by, quality status, temperature log, FIFO position and cost.
- `menu`: categories, dishes, descriptions, selling prices, allergens, dietary attributes, availability and menu engineering metrics.
- `recipes`: ingredient quantities, yield, portion size, equipment, mise en place, ordered process steps, time, temperature, critical control notes, plating standard, cost and version.
- `orders`: reservations, table, guest count, order lines, modifiers, allergies, priority, timestamps, status, assigned station and payment.
- `production`: prep lists, station queues, batch quantities, process state, quality checks, waste and completion timestamps.
- `service`: table status, service sequence, staff assignment, guest interactions, delays, complaints, recovery actions, tips and feedback.
- `safetyQuality`: hazards, control checks, incidents, corrective actions, inspections, training and audit history.
- `eventsDelivery`: event briefs, guest counts, dietary needs, production plan, packing, transport, timing and client feedback.
- `finance`: start-up funding, cash, purchases, wages, COGS, revenue, operating expenses, liabilities, cash flow, break-even and profit.
- `campaign`: case unlocks, completed tasks, scores, XP, badges, reputation, decisions and cross-case consequences.

All screens read from and write to this shared state. No module should invent a separate duplicate inventory, menu, staff list or budget. SCORM 1.2 persistence must serialise a compact, versioned campaign state to LMS suspend data; browser localStorage/sessionStorage are prohibited.

## 3. Simulation workspaces

### A. Restaurant Design Studio
- Build/modify a floor plan on a grid or scaled canvas.
- Add, move, rotate and resize rooms/zones; place doors, service openings, equipment, furniture and tables.
- Configure kitchen, cold preparation, hot line, dishwashing, dry/cold storage, receiving, bar, dining room, WC, staff and guest circulation.
- Validate source-supported adjacency, workflow, access and safety criteria. Distinguish mandatory source rules from game-specific design scoring.
- Switch to interior-design mode: flooring, wall finishes, lighting, furniture, table settings, décor, colour/material palettes and accessibility choices.
- Show usable capacity, circulation conflicts, workflow distance, budget and concept/guest-fit indicators.

### B. Procurement & Inventory
- Derive ingredient demand from active recipes, forecast covers and planned events.
- Compare supplier offers by unit/pack size, price, lead time, minimum order, quality and reliability.
- Build and submit purchase orders; calculate total cost, delivery schedule and cash impact.
- Receive deliveries through visual inspection and source-based acceptance checks; record rejected/short/damaged items.
- Store lots in correct locations, label and rotate stock; run stock counts, waste logs and reorder alerts.
- Make inventory lots available to recipe production only when valid and sufficient.

### C. Restaurant Management
- Create organisation chart; assign responsibilities and escalation paths.
- Build role profiles and allocate people to roles, stations and shifts.
- Create shift briefings and checklists; monitor workload, coverage and labour cost.
- Track restaurant KPIs: covers, average spend, labour, order time, table turn, complaints, waste, guest satisfaction and cash position.
- Resolve operational events by assigning tasks and resources.

### D. Menu & Recipe Lab
- Create menu sections and dishes; edit descriptions, prices, portions and availability.
- Link every dish to a versioned recipe/technical card.
- Recipe card fields: ingredients, quantities, units, yield, portion size, equipment, mise en place, method, timing, temperatures, allergens, quality criteria, plating and cost.
- Calculate ingredient consumption, portion cost, food-cost percentage and gross margin using transparent formulas.
- Check menu feasibility against equipment, staff skills, ingredient supply and service capacity.

### E. Culinary Skills Workstations
Each workstation is an action simulation with a task brief, tool selection, visible work surface, stepwise interaction, quality criteria, feedback and recorded result. Use source-verified steps and standards; never invent instructional safety thresholds.

- **Knife & Vegetable Prep:** choose knife/board; stabilise product; perform cuts such as slice, dice, julienne or other cuts explicitly covered by source; evaluate size consistency, waste and time.
- **Meat Fabrication:** identify cut/structure; select tools; follow source-based trimming, portioning and yield steps; record usable yield and waste.
- **Fish Preparation:** identify fish/fillet; choose tools; perform source-based cleaning/filleting/portioning steps; inspect bones, skin, portion consistency and yield.
- **Dough & Baking:** weigh ingredients; select mixing method; combine, knead/mix, rest/proof, portion and shape; track process stages and source-specified conditions.
- **Cooking Methods:** select method/equipment; sequence actions; control the source-specified parameters; assess doneness and quality.
- **Plating & Pass:** choose plate, portion components, arrange garnish/sauce, verify presentation and order-specific modifiers; pass or return for correction.

Where full physical simulation is not technically practical, use a layered 2D/3D-feeling workspace with draggable tools/products, timed stages, manipulable objects and meaningful quality evaluation. Do not reduce the task to a multiple-choice quiz.

### F. Orders & Service
- Interactive reservation book and table map.
- Guest profiles and communication; record special requests and dietary/allergy information.
- Order-taking interface with menu modifiers and confirmation dialogue.
- Live Kitchen Display System (KDS): ticket queue, station routing, priority, elapsed time and order status.
- Coordinate kitchen production and front-of-house pickup; allow staff reassignment and escalation.
- Handle payment, bill presentation, table reset and guest feedback.

### G. Guest Relations & Complaint Recovery
- Branching conversations grounded in realistic guest situations.
- Diagnose issue; select an appropriate response; offer policy-compliant recovery; record compensation/refund/replacement.
- Track guest satisfaction, recovery cost and reputation consequences.
- Language practice occurs through authentic service expressions, clarification, apology, explanation and follow-up.

### H. Safety, Quality & Incident Control
- Inspection walkthroughs and visual hotspots.
- Hygiene, cross-contamination, allergens, temperature control, equipment and fire safety, incident response and corrective-action logs.
- Every professional rule and critical numeric value must be traceable to Culinary Essentials or another approved source and checked against applicable local requirements before release.

### I. Catering & Delivery
- Parse event brief; scale recipes; plan staffing, production batches, equipment, packing and transport.
- Separate and label items according to source-backed requirements.
- Plan dispatch, setup, service and collection; record timing, cost, waste and client feedback.

## 4. Seven-case application map

This map defines the intended operational focus; final chapter/page alignment must be confirmed against the supplied source files before learner-facing release.

| Case | Professional focus | Main simulator workspaces | Persistent outputs |
|---|---|---|---|
| 1 — The Foodservice Industry | Industry, careers, trends, entrepreneurship, customer/dining experience; develop the business plan | Business-plan board, market/competitor analysis, Restaurant Design Studio, initial interior design, team/ownership model, investor pitch | Business identity, concept, target market, mission/vision, floor plan, interior, team, start-up budget, financial assumptions, risk register |
| 2 — Supply Chain | Suppliers, ordering, receiving, storage, inventory and purchasing | Procurement & Inventory, receiving dock, storage rooms, supplier comparison | Supplier contracts, purchase orders, stock lots, costs, reliability and traceability |
| 3 — Menu & Kitchen Production | Ingredients, equipment, preparation, cooking, recipes and menu design | Menu & Recipe Lab, Knife & Vegetable Prep, Meat Fabrication, Fish Preparation, Dough & Baking, Cooking Methods, Plating & Pass | Menu, recipe cards, skill records, portion costs, allergens, production times and waste |
| 4 — Restaurant Operations | Organisation, service preparation, orders, guest interaction and complaint handling | Restaurant Management, shift planner, table map, reservation book, KDS, Guest Relations | Role assignments, shift plans, service KPIs, sales, guest satisfaction and complaint history |
| 5 — Safety & Quality | Hygiene, hazards, HACCP, quality checks, incidents and corrective actions | Safety/quality inspection, hotspots, incident control, equipment failure response | Audit scores, corrective actions, incident history and compliance status |
| 6 — Catering & Delivery | Event planning, batch production, service formats, packaging and logistics | Event order desk, scaled recipe planner, production board, packing and dispatch | Event profitability, logistics performance, client satisfaction and waste |
| 7 — The Restaurant Critic | Integrated operational performance and reputation | Full restaurant live shift, management dashboard, critic visit, final review | Final business result, reputation, campaign score and franchise unlock |

## 5. Case learning flow

Every case follows this screen-level pattern, with source content divided into manageable screens:

1. Story briefing and operational context.
2. Culinary Essentials study segment(s): complete source text, visuals, tables and source tasks; one focus per screen; progress bar.
3. EXCELLENT! Language Lab: mapped language content and exercises; exact audio/video where verified.
4. Transition briefing: explain the work order and objectives in English.
5. Practical simulator: learner performs the real operational workflow.
6. Disruption/decision event: a realistic complication tests transfer.
7. Debrief: performance feedback, operational consequences, vocabulary-in-context and reflection.
8. Carry-forward: write outcomes to shared campaign state and unlock next stage.

The order can be adapted when the source's pedagogical sequence requires it, but the three layers remain explicit and traceable.

## 6. Interaction and UX acceptance criteria

- Premium cinematic realism; photorealistic scenes, characters, food, equipment and interiors. Montserrat throughout; palette: latte, mocha, chocolate, graphite, white and restrained gold.
- One main focus per screen, sequential navigation, visible progress; no long scrolling lesson pages.
- A single clear Continue action; no duplicate or dead controls.
- Drag/drop, direct manipulation, placement, sequencing, branching dialogue, timed workflows and dashboards where appropriate.
- Touch and keyboard alternatives for drag-and-drop and canvas actions.
- Do not reveal correct answers before submission.
- Every simulator action must visibly change the workspace or shared state.
- Feedback must explain quality, time, cost, waste, safety or guest impact—not merely show a green/red answer.
- Source text and authored story dialogue must be distinguishable. Never present invented simulation figures as textbook facts.
- Images and media must be mapped to a named screen/task; no arbitrary decorative substitutions.
- All fetch paths and assets must resolve locally in the SCORM package and on GitHub Pages.

## 7. Build sequence

1. Complete source inventory and source-to-case mapping for both Culinary Essentials and EXCELLENT!, including pages, exercises, tracks, videos, images and worksheets.
2. Define and implement the versioned shared restaurant state and SCORM persistence adapter.
3. Build reusable simulation primitives: grid/canvas placement, draggable objects, KDS tickets, stock/PO tables, recipe cards, process workstations, branching dialogue, dashboards and feedback.
4. Implement the seven case flows using these shared systems.
5. Populate source content and map verified media.
6. Run content-coverage, interaction, cross-case state, responsive, accessibility, SCORM package and browser QA.
7. Report GitHub Pages/browser tests separately from actual Moodle LMS testing.

## 8. Definition of done

The product is not complete when all seven case buttons open. It is complete only when:
- Both source strands are correctly mapped and substantially covered in every relevant case.
- Every case includes a meaningful professional action simulation.
- The player operates one persistent restaurant world across all seven cases.
- Operational choices have visible, testable consequences in later cases.
- Culinary workstations let the player perform steps rather than only answer questions.
- The business plan, menu, recipes, inventory, staff, orders, service, finance and reputation use the same campaign data.
- No missing source fetches, broken assets, nonfunctional controls or premature answer keys remain.
- SCORM 1.2 package validation passes; LMS launch is tested and reported only when actually performed.
