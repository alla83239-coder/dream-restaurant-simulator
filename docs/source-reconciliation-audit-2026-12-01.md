# Source reconciliation audit — 2026-12-01

## Purpose and evidence

This note reconciles the user-designated archive `Golden_Service_Quest_LanguageLab_INTEGRATED_FIXED_2026-11-08.zip` with the current repository. The archive is the functional reference for the pre-v6 Golden Service Quest build. It is not a replacement for the newer repository implementation.

Inspected directly in the archive:
- `reference/PCD_SOURCE_INDEX.md` — index of 122 original PDF source documents across six Culinary Essentials modules.
- `QA_REPORT.txt` and `QA_REBUILD.txt` — implementation scope and explicit QA limitations.
- `js/case-routing.js` — original seven-case routing and task sequence.
- `js/dream-restaurant-case1.js`, `js/language-labs-expanded.js`, and `js/case1-lab-bridge.js`.
- PDF filenames and directory structure for all six source modules.

## Confirmed source map

| Culinary Essentials source module | Main source topics | Case relevance in source index |
|---|---|---|
| Module 1 — Culinary Safety | Sanitation, safe foodhandler, HACCP, flow of food | 02, 05 |
| Module 2 — The Foodservice Industry | Career options, trends, entrepreneurship, employability, service basics, dining room | 01, 04, 06, 07 |
| Module 3 — Quality Foodservice Practices | Management, people/facilities, marketing, standards, employment laws | 01, 04, 05, 07 |
| Module 4 — Professional Kitchen | Commercial kitchen, equipment, knives, nutrition, menu planning, standardized recipes, measurement, food cost | 01, 02, 03, 06 |
| Module 5 — Culinary Applications | Cooking techniques, seasonings, meat, fish, poultry, vegetables, grains, sauces, soups, garde manger | 03, 04, 06, 07 |
| Module 6 — Baking and Pastry Applications | Formulas, ingredients, yeast dough, quick breads, cookies, cakes, pies and desserts | 03, 06, 07 |

The source index explicitly describes these as navigation aids to the original PDFs, not replacements for the source chapters.

## Case 1 source package — verified

The archive's Case 1 reading source module embeds four source PDFs:
- Chapter 2.1. Career options
- Chapter 2.2. Foodservice Trends
- Chapter 2.3. Entrepreneurship Opportunities
- Chapters 2.1–2.3 Reviews and Applications

The archive QA records the following implementation:
- 11 sequential Career Options reading screens.
- 6 Foodservice Trends screens.
- 6 Entrepreneurship screens.
- 3 source pages for Reviews & Applications and 20 interactive application tasks.
- Study Guides 1-1 through 1-4.
- Career/team photo wheels, management and related-career wheels, vocabulary support, education/training scheme, trends organizer, restaurant-job opportunities diagram, establishment cards, structured writing checks, bookmarks and reading-question notes.
- Marketing and Business Plan screens, dictionary, grammar, achievements and existing case routing were retained.

The rebuild QA records 29 source-page reading screens from four PDFs, sequential Previous/Continue navigation and a progress indicator. It also explicitly states that browser end-to-end and Moodle SCORM launch/resume/grade reporting were not verified.

## Original seven-case route — verified in archive

The archive's `js/case-routing.js` defines:
1. Building the Restaurant — concept, venue, interactive floor plan, opening budget, starter menu, opening ingredient order, recruitment, marketing and business plan.
2. The Supply Chain — inspect, accept/reject, record discrepancies and store delivery using FIFO.
3. Menu & Recipe Development — menu, food cost, technical cards, recipe testing and adaptation.
4. Restaurant Opening — reservations, seating, orders, kitchen coordination/pass and complaint recovery.
5. Emergency Situations — HACCP inspection, crisis response and corrective-action records.
6. Catering & Delivery — event planning for 80 guests, menu adaptation, portions, transport, timing and temperature.
7. The Restaurant Critic — final service and review shaped by decisions in earlier cases.

This route is an existing implementation baseline, not a substitute for checking each task's actual function bodies and state effects.

## Current repository boundary — verified

- The legacy application remains under `simulator/`; its current JS directory includes `case-routing.js`, `operations.js`, `language-lab-case1.js`, `language-labs-expanded.js`, and the shared state/persistence/manager layers.
- The archive's `js/dream-restaurant-case1.js` and `js/case1-lab-bridge.js` do not exist under those exact names in the current repository. The current legacy application has a separate `language-lab-case1.js` implementation. Therefore, a blind file copy would be unsafe.
- `simulator/v6/` is a separate application. Its current content directory contains eight Module 1 safety missions: Welcome, Safety Inspection, Sanitation Challenge, Safe Foodhandler, HACCP Investigation, Follow the Food, Emergency Response and Final Safety Audit.
- The v6 content README explicitly says its mission sequence is a working Module 1 proposal that must be reconciled with original Module 1 sources. It does not claim to contain the six-module/seven-case curriculum.
- The v6 README says runtime content is mirrored from root `missions/`, with byte-for-byte synchronization checked by CI. Preserve that boundary when changing v6 content.
- The existing v6 mission approval recorded on 2026-11-29 authorizes implementation of the then-existing draft/proposed scripts; it does not waive source fidelity or technical QA.

