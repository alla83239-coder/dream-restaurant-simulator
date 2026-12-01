# Archive baseline vs GitHub v6 — integration audit
Date: 2026-12-01

## Decision
The 2026-11-08 archive `Golden_Service_Quest_LanguageLab_INTEGRATED_FIXED_2026-11-08.zip` is the functional reference baseline for the restaurant simulation. GitHub `simulator/v6/` is a separate, lighter mission-reading application. Do not replace the archive architecture with v6's mission renderer and do not delete the legacy `simulator/` application.

## Verified archive inventory
The archive contains 386 ZIP entries. Its application is organized around a shared global state and a set of cooperating JavaScript modules:
- `js/state.js` — shared state v7.
- `js/case-routing.js` — seven ordered case routes and completion gates.
- `js/operations.js` — operations layer 2.5 (receiving, stock, storage, orders, shift/clock, service feedback, incidents, regional adaptation).
- `js/dream-restaurant-case1.js` — large Case 1 scenario/data module.
- `js/language-labs-expanded.js`, `js/language-lab-case1.js`, `js/case1-lab-bridge.js` — Language Lab implementation and bridge.
- `js/pcd-library-data.js` and `reference/PCD_SOURCE_INDEX.*` — source-library index/data.
- `js/entry-flow.js`, `bootstrap.js`, `persistence.js`, `progression.js`, `manager.js`, `data.js`, `actions.js`, `ui.js`, `academy.js`, `menu-expansion.js`, `study-desk-4_7.js`, and supporting reliability/bugfix modules.
- 122 original Culinary Essentials PDF source files under `reference/pcd/`.
- 183 assets: 159 JPG, 2 PNG, 19 MP3, and 3 extensionless files.

## Seven-case route found in archive
1. Building the Restaurant — Mara: concept, venue, interactive floor plan, opening budget, starter menu, opening ingredient order, recruitment, marketing, business plan.
2. The Supply Chain — Luca: inspect, accept/reject, record discrepancies, store with FIFO.
3. Menu & Recipe Development — Elena: menu/food cost, recipe testing and adaptation.
4. Restaurant Opening — Theo: reservations, seating, order routing, kitchen/pass, complaint recovery.
5. Emergency Situations — Sara: HACCP inspection and crisis response.
6. Catering & Delivery — Noah: 80-guest event brief, menu adaptation, portions, transport, timing and temperature.
7. The Restaurant Critic — Mara: final service affected by decisions made in previous cases.

The archive route controller explicitly stores route index, route completion, task completion, and route-start state in the shared academy state. It has completion gates for the floor plan, receiving/storage, catering order, critic mission, marketing and business plan.

## Operations layer capabilities confirmed by source inspection
The public operations API includes:
`opsReceivingWorkspace`, `opsReceiveDelivery`, `opsStockDecision`, `opsStoreGoods`, `opsStorageZone`, `opsStockPage`, `opsOrderBoard`, `opsOpenOrder`, `opsTicketStart`, `opsServeOrder`, `opsCloseOrder`, `opsOpenShift`, `opsCloseShift`, `opsStartClock`, `opsStartTimer`, `opsTriggerIncident`, `opsIncidentModal`, `opsIncidentAnswer`, `opsRequestFeedback`, `opsFeedbackResolution`, `opsRegionalWorkspace`, and recipe adaptation functions. This is a functional simulation layer, not just lesson text.

## What GitHub v6 currently is
The current `simulator/v6/app.js` defines eight sequential missions:
Welcome, Safety Inspection, Sanitation Challenge, Safe Foodhandler, HACCP Investigation, Follow the Food, Emergency Response, Final Safety Audit. It loads Markdown blocks from `simulator/v6/content/`, renders sequential reading screens, and persists completion/answers through the SCORM 1.2 API in `cmi.suspend_data`.

Its README explicitly describes the current route as eight connected safety-focused missions. It also says its Language Lab micro-practice does not replace source-aligned textbook listening/video activities. Thus v6 is not currently the archive's seven-case restaurant-building and operations simulation, and should not be represented as such.

## Integration risks / constraints
1. The archive is a legacy global-app architecture (global `S`, `render`, `handleAction`, numbered views/workspaces); v6 is a small standalone mission renderer. A direct copy of archive JS into v6 would create runtime/API conflicts.
2. The archive's case route is seven cases; v6's content route is eight safety missions. They are different curricula/routes, not interchangeable numbering.
3. The archive has a substantial media library and source PDFs. Do not assume v6 already uses these assets or that every archive asset is correctly referenced by v6.
4. The archive QA reports record JS syntax and ZIP-integrity checks, but explicitly do not claim visual end-to-end or Moodle launch/resume/grade-reporting verification.
5. The archive contains only two clearly identified EXCELLENT! PDFs for the safety/HACCP area. It does not establish a complete EXCELLENT! corpus for all seven cases.

## Safe integration sequence
### Phase A — preserve and expose the baseline
- Keep the archive application intact in the repository as a separately addressable baseline (do not overwrite `simulator/v6/`).
- Preserve all archive JS/CSS, reference PDFs, and assets with their original relative paths.
- Add a baseline README that records launch instructions, source inventory, known QA boundaries, and the archive date.

### Phase B — connect the curriculum without flattening it
- Treat the seven archive cases as the restaurant-business simulation route.
- Treat the current v6 eight missions as a safety-learning route unless/until the curriculum is deliberately remapped.
- Use explicit curriculum mapping records to connect Culinary Essentials source sections, EXCELLENT! modules, and simulator tasks. Never infer a textbook mapping from a title alone.

### Phase C — unify persistence and progression
- Keep one canonical restaurant state based on archive state v7; extend it only with documented migrations.
- Adapt SCORM persistence around that state, preserving `cmi.suspend_data` and avoiding localStorage/sessionStorage.
- Define case unlock/completion conditions from the archive route controller and test resume behavior before changing the learner route.

### Phase D — QA before switching the public entry point
- Static JS checks and ZIP integrity.
- Browser checks for every route/workspace and all controls.
- Verify asset paths and audio playback.
- SCORM 1.2 launch, suspend, resume, completion and score reporting in a real test LMS.
- Only then decide whether the default GitHub Pages entry point should expose the restored seven-case simulation or a deliberate combined learning route.

## Next implementation target
The next safe code change is to add the archive as a preserved, independently launchable baseline under a new repository path, then run static checks against it. Do not port individual archive modules into v6 until the shared-state and renderer boundaries are mapped.
