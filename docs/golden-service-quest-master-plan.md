# Golden Service Quest — Master Production Plan
Version: 1.2
Date: 2026-11-29
Status: Corrected source alignment; production blueprint

## Product definition

Golden Service Quest is a seven-case, end-to-end restaurant-management simulation integrated with professional English learning. Six friends establish, open and operate one restaurant. Each case is a phase in the restaurant's life. The learning design has three deliberately distinct but connected layers:

1. **Culinary Essentials — professional knowledge and skill formation.** This is the theoretical and professional foundation: concepts, principles, procedures, terminology, standards, diagrams, tables, worked examples and guided skill practice. The source text and its instructional structure must be preserved.
2. **EXCELLENT! (Catering and Cooking) — language practice.** This is the English-language practice layer: source-aligned vocabulary, reading, listening, grammar, speaking and writing tasks. EXCELLENT! must not replace Culinary Essentials as the source of culinary theory, and Culinary Essentials must not be treated as the language-practice workbook.
3. **Restaurant Simulator — integrated professional and language application.** Learners apply what they have understood and practised by operating the restaurant through realistic, interactive workstations and management systems. Language is used in context: reading orders and specifications, communicating with suppliers and guests, assigning work, handling complaints, documenting incidents and presenting decisions.

Each case connects all three layers in this order: learn the professional content in Culinary Essentials; practise the relevant English in EXCELLENT!; then perform the work in the restaurant simulator. Story scenes connect the layers but do not replace them.

The simulator must prioritise **actions and operational decisions**, not long passages followed by quizzes. It should include, as relevant to the case:
- Interactive restaurant floor plan: place and resize rooms/zones, arrange equipment and furniture, manage adjacency, guest/staff circulation, workflow and capacity.
- Interior design and atmosphere: choose finishes, lighting, furniture, table layout, décor and accessibility features against concept, budget and guest profile.
- Procurement: calculate ingredient demand, compare suppliers and offers, build purchase orders, receive deliveries, inspect quality/temperature/documents, manage stock and FIFO.
- Restaurant management: define responsibilities and reporting lines, assign shifts and stations, coordinate front-of-house and kitchen, monitor service and operational KPIs.
- Menu and order operations: develop menus, manage dish specifications and prices, receive and prioritise orders, coordinate tickets and timing, communicate modifications and allergens, handle complaints and recovery.
- Recipe and production management: use technological/recipe cards with ingredients, quantities, yield, equipment, process, timing, critical points, allergens, portions and plating standards.
- Hands-on culinary workstations: knife skills and vegetable cuts; meat and fish identification, portioning and fabrication; dough mixing, kneading, proofing and shaping; cooking methods; mise en place; plating and pass checks. Each workstation must use appropriate stepwise interactions, tools, visual feedback and quality criteria—not merely ask learners to select a text answer.
- Service and guest interaction: reservations, seating, order taking, guest communication, service sequence, complaints, payment and feedback.
- Safety and incident response: hygiene, cross-contamination prevention, temperature control, allergens, equipment hazards, emergencies and inspection routines.

Mechanics should be selected to fit the professional task: drag-and-drop placement, grid-based planning, object manipulation, sequencing, timed workflow, branching dialogue, resource allocation, order/ticket boards, stock tables, calculators, visual inspection/hotspots, process simulators and role-based decisions. Provide keyboard/touch alternatives and meaningful feedback. Do not invent professional rules or numeric standards: source-derived rules must be traceable to Culinary Essentials or another explicitly approved source; scenario-only values must be labelled as simulation assumptions.

The seven cases are a single connected campaign, not independent lessons. Decisions and operational data persist across the campaign. The restaurant profile, floor plan, equipment, staffing, suppliers, inventory, recipes, menu, guest satisfaction, finances, safety record and reputation become shared state used by later cases. The player sees feedback and performance indicators, but correct answers are not revealed before submission.

## Learning architecture and source hierarchy

| Layer | Primary source | Purpose | Typical learner output |
|---|---|---|---|
| Professional foundation | Culinary Essentials | Build culinary/foodservice knowledge and procedural understanding | Knowledge notes, completed diagrams/tables, demonstrated foundational skills |
| Language practice | EXCELLENT! (Catering and Cooking) | Practise English needed in hospitality and foodservice | Vocabulary mastery, listening/reading comprehension, grammar in context, spoken/written communication |
| Applied simulation | Golden Service Quest | Transfer professional and language skills into realistic restaurant work | Operating decisions, completed workflows, business artefacts, service outcomes and performance data |

