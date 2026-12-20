# Red-team audit — runtime baseline vs approved architecture v2
**Date:** 2026-12-12  
**Branch:** architecture-v2-red-team  
**Scope:** static inspection of the current `simulator/` runtime on the architecture branch. No browser/Moodle test is claimed in this audit.

## Executive finding

The repository already contains useful foundations (a desktop-shell wrapper, SCORM persistence/compression, operational orders, procurement/receiving workflows and case routing). However, the current runtime is **not yet the approved restaurant operating system**. It is a case-oriented application with a desktop-style wrapper and multiple legacy state structures. The next step must be a controlled migration, not a wholesale replacement.

The largest curriculum integrity issue is that current source-of-truth documents disagree about the status of the eighth safety project. The seven-case campaign and the eight Module 1 safety missions must remain distinct until the final placement of the Restaurant Inspections project is reconciled and explicitly recorded.

## 1. Verified repository observations

| Area | Observed in current source | Red-team interpretation |
|---|---|---|
| Campaign structure | `docs/golden-service-quest-master-plan.md` defines seven cases and a post-game Franchise. `docs/seven-case-source-map.md` also defines seven cases. | Seven is the intended campaign count in these planning sources. |
| Module 1 mission structure | `missions/README.md` lists eight safety missions, including The Final Safety Audit. | These are a separate instructional sequence and must not be conflated with the seven campaign cases. |
| Runtime documentation | `simulator/README.txt` describes eight sequential cases and calls Case 08 the Final Safety Audit. `simulator/QA_REPORT.txt` says Case 08 unlocks after Case 07 and final SCORM completion is reserved for Case 08. | Runtime/documentation currently treats the audit as an eighth case. This conflicts with the approved seven-case campaign model and needs a deliberate curriculum decision. |
| Runtime state | `simulator/js/state.js` initializes a version-7 state with a broad flat object: `orders`, `reservations`, `staff`, `supplier`, `incidents`, `metrics`, `economy`, `academy` and many case-specific fields. | There is no single normalized entity store matching the proposed canonical model yet. Existing fields must be migrated without loss. |
| KPI state | Current `S.metrics` includes `service`, `quality`, `safety`, `finance`, `teamwork`, `reputation` and `language`. | This is not the eight-KPI model. Guest Satisfaction and Service Speed are not separate; Inventory Control is not present as a distinct KPI; Language is currently included where the target eight are operational restaurant measures. |
| Order state | Current state stores `orders: []`; `persistence.js` packs/unpacks legacy orders as positional arrays with fields such as table, reservation, guest, needs, department, items, status, timestamps and feedback. | Preserve compatibility and learner progress. Introduce canonical order/ticket entities through a versioned adapter, not by replacing the legacy array in place. |
| Persistence | `persistence.js` contains SCORM 1.2 API discovery, compact serialization/compression, legacy state expansion and order/operations packing. | This is valuable production logic. The canonical store must integrate with this pipeline and test actual suspend/resume size/behaviour. |
| Desktop shell | `desktop-shell.js` wraps case content in a desktop-like frame, with application icons determined by the active case route and task index. Some apps are utility/locked placeholders. | It is a useful visual/navigation starting point, but it is not yet a persistent suite of operational applications sharing live state. |
| Case routing | `case-routing.js` defines route arrays by case, including Case 2 purchasing/receiving, Case 3 menu/recipe, Case 4 service sequence, Case 5 emergency, Case 6 catering and Case 7 critic. | Existing route logic can inform migration. Route index/completion must not become a second source of truth beside task and entity state. |
| Existing workspaces | `case02-workspace.js`, `case02-cost-lab.js`, `operations.js` and associated CSS contain a developed purchasing/receiving workflow and cost lab. | Retain and integrate verified functionality; do not rebuild it blindly. |
| Case 1 report | `case1-industry.js` defines Case 1 readiness/report and grant logic. | Case 1 contains important business-plan and financial state that must carry forward. |

## 2. Curriculum conflict requiring resolution

The following three records currently differ:

1. **Seven-case campaign:** Master Production Plan and seven-case source map define Cases 1–7, culminating in The Restaurant Critic.
2. **Eight Module 1 safety missions:** mission documentation lists eight learning missions, with The Final Safety Audit as a culminating project.
3. **Eight-case runtime:** simulator README and QA report currently describe Case 08 as a sequential case that unlocks after Case 07 and controls final SCORM completion.

Do not delete Case 08, move it silently, or relabel it as a seventh case. Recommended migration target: preserve the eight safety mission IDs and their project requirements as a distinct Module 1 learning sequence; then map the Restaurant Inspections audit into the seven-case campaign as a required safety capstone/evidence activity at the curriculum-approved point. Whether it belongs inside Case 5 or as a final audit component in Case 7 must be determined from the approved learning outcomes and the user's curriculum decision. Until then, keep it as an explicit migration dependency and preserve the current runtime route.

## 3. KPI migration map

