# Case 02 receiving document reconciliation — red-team gap review

**Reviewed:** 2026-12-12  
**Code reviewed on:** `main` at `fdbed6e4cd1f8172be80b25fd580175bc0fa3b3f`  
**Scope:** `simulator/js/operations.js`, `simulator/js/case02-workspace.js`  
**Status:** validation logic improved on main; variance handling and learner-facing evidence remain incomplete.

## What the main-only fix now validates

The current `opsVerifyReceivingDocs()`:

1. Requires an active delivery in the `inspection` state.
2. Requires non-empty purchase order, invoice and delivery-note arrays with equal line counts.
3. Compares normalized product name and unit for each line in the same position.
4. Rejects non-finite or negative quantities.
5. Records invoice and delivery quantity variances per line.
6. Sets `verified` and a reconciliation status of either `matched` or `reconciled_with_variances`.

The Case 02 workspace now routes the verification action through the operations handler rather than setting `documents.verified = true` directly. This is a real improvement over the v2 branch's current legacy handler.

## Remaining gaps

### 1. Variances are stored but not shown in the receiving UI

The operations state records the `variances` array, including ordered, invoiced, delivered and delta values. The receiving UI currently changes the status to a generic **Documents compared** label. It does not render the individual discrepancies or their values. The Case 02 workspace log records only the number of variances.

**Risk:** a learner can receive a success-style confirmation without seeing what is inconsistent.

### 2. Storage is allowed after any verified reconciliation

The storage gate checks `documents.verified`. Since the validator sets this to true even when status is `reconciled_with_variances`, the learner can continue to storage without an explicit variance review, acknowledgement, supplier contact or financial adjustment.

**Risk:** an unresolved invoice or delivery discrepancy can be treated as completed receiving evidence.

### 3. Invoice variance and physical shortage are not the same workflow

The top-up list is built from rejected lots and physical `missingQty`. An invoice quantity discrepancy where the delivered quantity matches the purchase order is recorded in `documents.variances`, but it is not automatically routed to supplier follow-up or finance.

**Risk:** physical stock can be correct while the invoice is wrong, with no operational resolution step.

### 4. Line order is treated as identity

The validator requires the same normalized name/unit key at the same index in all three documents. This prevents accidental cross-line comparison, but equivalent documents with reordered lines are rejected rather than matched by a unique item key.

**Risk:** legitimate document layouts with reordered lines create a false mismatch. If matching is later generalized, duplicate product/unit keys must be handled explicitly to avoid ambiguous reconciliation.

## Required follow-up behavior

1. Render a variance table showing item, unit, ordered quantity, invoiced quantity, delivered quantity, invoice delta and delivery delta.
2. Separate **matched**, **reconciled with variance**, and **blocked** states visually and semantically.
3. Add a required resolution for every variance: corrected document, supplier contact/follow-up, approved adjustment with reason, or unresolved/hold.
4. Keep stock storage blocked while a variance is unresolved. If the scenario intentionally allows storage before financial resolution, require an explicit acknowledgement and preserve a follow-up task in Purchasing/Finance.
5. Route invoice-only differences to Finance/Supplier Communication; route physical shortage/rejection to the replacement-order workflow.
6. If line-order-independent matching is introduced, match by a stable item/specification key and detect duplicates rather than silently pairing ambiguous rows.

## Regression test matrix

- Missing or empty PO, invoice or delivery note.
- Different line counts across the three documents.
- Same products in different line orders.
- Duplicate product/unit lines.
- Product name or unit mismatch.
- Non-finite, negative and zero quantities.
- Exact match across all three documents.
- Invoice quantity differs while delivery quantity matches PO.
- Delivery quantity short while invoice matches PO.
- Invoice and delivery both differ from PO.
- Rejected defective lot plus a quantity discrepancy.
- Verify that no unresolved variance can be hidden by a generic success status or silently bypassed at storage.

## Disposition

Keep the existing validation fix on `main`. Do not copy the legacy handler into v2 as-is. Rebuild the same control in the v2 command/state model, add a visible discrepancy-resolution workflow and automated tests before treating Case 02 receiving as complete.