**Non-negotiable sequencing:** Culinary Essentials → EXCELLENT! → practical simulator. The exact units/chapters and EXCELLENT! modules are mapped case by case from the supplied source files. Do not assume that similarly named topics are equivalent, and do not assign an EXCELLENT! unit merely because it appears convenient. Every source asset, exercise, audio track and video must be verified before it is linked.

**Simulation quality standard:** a practical module is complete only when the learner performs a meaningful task in an interactive environment, receives task-specific feedback, and produces data or an artefact that affects the restaurant. A quiz about a task is not a substitute for simulating the task.

## Cast

| Character | Role | Responsibility | Main cases |
|---|---|---|---|
| Mara Kovač | Restaurant Manager | Front of house, guests, reputation, critic | 1, 7 |
| Luca Ferraro | Head of Procurement | Suppliers, purchasing, receiving, storage | 2 |
| Elena Novak | Head Chef | Menu, recipes, food cost, kitchen | 3 |
| Theo Banks | Operations Manager | Shifts, stations, service, complaints | 4 |
| Sara Haddad | Safety & Compliance | HACCP, fire, allergens, inspections | 5 |
| Noah Reid | Events & Delivery | Events, logistics, packaging, delivery | 6 |

## Campaign progression and dependency graph

- Case 1 establishes the restaurant concept, floor plan, equipment, team and opening baseline.
- Case 2 uses the menu/recipe requirements prepared by Elena and the concept chosen in Case 1. Supplier choices and receiving decisions affect ingredient availability, freshness, food cost and later food-safety incidents.
- Case 3 uses Case 2 inventory and supplier prices. Recipes, menu complexity, allergens, selling prices and preparation times feed Cases 4, 5, 6 and 7.
- Case 4 uses the floor plan, equipment, staff and menu from Cases 1–3. Service speed, guest satisfaction, complaints, revenue and tips are recorded for Case 7.
- Case 5 draws on supplier/receiving risks from Case 2, allergens and recipes from Case 3, and equipment choices from Case 1. Its incident outcomes affect reputation in Case 7.
- Case 6 scales dishes from Case 3, checks equipment capacity from Case 1, and uses staffing/service capability from Case 4. Event feedback and margin feed the final reputation and finance.
- Case 7 evaluates the whole restaurant: concept and atmosphere (1), freshness and supply reliability (2), food and menu (3), service (4), crisis history and compliance (5), event reputation and profitability (6).

Post-game Franchise becomes available after the final case. It reuses the player's managers, menu and operating decisions.

## Case specifications

### Case 1 — The Foodservice Industry · Mara
**Primary textbook source:** Culinary Essentials, Unit 2 — The Foodservice Industry (the source pack includes Chapter 2.1 Career Options, Chapter 2.2 Foodservice Trends, Chapter 2.3 Entrepreneurship Opportunities, plus the associated Customer Service and Dining Experience chapters).
**Practical project source:** `Business_Plan_Project_Template_CE.pdf` (20 pages), located in the Desktop folder `Для GOLDEN/Culinary Essentials`. This is the working structure for the restaurant business-plan simulation.
**Story trigger:** The six friends are considering launching a foodservice business. Before committing their savings, they must understand the industry, identify a real customer opportunity, choose a business model and build a defensible business plan. Mara coordinates the founding team; the other five characters contribute their professional expertise.

**Language Lab — Foodservice Industry**
- Chapter 2.1 / Career Options: foodservice at a glance; service and production opportunities; kitchen brigade; management and related opportunities; professional pathways, education, training and certification. Implement the user's detailed screen plan in `Chapter 2.docx`: career-category brainstorm; reading guide; bookmarks and reader questions; Content and Academic Vocabulary cards with translation, transcription, definition and contextual examples; interactive kitchen-brigade wheel with job photos and role descriptions; professional-chef terminology table; management-career photo ring; career/reward reflection and source-based review tasks.
- Chapter 2.2 / Foodservice Trends: hospitality industry; customer and community changes; social, cultural, demographic and economic factors; commercial and noncommercial operations; restaurant formats and other foodservice settings; food forecasting. Implement the requested Venn diagram, trend analysis responses, restaurant-format visual map, job-opportunity chart and review tasks.
- Chapter 2.3 / Entrepreneurship Opportunities: small-business opportunities; food-production and foodservice businesses; independent, chain and franchise ownership; foodservice management/consulting; business-plan development; zoning, licensing, insurance and record keeping; advantages, disadvantages and business risks. Implement the source vocabulary and pro/con chart.
- Customer Service and The Dining Experience: connect these source chapters to customer profiles, service expectations and the total guest experience. Preserve their exact source content and exercise structure when mapping their files; do not substitute EXCELLENT! Accommodation + Catering content.
- Grammar, listening, video and writing: assign only the exact EXCELLENT! source materials and tracks that are verified for this case. Do not retain the previous unsupported assumption that Accommodation + Catering Module 1 is the Case 1 source.

