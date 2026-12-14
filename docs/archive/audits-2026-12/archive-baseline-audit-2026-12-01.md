# Archive baseline audit — Golden Service Quest

Date: 2026-12-01  
Source archive: `Golden_Service_Quest_LanguageLab_INTEGRATED_FIXED_2026-11-08.zip`  
Repository: `alla83239-coder/dream-restaurant-simulator`, branch `main`

## Decision

The 8 November archive is the functional reference baseline for the integrated Golden Service Quest experience. It must not be replaced by the simplified v6 learning shell, and it must not be discarded. The repository already contains a legacy application under `simulator/` as well as the separate `simulator/v6/` application. Future work must preserve both until a verified integration/release path is established.

## Archive inventory verified

The ZIP contains 343 files (386 ZIP entries including directory entries):

| Type | Count |
|---|---:|
| Culinary Essentials source PDFs | 122 |
| JavaScript files | 25 |
| CSS files | 7 |
| HTML files | 3 |
| JPG images | 159 |
| PNG images | 2 |
| MP3 audio files | 19 |
| Other (Markdown, JSON, TXT, XML) | 6 |

Primary runtime files include `index.html`, `dreamrest.html`, `js/dream-restaurant-case1.js`, `js/operations.js`, `js/state.js`, `js/case-routing.js`, `js/language-labs-expanded.js`, `js/pcd-library-data.js`, `js/study-desk-4_7.js`, `js/manager.js`, `js/progression.js`, `js/persistence.js`, `js/data.js`, `js/actions.js`, `js/assets.js`, `js/menu-expansion.js`, `js/ui.js`, `js/core.js` and `js/academy.js`.

The archive also contains `reference/PCD_SOURCE_INDEX.md` and its JSON counterpart, plus the 122 source PDFs. The source index identifies six Culinary Essentials modules:
1. Culinary Safety
2. The Foodservice Industry
3. Quality Foodservice Practices
4. Professional Kitchen
5. Culinary Applications
6. Baking and Pastry Applications

## Seven-case route found in the archive

The archived `js/case-routing.js` defines all seven case routes and their task order:

1. **Building the Restaurant** — concept, venue, interactive floor plan, opening budget, starter menu, opening ingredient order, recruitment, marketing and business plan.
2. **The Supply Chain** — inspect, accept/reject and store the delivery.
3. **Menu & Recipe Development** — menu/food cost and recipe test/adaptation.
4. **Restaurant Opening** — reservations/seating, order routing, kitchen/pass coordination and complaint recovery.
5. **Emergency Situations** — safety and incident response.
6. **Catering & Delivery** — event planning and catering-order acceptance/preparation.
7. **The Restaurant Critic** — final service and an integrated review of decisions from earlier cases.

The route controller reuses the existing application screens and operations layer. It also enforces sequential task completion and case progression. Its Case 1 floor-plan interaction supports drag-and-drop plus select-and-click placement, with four named zones (kitchen, bar, lounge and coffee/takeaway).

## Operational mechanics confirmed in archived operations layer

The 99 KB archived `js/operations.js` contains a live operations layer, not just static lesson screens. Inspected functions include:

- Shift opening/closing, live timers, guest calls and scheduled incidents.
- Delivery receiving, item-by-item inspection decisions, rejection/isolation and storage assignment.
- Stock pages, top-up purchasing and inventory decisions.
- Live order board, order detail, ticket progression, serving and closing orders.
- Guest feedback, written recovery response and resolution.
- Incident and challenge generation, response and logging.
- Regional menu adaptation workspace, including a Siberian ingredient-swap bank.
- Receiving, orders, regional adaptation and learning workspaces.

The archived state model is already a shared restaurant state (v7) covering concept, venue, design, budget/ledger, menu, supplier orders, staff, reservations, orders, incidents, challenges, reviews, cooking, performance metrics, XP/badges, equipment, renovations and economy. This is a stronger starting point than introducing a second parallel state store. Any future schema work should extend/migrate this state rather than create duplicate inventories, menus or staff records.

## What the archive does and does not contain

- It contains the 122 Culinary Essentials PDF source files and an index.
- It contains 19 MP3 files and image assets.
- The QA notes report a substantial Case 1 Language Lab: 29 source-page reading screens, 20 Reviews & Applications activities, career photo wheels, vocabulary cards, trend and education diagrams, business-plan work and supporting study guides.
- The archive contains two EXCELLENT!-related PDFs identified for Culinary Safety: `Sanitation Challenges_Excellent!.pdf` and `HACCP System_Excellent.pdf`. It does **not** establish that the complete EXCELLENT! source set for all seven cases is present. Do not infer missing workbook units, tracks or videos.

The archived QA notes report successful static JavaScript checks and ZIP integrity checks. They explicitly do not claim completed browser end-to-end testing or Moodle SCORM launch/resume/grade-reporting verification.

## Repository comparison (main branch)

The repository currently has two distinct application surfaces:

- `simulator/` — legacy Golden Service Quest application, with existing `js/case-routing.js`, `js/operations.js`, `js/state.js`, `css/case-routing.css` and related assets.
- `simulator/v6/` — separate mission-based v6 application, currently presenting eight safety-focused missions.

The corresponding legacy files already exist in GitHub, but their contents are not byte-identical to the uploaded archive. For example, the archived `case-routing.js` is approximately 32.2 KB versus approximately 31.0 KB in the repository; archived `operations.js` is approximately 99.3 KB versus approximately 94.9 KB in the repository. This means the archive contains additional or changed implementation that needs a deliberate file-level merge; simply assuming the GitHub legacy folder already matches the ZIP would be unsafe.

The v6 application is not the seven-case restaurant campaign: its current route is eight safety-oriented missions. It has its own SCORM 1.2 `cmi.suspend_data` persistence and should remain isolated until a deliberate campaign-level integration is built.

## Integration rules

1. Keep `simulator/v6/` and the current legacy application intact while preparing the integration.
2. Use the 8 November archive as the comparison baseline for the full seven-case restaurant experience.
3. Diff the archived legacy runtime against the current GitHub `simulator/` files before replacing anything. Preserve newer GitHub fixes where they are demonstrably improvements; restore archived functionality where it is missing.
4. Retain the archived shared state and operations model as the operational foundation. Do not bolt on a competing second inventory/menu/staff model.
5. Keep the 122 source PDFs and their source index traceable. Do not silently substitute general culinary content for source text.
6. Keep the learning sequence explicit in each case: Culinary Essentials → verified EXCELLENT! language work → practical restaurant simulation.
7. Do not claim visual/browser/LMS QA until those tests have actually been run.

## Next implementation sequence

1. Complete a file-level diff for the archive's runtime, styles, HTML entry points and asset references against GitHub's legacy `simulator/`.
2. Produce a controlled restoration commit for missing archived functionality and assets, without touching `simulator/v6/`.
3. Run syntax, link/path, asset-reference and ZIP integrity checks.
4. Launch the restored application in a browser and test the seven-case route, shared state, operations workspaces and SCORM resume.
5. Only after the legacy baseline is stable, decide how the approved v6 source-aligned mission work should be incorporated into the seven-case campaign.

