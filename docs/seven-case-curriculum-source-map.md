# Seven-case curriculum source map

**Status:** source-index mapping for implementation planning. This document maps the existing seven-case restaurant route to the six Culinary Essentials modules listed in `reference/PCD_SOURCE_INDEX.md` in the user-designated archive. It is not a claim that every mapped chapter has already been transcribed into the learner experience.

## Three-layer learning sequence

Every case must retain the same learning progression:

1. **Culinary Essentials** — professional knowledge from the mapped original chapters, including their diagrams, tables, procedures, recipes and Review & Applications.
2. **EXCELLENT!** — the corresponding professional-English reading, vocabulary, grammar, listening, speaking and writing activities from the supplied course materials. Audio/video must be linked only after the actual media and transcript are verified.
3. **Restaurant Simulator** — an applied restaurant task using the knowledge and language from the first two layers.

The simulator is not a replacement for the source chapters. Where a source PDF or media item has not yet been transcribed or verified, retain it as an explicit dependency rather than writing substitute textbook content.

## Case-to-source mapping

| Approved v2 case | Case scope (not just module relevance) | CE module-level relevance in the archive index* | Practical application |
|---|---|---|---|
| 1 — Restaurant Idea & Business Plan | Foodservice industry, career/business opportunity, concept, target guest, premises, floor-plan baseline, start-up budget, funding pitch and business plan. **No** menu production, purchasing/receiving, recruitment execution or live service in this case. | Module 2 is the detailed source set in the seven-case source map. The archive index also flags Modules 3 and 4 at module level; their exact Case 1 task allocation remains unresolved. | Build the concept and business plan; capture market analysis, USP, premises assumptions, budget and risk register. |
| 2 — Purchasing & Supply Chain | Supplier selection, purchase orders, receiving, inspection, rejection, stock lots, storage and FIFO. | Modules 1 and 4 in the archive index. The detailed source map additionally cites Module 3 management/operating controls; verify that extra assignment before learner-facing attribution. | Place orders, inspect lots, record discrepancies, reject unsafe goods, assign storage and maintain stock records. |
| 3 — Menu & Recipe Development | Menu design, standardized recipes, yield/portion control, food cost, recipe testing and adaptation. | Modules 4, 5 and 6. | Develop standardized recipes, calculate portions and costs, test methods, adapt dishes and record allergens. |
| 4 — Restaurant Opening & First Service | Recruitment/role readiness, mise en place, reservations, guest seating, order routing, kitchen/pass, service and complaint recovery. | Modules 2, 3 and 5 in the archive index. The detailed source map also cites Module 4 kitchen/equipment content; verify the exact chapter/task assignment. | Run a live service using the same menu, stock, staff, reservations, orders and kitchen stations. |
| 5 — Safety, Quality & Emergency Response | Safety inspection, hygiene, safe food handling, HACCP, incident response, corrective actions and verification. | Modules 1 and 3. | Identify hazards, control risks, document incidents and verify corrective action. |
| 6 — Catering, Events & Delivery | Event brief, menu adaptation, scaling, production, packaging, transport and delivery. | Modules 2, 4, 5 and 6. | Plan an event, scale recipes, assign production, pack orders and control delivery timing. |
| 7 — Full Restaurant Operation & Critical Review | Integrated restaurant operation, final service, quality, guest experience, KPI review, reputation and improvement plan. | Modules 2, 3, 5 and 6 in the archive index. The detailed source map also refers broadly to Review & Applications across Modules 1–6; reconcile before treating that broader scope as a verified assignment. | Complete a final service in which earlier decisions affect quality, timing, guest feedback and reputation. |

*Module-level relevance is an index pointer, not a chapter assignment or permission to move activities between cases. The archive index marks: Module 1 → Cases 02, 05; Module 2 → Cases 01, 04, 06, 07; Module 3 → Cases 01, 04, 05, 07; Module 4 → Cases 01, 02, 03, 06; Module 5 → Cases 03, 04, 06, 07; Module 6 → Cases 03, 06, 07. Exact case scope and practical boundaries are governed by the approved v2 architecture and the detailed `seven-case-source-map.md`. The chapter-level allocations remain subject to inspection of the original PDFs.

## Known mapping discrepancies — do not mark as verified

1. The earlier Case 1 purpose line included menu, opening order and team work. This conflicts with the detailed source map's explicit Case 1 boundary and approved v2: menu development belongs to Case 3, purchasing/receiving to Case 2, and recruitment execution to Case 4. The table above corrects the case scope without deleting those topics from the overall campaign.
2. The archive module index flags Modules 3 and 4 as relevant to Case 1, while the detailed Case 1 source package names Module 2 and the Business Plan Project Template. Treat the extra Module 3/4 flags as unallocated supporting relevance until exact source tasks are verified.
3. The detailed Case 2 source map cites Module 3 management controls; the module-level index does not flag Module 3 for Case 2. Confirm the source sections before adding them to the learner route.
4. The detailed Case 4 source map cites Module 4 kitchen/equipment content; the module-level index instead flags Module 5 for Case 4. Verify exact chapters and tasks.
5. The detailed Case 7 source map refers broadly to Reviews & Applications from Modules 1–6, while the module-level index flags only Modules 2, 3, 5 and 6 for Case 7. Do not promise full coverage until the individual Review & Applications sources are reconciled.

These are mapping/verification gaps, not permission to invent content. Keep unverified items out of learner-facing source attribution.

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