**Business Plan simulation — based on the 20-page CE template**
The player builds one persistent restaurant business plan through practical decisions and authored simulation interfaces. The plan follows the template's actual sections:
1. Cover and company identity: company name, address/contact/web details, owners, plan date, copy number and confidentiality statement.
2. Executive Summary: introduction, current situation/opportunity, management qualifications, funding sought and closing/investor return statement.
3. Management Team Plan: key executives, duties, salaries, experience/skills/traits; advisors; service providers.
4. Company Description: motivations, entrepreneurial opportunity, business history/status where applicable, business concept.
5. Product or Service Plan: products/services, unique selling proposition, competitive products/services, product-development milestones.
6. Vision and Mission Statements: separate vision and mission.
7. Industry Overview: projected sector sales/profits, competitive set, external environment, product life cycle and barriers to entry.
8. Market Analysis: demographic profile, psychographic profile, customer behaviours and target-market opportunity.
9. Competitive Analysis: direct/indirect competitors, value propositions, strengths/weaknesses, sustainable competitive advantage.
10. Marketing Plan: total product experience, place, promotion strategy and plan, pricing.
11. Operational Plan: location criteria, facilities/equipment, product-development process, inbound/outbound logistics, order fulfilment and customer-service policies.
12. Organizational Plan: job descriptions and org chart, HR policies, legal structure and insurance.
13. Financial Plan: sources/uses of funds, cash flow, income statement, balance sheet, break-even analysis, financial measures, development/manufacturing costs, sales revenue, COGS, capital equipment, salaries/wages, marketing/operating/other expenses and assumptions.
14. Growth Plan: growth strategy and resource/operational effects.
15. Contingency Plan: risks and mitigation actions.
16. Supporting Documents: evidence such as market research, competitor analysis, floor plans, equipment specifications, inventory/logistics systems, agreements and financial analysis.

**Practical gameplay loop**
1. Industry reconnaissance: classify foodservice formats and business models; analyse trends and customer needs from the source material.
2. Opportunity selection: choose a target customer group and identify a need the proposed restaurant can serve. Record demographic and psychographic rationale.
3. Concept workshop: choose and justify the business concept, products/services, guest experience and unique selling proposition. Do not force a preselected list of concepts unless supported by the source or a documented game design decision.
4. Market and competitor investigation: compare direct and indirect competitors, their value propositions, strengths and weaknesses; determine a sustainable competitive advantage.
5. Team formation: assign the six founders' responsibilities; build a management structure and identify required roles, advisors and service providers using the career material.
6. Location and operations planning: evaluate location criteria, facilities, equipment, production/service process, logistics and customer-service policy.
7. Marketing and pricing: define place, promotion channels, promotion plan, pricing rationale and total product experience.
8. Financial planning: allocate start-up funds, estimate revenue, COGS, wages and operating expenses; build cash-flow and break-even views from explicit scenario data supplied by the game. Distinguish scenario assumptions from textbook facts.
9. Risk and launch decision: assess barriers, legal/regulatory issues, insurance, operational risks and contingency actions; submit the business plan to a simulated investor/advisory panel.
10. Review and revision: receive feedback against transparent criteria, revise weak sections and lock the approved plan as the campaign baseline.

**Interaction mechanics**
- Editable business-plan workspace with sections, progress indicator, save/bookmark/question tools and evidence attachments.
- Interactive market map and competitor comparison; source-based trend Venn diagram.
- Drag-and-drop team/org chart and role assignment.
- Concept/product/service cards; location and facility planning.
- Pricing and financial calculators with visible formulas and editable assumptions.
- Risk register with likelihood/impact and mitigation allocation.
- Investor pitch/board review as a branching scenario; choices influence the starting capital, reputation and operational constraints in later cases.
- Use touch/keyboard alternatives for drag-and-drop. Do not expose answer keys before submission.

