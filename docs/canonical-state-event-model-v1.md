# Golden Service Quest — canonical state and event model v1
**Branch:** architecture-v2-red-team  
**Status:** Technical design baseline; not yet implemented in runtime  
**Date:** 2026-12-12  
**Parent design:** [Approved Architecture v2](approved-architecture-v2.md)

## 1. Purpose

Define the shared data contract for the first end-to-end operational slice. All desktop applications must read and update the same campaign state. This document is a design contract, not evidence that the current application already implements it.

The first vertical slice is:

**Dining Room → one guest order → split food/bar tickets → Kitchen and Bar → quality checks → pass/handoff → waiter delivery → guest feedback → dashboard/KPI evidence.**

## 2. Canonical identifiers

Use stable, unique IDs for all persisted entities. IDs must not be derived from array position, visible labels or display order.

| Entity | ID pattern example | Notes |
|---|---|---|
| Campaign | `cmp_...` | One learner's restaurant campaign |
| Case | `case_01` … `case_07` | Seven campaign phases |
| Module mission | `m1_mission_01` … `m1_mission_08` | Eight missions within Module 1; not eight extra campaign cases |
| Character/person | `person_mara`, `person_luca`, etc. | Stable cast IDs; display names from canonical cast |
| Guest | `guest_...` | Guest identity/preferences, if retained |
| Reservation | `res_...` | Party, arrival, table assignment |
| Table | `table_...` | Stable floor-plan entity |
| Order | `ord_...` | One guest-facing order |
| Order line | `line_...` | One dish or beverage line |
| Station ticket | `ticket_...` | One routed production ticket |
| Ingredient lot | `lot_...` | Traceable stock batch |
| Incident | `incident_...` | Persistent incident and response record |
| Event | `evt_...` | Append-only domain event |
| Evidence | `evidence_...` | Learner action or assessment evidence |

Generate IDs once at entity creation. Repeated clicks must not create duplicate orders, tickets, payments or feedback.

## 3. Campaign state envelope

The root state is versioned and serializable:

```json
{
  "schemaVersion": 1,
  "campaignId": "cmp_example",
  "revision": 0,
  "activeCaseId": "case_01",
  "unlockedCaseIds": ["case_01"],
  "restaurant": {},
  "people": {},
  "guests": {},
  "premises": {},
  "equipment": {},
  "menu": {},
  "recipes": {},
  "suppliers": {},
  "inventoryLots": {},
  "reservations": {},
  "tables": {},
  "orders": {},
  "stationTickets": {},
  "incidents": {},
  "finance": {},
  "kpiSnapshots": [],
  "evidence": [],
  "eventLog": []
}
```

All entity collections are keyed by stable ID. A UI view may sort/filter data but must never become the authoritative store. Derived values (for example, open ticket count, available stock or current KPI) should be computed from canonical records or explicitly versioned snapshots, not independently edited in multiple apps.

### Persistence rules

- One state store/service owns reads, writes, validation and serialization.
- Every successful command increments `revision` exactly once and appends its resulting event(s).
- Commands validate against the current state before mutation.
- Invalid commands return a visible, actionable validation result and do not partially mutate state.
- Save after every meaningful state transition, not only at case completion.
- Resume restores the same campaign and active work; it must not reset orders or create duplicate events.
- Use schema migrations when `schemaVersion` changes. Preserve unknown fields where safe; never silently discard learner data.
- Browser localStorage/sessionStorage are not the persistence mechanism. For SCORM 1.2, serialize a compact, versioned state into LMS suspend data and test against the actual LMS implementation and its data-size constraints. If the state exceeds the supported payload, use a deliberate compact/resume strategy; do not silently truncate.
- During development, test state migration and resume with saved fixtures as well as a fresh campaign.

## 4. Core entity contracts

### 4.1 Order

