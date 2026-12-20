# Restaurant Operations Runtime — prototype specification

**Status:** implementation prototype; isolated headless-browser smoke test passed; full application and Moodle QA pending.

## Included desktop applications
- Management Dashboard
- Dining Room
- Kitchen
- Bar
- Inventory
- Incident Centre

The desktop is opened from the campaign board and returns to the campaign without changing the campaign route. Apps share one in-memory restaurant record, persisted to browser local storage. When a SCORM 1.2 API is initialized, the runtime also attempts to persist the operations object in `cmi.suspend_data`. The LMS payload is bounded; if it exceeds the safe size guard, the browser-local copy remains the fallback.

## Ticket model
Dining Room creates one ticket. Kitchen and Bar read the same ticket and render only their own station lines. Each line has an independent lifecycle:

`received → acknowledged → assigned → mise_en_place → in_preparation → quality_check → at_pass → collected → served`

A line may be cancelled. Production lines advance independently; one station cannot mark another station's line complete. A line cannot be served until it has passed quality check and has been collected from the pass.

## Stock and waste
Sample stock is deducted when a line enters mise en place. A cancellation after stock deduction records the item in the waste ledger; it does not put prepared food back into available stock. These quantities are demonstration data, not a calibrated recipe inventory or purchasing ledger.

## Allergen training gate
A guest milk-allergy declaration creates a prominent order hold. Quality check and service are blocked until the manager records an allergen verification. Verification is refused while any active order line explicitly declares milk. The exercise requires the learner to cancel or replace that line and then verify the remaining recipe and cross-contact controls. This prototype does not replace a site's allergen matrix, supplier specifications, recipe validation or local food-safety procedures.

## Incident Centre
Two explicit training incidents can be triggered:
- Supplier delivery discrepancy: delivery note quantity differs from receiving count; assigned to Luca Ferraro; affects Purchasing, Inventory and Menu.
- Cold-storage equipment failure: temperature alarm requires product isolation and assessment; assigned to Sara Haddad; affects Kitchen, Inventory and Food Safety.

Each incident records evidence, affected systems, responsible role, response and recovery notes. Choosing to ignore or merely document leaves the incident unresolved.

## Validation completed\n- JavaScript parser check passed for the existing safety runtime, campaign shell, Case 1 learning module and operations runtime.\n- A local headless Chromium smoke test loaded the actual branch scripts in a minimal host page and exercised the Dining Room → Kitchen/Bar flow.\n- Verified declared-allergy hold, cancellation of the milk-containing line, manager verification, independent station-line progression through service, remake availability and persistence after page reload.\n- No JavaScript page errors were reported during that smoke test. The test did not connect to Moodle or validate the complete production page/assets.\n\n## Known limitations
- Training prototype, not a live POS or certified food-safety tool.
- Sample stock is not linked to standardized recipes, yields, units of measure, supplier orders, invoices or real receiving records.
- No full remake workflow yet; cancelled production is recorded as waste when stock has been consumed.
- No station staffing/assignment scheduler, prep timing, expeditor queue, table map, reservation book or guest payment flow.
- Finance, food cost, labour cost, cash flow and KPI causality are not yet integrated.
- Incident triggers and consequences are a small authored sample, not the complete eight-case incident system.
- Browser, mobile, accessibility, persistence-reload and Moodle/SCORM runtime QA remain pending.