**Carry forward:** chosen business model and concept; mission/vision; target market; value proposition; competitors; location criteria; management roles; operational assumptions; marketing/pricing; start-up capital and funding structure; financial assumptions; risk register; investor decision and business-plan score. These become the campaign's canonical restaurant profile and directly constrain Cases 2–7.

### Case 2 — The Supply Chain · Luca
**Source alignment:** EXCELLENT! Module 3, Foods and Preparation, pp. 51–78; selected Module 6 HACCP material, pp. 125–128.
**Story trigger:** Elena sends recipe cards for the first week. Luca must purchase, receive and store the required ingredients.

**Language Lab**
- Reading: Sourcing suppliers (p. 52); Different kinds of suppliers (p. 54); Ordering and storing food (p. 56).
- Listening: 1.21 supplier interview (Five a Day); 1.22 storage-procedure conversation; optional 1.26, 1.28 and 1.29.
- Grammar: Future forms; First Conditional.
- Video: supply-chain or HACCP receiving slot; do not show a fabricated source video.
- Writing: email to Rick Dean at Five a Day, based on the source prompt.
- Vocabulary: supplier types, traceability, SLA, seasonal/local sourcing, FIFO, date labels, airtight containers, perishable and storage terms.

**Practical simulation**
1. Review recipe-driven demand grouped by ingredient category.
2. Compare available stock with required quantities and calculate shortages.
3. Compare 2–3 supplier offers per category: pack size, price, lead time, minimum order and certificates.
4. Build a purchase order; calculate pack quantities, total cost and delivery time, including urgent-delivery choices.
5. Receive delivery using a six-part inspection: temperature, packaging, dates, appearance, labelling and documents.
6. Put stock into fridge, freezer, dry store or pantry and perform FIFO placement.
7. Resolve a delivery exception: shortage, damaged packaging or incorrect fish temperature.

**Carry forward:** supplier reliability, ingredient costs, inventory, receiving compliance, stock freshness and delivery completeness.

### Case 3 — Menu & Recipe Development · Elena
**Source alignment:** EXCELLENT! Modules 2–5: In the Kitchen (pp. 25–50), Foods and Preparation (pp. 58–78), Cooking (pp. 79–101), Menus (pp. 102–124).
**Story trigger:** The opening is approaching. Elena must create a viable menu and prove that the kitchen can execute it.

**Language Lab**
- Reading: restaurant staff and kitchen brigade; equipment and preparation appliances; pulses, cereals and cooking fats; fruit, vegetables, meat, poultry, eggs and fish.
- Listening: 1.10 hygiene; 1.15 supplier/order form; 1.26 beef cuts; 1.28 egg cookery; 1.29 omelette instructions.
- Grammar: Imperatives and linkers.
- Video: cooking demonstration slot.
- Writing: recipe technical card with ingredients, method, time and temperature.
- Vocabulary: brigade roles, equipment, culinary cuts and cooking methods from the case source.

**Practical simulation**
1. Build a 4–6 dish menu with starters, mains and desserts; enforce the selected concept's requirements.
2. Create technical cards linked to Case 2 inventory.
3. Sequence 5–7 recipe steps and plate dishes using an interactive plating surface.
4. Declare the 14 EU allergens for each dish; missing or inaccurate declarations have downstream consequences.
5. Calculate food cost and set menu price using the case's pricing model; show gross profit.
6. Create children's menu options and test cooking techniques, including culinary cuts.

**Carry forward:** menu items, recipes, ingredient consumption, allergens, complexity, prep time, selling prices, food cost and gross profit.

### Case 4 — Restaurant Opening · Theo
**Source alignment:** EXCELLENT! Module 7, Service, pp. 157–166; selected Module 5 menu formats, p. 105.
**Story trigger:** Opening day. Theo prepares the room, briefs staff and runs the service.

**Language Lab**
- Reading: Preparing for service (p. 157); How to serve (p. 159).
- Listening: 2.19 service preparation; 2.22 presenting the bill; 2.23 bar situations.
- Grammar: Present Perfect Simple/Continuous and Past Perfect Simple/Continuous.
- Video: service demonstration slot.
- Writing: approximately 100-word guest complaint response using apology, explanation, solution and compensation.
- Vocabulary: tableware, glassware, service styles, complaints, bills and tips.