An order is the guest-facing commercial record. It contains:
- `id`, `campaignId`, `reservationId?`, `tableId?`, `guestId?`;
- `guestDisplayName` and optional avatar key;
- `partySize`, `createdAt`, `requestedFor?`, `priority`;
- `status`: `draft | submitted | in_progress | ready_for_service | partially_served | served | cancelled | closed`;
- `lines[]`, `notes`, `allergyAlerts[]`, `dietaryRequirements[]`;
- `serverPersonId`, `paymentStatus`, `feedbackIds[]`.

Each line contains `id`, `itemId`, `itemNameSnapshot`, `category` (`food | beverage`), `quantity`, `modifiers[]`, `allergenSnapshot[]`, `dietarySnapshot[]`, `guestNote?`, `status`, and `ticketId?`.

Snapshots preserve what the guest ordered even if the menu or recipe is later edited. Allergy/dietary data must be visible at every relevant handoff; it must not be buried in a free-text note.

### 4.2 Station ticket

A ticket is a routed work item, not a second order. It references the parent order and one or more order lines.

Fields: `id`, `orderId`, `lineIds[]`, `stationType` (`kitchen | bar`), `stationId`, `assignedPersonId?`, `receivedAt`, `dueAt?`, `priority`, `status`, `statusHistory[]`, `safetyFlags[]`, `qualityCheck`, `handoff`, `incidentIds[]`.

Food and beverage lines may be routed to separate tickets while retaining the same parent order, guest, table, server and order number. Do not duplicate the guest order to achieve separate work queues.

### 4.3 Ticket state machine

Normal path:

`received → acknowledged → assigned → mise_en_place → in_preparation → quality_check → at_pass → collected → served`

Permitted exception states:
- `on_hold` — paused with reason and owner; may resume to the prior valid state.
- `remake_required` — failed quality check; create a linked remake attempt and retain the original audit trail.
- `cancelled` — cancelled with actor, timestamp and reason.
- `blocked` — cannot proceed because of missing stock, equipment, safety hold or unresolved modifier; must include a blocker code and owner.

Do not allow arbitrary state jumps. A ticket cannot be `served` before it has passed quality control, reached `at_pass`, and been collected/handed off. The state machine must validate transitions in the shared domain layer, not merely disable buttons in the UI.

### 4.4 Reservation and table

Reservation fields: party name, party size, arrival window, guest preferences, special requests, status, assigned table and arrival/check-in timestamps.

Table fields: capacity, zone, coordinates/shape on the floor plan, current status (`available | reserved | seated | ordering | dining | awaiting_payment | clearing | unavailable`), active order IDs and assigned server. Table status is derived from reservation/service events and must not conflict with active orders.

### 4.5 Guest feedback

Feedback is attached to the order and optionally to its reservation/table. It includes rating, comment, submitted time, channel, categories (food, beverage, service, atmosphere, value), and any recovery request. Store raw guest feedback separately from calculated KPI effects so later rubric changes do not rewrite what the guest said.

### 4.6 Incident

Incident fields: category, severity, trigger, description, evidence references, affected entity IDs, affected application/zone IDs, opened/owned/closed timestamps, owner, actions, decisions, consequences, verification and status. An incident may affect multiple zones. Closing it requires a recorded resolution and verification when the scenario defines one.

## 5. Domain events

Events describe completed state changes. Suggested event types for the vertical slice:

- `reservation.created`, `reservation.checked_in`, `table.seated`
- `order.created`, `order.submitted`, `order.modified`, `order.cancelled`
- `ticket.created`, `ticket.acknowledged`, `ticket.assigned`
- `ticket.mise_en_place_started`, `ticket.preparation_started`
- `ticket.quality_passed`, `ticket.quality_failed`
- `ticket.sent_to_pass`, `ticket.collected`, `ticket.served`
- `ticket.held`, `ticket.unblocked`, `ticket.remake_created`
- `payment.recorded`, `order.closed`, `feedback.submitted`
- `incident.opened`, `incident.action_recorded`, `incident.resolved`
- `kpi.snapshot_created`

Each event contains:

```json
{
  "id": "evt_example",
  "type": "ticket.quality_passed",
  "campaignId": "cmp_example",
  "aggregateType": "ticket",
  "aggregateId": "ticket_example",
  "occurredAt": "ISO-8601 timestamp",
  "actorPersonId": "person_example",
  "caseId": "case_04",
  "correlationId": "ord_example",
  "causationId": "evt_previous",
  "payload": {},
  "schemaVersion": 1
}
```

The `correlationId` ties all events for one guest order together. `causationId` identifies the event/command that caused this transition. Events are append-only for audit; corrections are compensating events, not destructive edits to history.

## 6. Commands and invariants

The UI dispatches named commands to the shared domain layer. It does not directly edit arbitrary nested objects.

| Command | Preconditions | State effect |
|---|---|---|
| `submitOrder` | Table/guest context valid; lines available; required modifiers confirmed | Creates one order and routes lines to station tickets |
| `modifyOrderLine` | Order not closed; line not irreversibly served; actor permitted | Updates line and synchronizes affected ticket; records reason |
| `cancelOrderLine` | Line cancellable; reason supplied | Cancels line and updates ticket/order state without deleting history |
| `assignTicket` | Ticket active; person qualified/available for scenario | Assigns owner and station |
| `advanceTicket` | Requested transition valid; preconditions satisfied | Advances exactly one valid state |
| `recordQualityCheck` | Ticket at quality-check stage; criteria available | Records pass/fail and evidence |
| `collectTicket` | Ticket at pass; waiter/collector assigned | Records handoff |
| `markServed` | Ticket collected; table/order relationship valid | Marks line served and recomputes parent order status |
| `submitFeedback` | Order/table has a valid service outcome | Appends feedback and recalculates relevant KPI evidence |
| `openIncident` | Trigger/evidence present | Creates incident and applies defined holds/alerts |
| `resolveIncident` | Corrective action and required verification recorded | Closes incident; releases only the holds it owns |

### Hard invariants

1. One guest order is the source of truth; kitchen and bar tickets reference it.
2. Ticket line quantities across station tickets cannot exceed the submitted order line quantity.
3. No allergy alert can be removed by a generic edit; a guest clarification is a new attributed event.
4. A safety hold blocks affected stock/tickets from production/service until an authorized release event.
5. Quality failure cannot be converted to pass without a new recorded check.
6. Remakes retain the original attempt and link to it; no hidden overwrite.
7. A cancelled line cannot later be served or charged.
8. An order cannot close while required lines remain unserved, unless a documented cancellation/partial-service policy permits closure.
9. Payment amount is derived from order lines, prices and explicit adjustments; UI display totals are not trusted as authoritative.
10. Guest feedback is immutable once submitted; corrections are separate records.
11. Every state transition records actor, timestamp and case context.
12. Refresh/resume must not duplicate commands or events. Commands need idempotency keys for retry-prone actions.

## 7. KPI calculation boundaries

The eight KPI categories are distinct. Store raw evidence separately from KPI values.

- **Guest Satisfaction:** submitted guest ratings, feedback themes and recorded recovery outcomes.
- **Food Quality:** quality-check outcomes, remake frequency and recipe/presentation evidence.
- **Food Safety:** completed controls, unresolved safety holds, incident severity and verified corrective actions. Unsafe service is a hard failure, not a speed/revenue trade-off.
- **Service Speed:** elapsed time between defined order/ticket milestones, segmented by station and service phase.
- **Team Performance:** task ownership/completion, handoff quality, shift coverage and training evidence.
- **Inventory Control:** stock accuracy, receiving discrepancies, waste and traceability/rotation evidence.
- **Financial Health:** revenue, ingredient/portion costs, purchasing commitments, labour and operating cash evidence.
- **Restaurant Reputation:** review/critic evidence, complaint recovery and sustained guest feedback.

Do not invent KPI weights, thresholds or real-world benchmarks in this technical contract. Define them in a separately reviewed scoring specification, identify which values are source-derived versus simulation assumptions, and expose the evidence behind every score.

## 8. Cross-zone event propagation

Example: a refrigeration incident affects multiple systems.