| Existing metric | Target KPI | Action |
|---|---|---|
| `service` | Service Speed and/or Guest Satisfaction | Split only after identifying the existing event/effect sources; do not duplicate one old score into both KPIs. |
| `quality` | Food Quality | Map with historical baseline retained. |
| `safety` | Food Safety | Preserve hard-stop semantics; never average away a critical failure. |
| `finance` | Financial Health | Map from finance/economy evidence, not from arbitrary choice deltas alone. |
| `teamwork` | Team Performance | Map from assigned tasks, shift coverage and handoffs where available. |
| `reputation` | Restaurant Reputation | Preserve review/critic evidence and recovery history. |
| No distinct metric | Inventory Control | Derive from receiving, stock accuracy, FIFO, waste and replenishment events; do not initialize as a fabricated score. |
| No distinct metric | Guest Satisfaction | Derive from guest ratings/feedback and recovery evidence; do not copy the existing service score. |
| `language` | Learning analytics (separate from restaurant KPIs) | Retain as educational progress/competency, not as one of the eight restaurant KPIs. |

## 4. Data migration constraints

- Keep `S` as a compatibility facade during the first migration phase. Existing screens may continue to read legacy fields while new commands write canonical entities through an adapter.
- Record a mapping for every legacy field that is migrated, retained temporarily, derived, or deprecated.
- Do not infer guest identity from display text where stable guest IDs are absent.
- Do not infer food/bar ticket boundaries from `dept` without inspecting all order creation and mutation paths.
- Do not turn positional SCORM arrays into a new schema without a migration test for old version-7 learner data.
- Preserve the existing compressed suspend-data formats and backward compatibility. Test old fixtures through load → migrate → save → reload.
- Existing `metrics` deltas are not automatically equivalent to evidence-based KPI calculations. Introduce evidence events before recalculating the eight target KPIs.
- Current case-route arrays are not to be deleted until each case's tasks and unlock criteria have a replacement in the canonical model.

## 5. Safe implementation order

### Phase A — Compatibility foundation
1. Add a pure domain module that can be unit-tested without rendering the UI.
2. Add `schemaVersion` for the canonical campaign substate, separate from the existing global `S.v` until a coordinated migration is ready.
3. Add a compatibility adapter that reads current `S.orders`, reservations, staff, incidents and economy without changing their serialized form.
4. Add invariant tests for ticket transitions, duplicate submission, cancellation, remake, pass/collection and feedback.
5. Add a fixture test for an existing version-7 suspend-data record.

### Phase B — One live vertical slice
1. Create a guest order from the existing Dining Room flow.
2. Create canonical order and line IDs while preserving the legacy order representation through the adapter.
3. Route food and beverage lines to separate station tickets referencing the same order.
4. Display the same ticket state in Kitchen and Bar applications.
5. Complete quality → pass → collection → served transitions.
6. Attach guest feedback to the same order and write one evidence event.
7. Verify refresh/resume and old save migration.

### Phase C — KPI and incident integration
1. Add distinct Guest Satisfaction and Inventory Control evidence models.
2. Separate Service Speed from guest satisfaction.
3. Keep language competency analytics outside the restaurant KPI group.
4. Implement one cross-zone incident with a single incident ID and explicit stock/ticket holds.
5. Reconcile the seven-case/eight-mission curriculum boundary before changing final completion logic.

## 6. Red-team acceptance gates for this baseline

- [ ] Existing version-7 learner fixture loads without data loss.
- [ ] Existing Case 1 report and grant state remain intact.
- [ ] Existing Case 2 purchase/receiving data remains intact.
- [ ] Existing Case 3 menu/recipe state remains intact.
- [ ] Existing Case 4 reservations/orders/service data remains intact.
- [ ] Existing safety incidents, corrective actions and audit evidence remain intact.
- [ ] Existing catering/event state remains intact.
- [ ] Existing Case 7 critic/reputation state remains intact.
- [ ] Case 08 final audit content remains accessible until the curriculum decision is implemented.
- [ ] No duplicate order/ticket/feedback is created on retry or resume.
- [ ] No application maintains a private copy of stock, order status or staff assignments.
- [ ] SCORM 1.2 suspend/resume is tested in the target Moodle course, not inferred from static checks.

## 7. Current status

This is a static red-team audit based on the named repository files. No runtime code was changed by this audit. No browser interaction, deployment validation or live Moodle test is claimed.

**Decision:** proceed with a compatibility-first domain layer and vertical slice. Keep the Case 08 curriculum conflict open as a tracked dependency; do not resolve it by deleting or silently renumbering existing content.


## Superseded campaign resolution — 20 December 2026

The earlier recommendation to retain a seven-case campaign was based on the then-current master plan and is superseded by the explicit eight-case campaign decision. Campaign Case 08 is Michelin Celebration & Franchise. The Module 1 Final Safety Audit remains a separate project, with separate state and completion handling. The old audit's statement that runtime Case 08 is Final Safety Audit is historical and must not guide campaign routing. This branch contains an initial implementation; static checks have passed, but browser, learner-state migration and Moodle testing remain open.