**Practical simulation**
1. Complete mise en place in sequence: room cleanliness, furniture, tablecloths, cutlery, glasses, napkins, waiter stations and briefing.
2. Brief the four hired roles using case-specific dialogue.
3. Serve eight guest profiles: couple, family, business lunch, allergy guest, vegetarian, corporate group, regular and undercover critic.
4. Each table moves through greeting, order clarification, kitchen communication, service and bill.
5. Resolve three complaint events. Timing and quality use the player's staff, equipment, floor plan and menu data.
6. Produce a shift report: covers, revenue, complaints, tips, average spend and service speed.

**Carry forward:** service quality, covers, revenue, guest satisfaction, complaints, tips and shift performance.

### Case 5 — Emergency Situations · Sara
**Source alignment:** EXCELLENT! Module 6, Safety and Nutrition, pp. 125–155; Module 2 hygiene, pp. 32–33.
**Story trigger:** A week of operational incidents exposes the consequences of earlier decisions.

**Language Lab**
- Reading: HACCP and hazard types (p. 125); critical control points and critical limits (p. 129); food intolerances and allergies (p. 145).
- Listening: 2.10 bacteria and foods; 2.17 healthy-eating campaign; additional inspection audio only if supplied.
- Grammar: Second and Third Conditionals; modals of deduction.
- Video: kitchen fire-safety or allergy-response source slot.
- Writing: formal incident report with date/time, location, incident, people, actions and preventive measures.
- Vocabulary: HACCP, hazards, CCP, critical limits, monitoring, corrective action, allergens, intolerance, contamination and pathogens.

**Practical simulation**
1. Conduct a 12-point visual and staff-question inspection using the checklist in the case source.
2. Run five crisis drills: kitchen fire, expired fish batch, guest allergic reaction, surprise HACCP inspection and dishwasher breakdown.
3. Where appropriate, use prior case state to determine the incident: supplier/receiving risk, undeclared menu allergen, or low-quality equipment.
4. Complete the formal incident report and preventive-action record.

**Carry forward:** inspection results, incident history, corrective actions, compliance and reputation risk. Safety responses must be reviewed against the actual source material and applicable local rules before release as instructional guidance.

### Case 6 — Catering & Delivery · Noah
**Source alignment:** EXCELLENT! Module 5, Banqueting and special events, pp. 115–118; Module 7, Buffet service and finger food, pp. 163–164.
**Story trigger:** A wedding booking arrives: 80 guests, 8 vegetarians, 3 declared allergy requirements, £4,500 budget, venue 40 minutes away.

**Language Lab**
- Reading: Banqueting and special events menus (p. 115); Religious menus (p. 117); Buffet service and finger food (p. 163).
- Listening: 2.04 wine and desserts; 2.05 cheesecake recipe; 2.07 food and religion.
- Grammar: Comparatives/Superlatives; Past Simple vs Present Perfect.
- Video: banquet or wedding-catering demonstration slot.
- Writing: approximately 150-word event proposal covering menu, timing and price.
- Vocabulary: banquets, reception, finger food, canapés, buffet, venue, logistics, cold chain and dietary menu terminology.

**Practical simulation**
1. Parse the client brief and dietary requirements.
2. Select dishes from the Case 3 menu and scale quantities for the guest count.
3. Calculate cost and margin against the event budget.
4. Plan vehicle, hot/cold transport equipment, staff allocation and departure time.
5. Check production capacity against Case 1 equipment; rent additional equipment if needed.
6. Pack, label and separate hot/cold foods using the case's specified thresholds.
7. Execute drive, setup, service and client feedback.

**Carry forward:** event profitability, delivery punctuality, client feedback, logistics quality and event reputation.

### Case 7 — The Restaurant Critic · Mara
**Source alignment:** EXCELLENT! Module 7, Wine, pp. 171–174; Module 5, Menus, pp. 102–124.
**Story trigger:** An anonymous critic will visit during an ordinary service. Mara has three weeks to prepare without knowing the exact date.

**Language Lab**
- Reading: Understanding and serving wine (p. 171); Wine appellation (p. 173); EU wine labelling (p. 174).
- Listening: 2.04 wine and desserts; 2.28 Singapore Sling; critic interview only if supplied.
- Grammar: revision of Present Perfect and Past Perfect forms.
- Video: restaurant review/critic source slot.
- Writing: approximately 150-word response to a review, with thanks, response to criticism, improvement plan and invitation to return. The final in-game critic review is a separate authored narrative output.
- Vocabulary: wine types, appellation, terroir, varietal, vintage, sommelier, tasting notes, critic, rating and service charge.