1. `incident.opened` references the affected equipment and storage location.
2. Inventory marks only affected lots as `quarantined` or `safety_hold` according to the scenario's verified rule; unaffected lots remain available.
3. Kitchen recalculates availability for recipes using held lots and blocks affected tickets.
4. Purchasing receives a replenishment/urgent supplier task.
5. Dining Room sees only the affected menu items as unavailable and can communicate alternatives.
6. Finance records approved replacement cost/waste once, not once per application.
7. Guest Relations records any affected guest communication/recovery.
8. Dashboard reflects the incident and changed KPI evidence.
9. Resolution requires documented corrective action and verification before affected stock/equipment is released.

The same incident ID must appear in all affected applications. Do not create separate unrelated incidents per zone.

## 9. Case and mission identity

The campaign has **seven cases**. Module 1 currently has **eight safety missions** in its own learning sequence. These are nested instructional missions/assets, not eight additional restaurant-life cases. Keep IDs and navigation labels distinct:

- Campaign progression: `case_01` … `case_07`.
- Module 1 safety missions: `m1_mission_01` … `m1_mission_08`.

Do not infer that the eight Module 1 missions replace the seven-case campaign, and do not delete or merge them to make the counts match. Their placement and unlock rules must be defined by the approved curriculum map.

## 10. Vertical-slice acceptance tests

The first implementation is not accepted until all tests below pass in a real browser build:

1. Seat a guest at a table; table state updates and persists after refresh.
2. Submit an order with at least one food and one beverage line; one order is created.
3. Food and beverage lines route to separate station tickets that share the same parent order ID, guest, table and server.
4. Allergy/dietary alerts appear on the order, relevant ticket, assignment view, quality check and handoff view.
5. Duplicate submit/retry with the same idempotency key does not create another order or tickets.
6. Kitchen and Bar can independently assign staff and progress valid ticket states.
7. An invalid state jump is rejected by the domain layer even if invoked outside the UI.
8. Failed quality check blocks pass/service and creates a linked remake or corrective path.
9. Passing quality check allows pass; only collection allows served status.
10. Dining Room can see live progress without manually copying ticket status.
11. A delay/hold is visible to the responsible roles and the dashboard.
12. A cancellation or modifier change propagates correctly and leaves an audit event.
13. Feedback attaches to the correct order and updates evidence once.
14. Payment and order close reconcile to the same order lines; no duplicate charge on retry.
15. Refresh and SCORM resume restore the same state and event history without duplicates.
16. A cross-zone incident appears in all affected apps under one incident ID and does not release held stock prematurely.
17. Keyboard operation and visible focus are available for ticket actions; drag/drop has a non-drag alternative.
18. Browser console has no uncaught errors; automated checks cover all state transitions and invariants.

## 11. Implementation sequence

1. Add unit tests for the pure domain state machine and invariants.
2. Implement the versioned campaign store and migration/resume adapter.
3. Build the Dining Room order composer and order submission command.
4. Implement routing to Kitchen and Bar tickets.
5. Implement role queues and ticket state transitions.
6. Add quality check, pass, collection and served transitions.
7. Add guest feedback, payment and dashboard evidence.
8. Add one cross-zone incident and verify holds/propagation.
9. Run browser regression and SCORM suspend/resume tests.
10. Only then expand the same shared contracts into other case workflows.

**Current implementation status:** none of the contracts in this document should be described as implemented until the corresponding runtime code and acceptance tests exist and pass.


## Campaign identifier correction — 20 December 2026

Campaign case identifiers are `case_01` through `case_08`. `case_07` is Full Restaurant Operation & Critical Review; `case_08` is Michelin Celebration & Franchise. Module 1 safety missions retain their separate identifiers `m1_mission_01` through `m1_mission_08`; Final Safety Audit is not campaign `case_08`.

Case 08 evidence objects should cover event brief/guest count, menu and standardized-recipe references, equipment and room plan, staffing and work schedule, production tickets/pass checks, incident records/corrective actions, event revenue/costs, franchise workstreams and pilot go/no-go decision. Persist these as additive, versioned state; do not overwrite or discard legacy learner state.