## Recovery and integration decisions

1. Preserve the archive as a source/reference baseline. Do not overwrite current legacy files wholesale.
2. Preserve the current v6 application and its eight Module 1 missions. Do not silently relabel those missions as the seven-case restaurant-business curriculum.
3. For the legacy app, continue semantic comparison of matching modules and merge only isolated compatible behaviors. The recent changes to `operations.js` and `case-routing.js` remain in place.
4. For v6, the next content-design pass must explicitly connect each mission to the original six-module PDF index and distinguish Culinary Essentials, EXCELLENT! and Restaurant Simulator layers. Do not write replacement textbook content from general knowledge.
5. Any source chapter not yet transcribed or mapped must remain an explicit gap. The source index alone does not provide chapter text.
6. Browser interaction and Moodle SCORM launch/resume/grade reporting remain unverified until tested in those environments.

## Next verification targets

- Compare current `language-lab-case1.js` against the archived Case 1 data and verify the four source-PDF reading streams and 20 Reviews & Applications tasks are retained.
- Compare `language-labs-expanded.js` question banks and operation hooks semantically, not only by file size.
- Audit all seven legacy case gates against the shared state and operations lifecycle, especially order feedback/closure, shift and incident lifecycle, receiving and storage.
- Build a source-to-screen manifest for all six modules before extending v6 beyond its current Module 1 scope.

## Additional legacy Language Lab finding

A direct read of the current repository's `simulator/js/language-lab-case1.js` shows that it is not a like-for-like continuation of the archived Case 1 reading module. It defines a six-case academy route with hospitality/hotel/service material (including hotel booking, hotel facilities, reservation language and delivery-service correspondence) and its own vocabulary/grammar bank. The archived `dream-restaurant-case1.js` instead embeds the four Module 2 source PDFs listed above and the Career Options / Foodservice Trends / Entrepreneurship / Reviews & Applications sequence.

This is a material curriculum/content divergence, not a harmless filename change. Do not merge the two files by renaming or copying. The intended relationship between this later six-case academy and the archived seven-case restaurant route needs to be resolved against the complete source materials and approved project direction before replacing learner-facing content. The shared restaurant operations/state layers can still be recovered independently.

## Subsequent recovery findings and changes

- The current seven-case route table had drifted from the archive: Case 1 omitted the Marketing and Business Plan screens even though its completion gate required both; Cases 3 and 4 had been reassigned to different task sequences. This made the Case 1 gate unreachable and broke the original case progression. The route table has now been restored to the archive's sequence: Case 1 includes all nine opening tasks; Case 3 is Menu & Recipe Development (menu + recipe test/adaptation); Case 4 is Restaurant Opening (reservations, orders, kitchen pass, complaint recovery); Cases 5–7 retain safety, catering/delivery, and critic finale. The current case-specific completion gates and later bug fixes were preserved.
- The current receiving workflow had lost archive features: category-oriented receiving, a bulk accept action for sound lots, and an urgent-delivery toggle. The bulk/urgent controls and action handlers have been restored to the current implementation; the existing safer per-item defect inspection, reject/accept checks, storage assignment, and 3% surcharge ledger logic remain in place.
- Regional adaptation verification is now explicitly actionable in the modal, is reset when a new adaptation is opened/ingredient changed, and gates saving. The menu adaptation is rehydrated from saved operation state after reload so adapted menu entries remain available.
- Defect-type selection now reaches all six defined inspection categories (previously the random index could only select four).
- A CI step was added to run `node --check` against the six critical legacy JavaScript files whenever legacy JS or v6 files change. This gives the restored legacy workflows syntax coverage without conflating them with the v6 mission runtime.

## Still open

- The current legacy Case 1 Language Lab remains materially different from the archive. It does not contain the archived 29 reading screens, Reviews & Applications task set, Study Guides, Marketing/Business Plan learning support, or the full career/trend photo-wheel materials as a coherent source-aligned sequence. The current Language Lab's hospitality/service vocabulary and reading are not a substitute. This content recovery is still required; no claim is made that the archived Case 1 language experience has been restored yet.
- The receiving workspace's current presentation is still less complete than the archived grouped-category accordion. Bulk and urgent controls are restored, but the original visual grouping still needs a careful integration pass.
- Legacy browser interaction, visual rendering, SCORM suspend/resume and Moodle grade reporting have not been tested end-to-end.

- The archived Case 1 Marketing Campaign and Business Plan stations were missing from the current repository even though the restored route expected views 25 and 26. A dedicated `simulator/js/dream-practical-case1.js` module now renders those two screens, saves their state through the existing application `save()`/SCORM persistence path, validates the four-part Problem → Promise → Proof → Proposal campaign, provides the archive's 14 business-plan sections with live word counts and a text export, and supplies the missing view 25/26 render and action handling. The module and its stylesheet are loaded from `simulator/index.html`. This restores the practical deliverables, not the separate missing 29-screen reading stream and 20 Reviews & Applications tasks.