**Practical simulation**
1. Week 1: choose a marketing channel and content strategy.
2. Week 2: choose a special event, tasting menu, wine evening, masterclass or seasonal dish.
3. Week 3: choose staff training priorities.
4. Run a normal service cycle with one undercover critic.
5. Evaluate food, service, freshness and atmosphere using data from Cases 1–6.
6. Present the critic's review and the player's response; calculate the campaign result.

**Final outcomes:** Michelin-Worthy, Cult Favourite or Closure according to the thresholds in the approved concept. Calculate the final score from all cases and earned bonuses.

## Post-game — Franchise

After the final result, allow the player to choose a new location (suburb, city centre, airport or overseas), standardise/adapt the menu, appoint a manager from the existing candidate pool, and run a compact setup of hiring, menu, purchasing and opening. Track number of outlets, average rating and income.

## Shared interaction standards

- One task or decision focus per screen; sequential Continue/Previous navigation and a visible progress bar.
- Use drag-and-drop where the source plan calls for ordering, placement or allocation; provide keyboard/touch alternatives.
- No revealing correct answers before submission. Feedback should explain performance and consequences without exposing the answer key prematurely.
- Every control must work; no duplicate Continue controls.
- Visual language: cinematic photorealism, premium coffee/chocolate/graphite/white/gold palette, Montserrat.
- Use real project assets mapped to scenes; never use UI mockups as scene photography.
- Audio/video must be tied to the exact source track or approved media; do not substitute unrelated media.
- SCORM 1.2 state is stored through LMS suspend data. Do not use browser localStorage/sessionStorage.
- Maintain a single campaign state model for money, inventory, staff, menu, equipment, incidents, guest service, events, scores, badges and unlocks.

## Source and implementation controls

1. Preserve the assigned textbook wording, exercise intent and terminology. Do not invent missing textbook passages, transcripts, audio or video.
2. Distinguish supplied source content from authored scenario dialogue and simulation data.
3. Verify each source asset against its track/page/task before wiring it into a learner screen.
4. Keep a source manifest per case: source title, module, page, exact asset filename, content coverage, implementation path and QA status.
5. Do not mark a case complete merely because its screens render. It must pass content coverage, interaction, cross-case dependency, accessibility, SCORM and visual QA.

## Release acceptance criteria

- All seven cases are implemented and accessible in sequence.
- Each case contains its specified Language Lab and case-specific practical simulation.
- Decisions from prior cases demonstrably affect later cases.
- No broken content fetches, missing asset paths or dead controls.
- No premature answer disclosure.
- All long material is split into sequential screens.
- SCORM 1.2 package builds and its manifest includes all required assets.
- GitHub Pages preview and package build pass CI.
- Browser and LMS testing are reported separately; never claim Moodle testing without a real LMS launch.


## Approved campaign resolution — 20 December 2026

The production campaign contains **eight narrative cases**. The previous seven-case statement is superseded. Case 07 remains the integrated restaurant operation and critic review; Case 08 is a full Michelin recognition gala and franchise-readiness capstone, not an epilogue. Module 1's eight safety missions remain a separate learning sequence.

Case 08 operational deliverables: client/event brief and guaranteed guest count; gala concept and VIP/press guest journey; balanced multi-course menu; standardized recipe/yield/portion and allergen controls; event budget and supplier confirmation; room arrangement, equipment checklist and staffing; production schedule and kitchen pass; live incident response; event financial review; franchise feasibility and pilot gates.

Source alignment verified against the connected Culinary Essentials library: Module 4 Career Spotlight — Banquets and Catering (pp. 368–369); Unit 4.4.2 Menu Planning and Design (pp. 313–316); Unit 4.5 Standardized Recipe Basics; Culinary Catering Activities — Catering Project 2 (Sit-Down Banquet). Language Lab source spine: EXCELLENT! Module 5 — Menus and Module 7 — Service. Case 08 Language Lab tasks are original applications of those sources, not copied textbook exercises.

Implementation note: the new Case 08 workflow is a separate module from `case08-project.js`. The existing Final Safety Audit remains preserved as its own project/mission and must not be relabelled as the Michelin case.
