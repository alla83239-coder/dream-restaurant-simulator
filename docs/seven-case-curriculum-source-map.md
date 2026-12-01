# Seven-case curriculum source map

**Status:** source-index mapping for implementation planning. This document maps the existing seven-case restaurant route to the six Culinary Essentials modules listed in `reference/PCD_SOURCE_INDEX.md` in the user-designated archive. It is not a claim that every mapped chapter has already been transcribed into the learner experience.

## Three-layer learning sequence

Every case must retain the same learning progression:

1. **Culinary Essentials** — professional knowledge from the mapped original chapters, including their diagrams, tables, procedures, recipes and Review & Applications.
2. **EXCELLENT!** — the corresponding professional-English reading, vocabulary, grammar, listening, speaking and writing activities from the supplied course materials. Audio/video must be linked only after the actual media and transcript are verified.
3. **Restaurant Simulator** — an applied restaurant task using the knowledge and language from the first two layers.

The simulator is not a replacement for the source chapters. Where a source PDF or media item has not yet been transcribed or verified, retain it as an explicit dependency rather than writing substitute textbook content.

## Case-to-source mapping

| Case | Existing case purpose | Culinary Essentials sources identified by the archive index | Practical application |
|---|---|---|---|
| 1 — Building the Restaurant | Concept, venue, floor plan, budget, menu, opening order, team, marketing and business plan | Module 2: Chapters 2.1 Career Options, 2.2 Foodservice Trends, 2.3 Entrepreneurship Opportunities; Module 3: Management Basics, Managing People and Facilities, Foodservice Marketing; Module 4: The Commercial Kitchen, The Menu, Menu Planning and Design, Menu Pricing Items, Calculate Food Costs, Manage Food Cost Factors | Build a coherent restaurant concept and opening plan; decisions should feed the same persistent restaurant model |
| 2 — The Supply Chain | Supplier selection, receiving, inspection, rejection, storage and FIFO | Module 1: The Flow of Food; Module 4: The Commercial Kitchen, Holding and Service Equipment; relevant Review & Applications in the source units | Place orders, inspect lots, record discrepancies, reject unsafe goods, assign storage and maintain stock records |
| 3 — Menu & Recipe Development | Menu design, recipe testing, technical cards, yield and food cost | Module 4: The Menu, Menu Planning and Design, Menu Pricing Items, Standardized Recipe Basics, Recipe Measurement and Conversion, Calculate Food Costs, Manage Food Cost Factors; Modules 5 and 6: relevant ingredient, cooking, culinary application and baking/pastry chapters | Develop standardized recipes, calculate portions and costs, test methods, adapt dishes and record allergens |
| 4 — Restaurant Opening | Mise en place, reservations, guest seating, order routing, kitchen/pass and complaint recovery | Module 2: Service Basics, Serving Customers, Dining Today, The Dining Room Environment; Module 3: Management Basics, Managing People and Facilities, Foodservice Standards; Module 5: relevant preparation and cooking chapters | Run a live service using the same menu, stock, staff, reservations, orders and kitchen stations |
| 5 — Emergency Situations | Safety inspection, HACCP, incident response and corrective actions | Module 1: The Safe Foodhandler, HACCP System, The Flow of Food; Module 3: Foodservice Standards and Employment Laws (where applicable) | Identify hazards, control risks, document incidents and verify corrective action |
| 6 — Catering & Delivery | Event brief, menu adaptation, scaling, production, packaging and transport | Module 4: Career Spotlight — Banquets and Catering, standardized recipes, measurement/conversion and food cost; Modules 5 and 6: relevant culinary and baking/pastry chapters | Plan an event, scale recipes, assign production, pack orders and control delivery timing |
| 7 — The Restaurant Critic | Integrated final service, quality, guest experience and business result | Module 2: Dining Today and The Dining Room Environment; Module 3: Foodservice Standards and Foodservice Marketing; Modules 5 and 6: relevant menu and production chapters | Complete a final service in which earlier decisions affect quality, timing, guest feedback and reputation |

The archive source index marks the following case relevance at module level: Module 1 → Cases 02, 05; Module 2 → Cases 01, 04, 06, 07; Module 3 → Cases 01, 04, 05, 07; Module 4 → Cases 01, 02, 03, 06; Module 5 → Cases 03, 04, 06, 07; Module 6 → Cases 03, 06, 07. The chapter-level mapping above is a planning breakdown from the indexed chapter titles and must be checked against each PDF before learner-facing copy is finalized.

## Implementation invariants

- One restaurant state is shared across all seven cases. Do not create isolated case-specific restaurants.
- Case 2 stock must be the stock consumed by later recipes and orders.
- Case 3 menu items and technical cards must be the same items used in Cases 4, 6 and 7.
- Staff, equipment, venue and floor-plan decisions from Case 1 must constrain later operations.
- Reservations and orders created in Case 4 must be reflected in the same operational dashboard and shift report.
- Safety incidents and corrective actions must persist and affect later case readiness and the final critic visit.
- Catering orders in Case 6 must use the shared menu, recipe, inventory, staff and cost model.
- Each case must have an explicit completion gate tied to observable state changes, not merely a button click.

## Source and media verification status

The archive contains 122 original Culinary Essentials PDF files across the six modules. The archive's Case 1 QA notes confirm the four embedded source PDFs for Career Options, Foodservice Trends, Entrepreneurship Opportunities and Chapters 2.1–2.3 Reviews & Applications, with 29 sequential reading screens and 20 application tasks in the 8 November build.

The current repository's legacy Language Lab is not yet a full restoration of that archive Case 1 experience. In particular, its current file does not include the archived Reviews & Applications screen set and associated career/trends research tools. This remains a required recovery item.

No audio/video is considered verified solely because an MP3/MP4 file exists in the archive. Match media by source references and transcript, then test playback in the actual interface.
