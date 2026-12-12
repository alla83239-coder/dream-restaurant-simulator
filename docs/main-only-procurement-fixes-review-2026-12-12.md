# Main-only procurement and runtime fixes — red-team review

**Reviewed:** 2026-12-12  
**Main head:** `fdbed6e4cd1f8172be80b25fd580175bc0fa3b3f`  
**Merge base with v2 branch:** `976dd446bdeaf63303e954bd154af7e42dd678bf`  
**Main-only commits:** 5 (3 functional fixes plus the duplicate-document add/remove pair)

## Findings

The comparison between `main` and `architecture-v2-red-team` shows that main has five commits not present on the v2 branch, while the v2 branch has 23 commits not present on main. The duplicate architecture document added to main was subsequently removed; that add/remove pair is historical cleanup only.

Three main-only commits contain functional fixes that must be preserved:

| Commit | File | Change | Red-team assessment |
|---|---|---|---|
| `db868f6` | `simulator/index.html` | Replaces literal backslash-n text between stylesheet and script tags with real line breaks | Corrects malformed HTML source. Main now has separate, valid link/script elements. The v2 branch copy still contains the literal `\n` text. |
| `0e9f162` | `simulator/js/operations.js` | Validates receiving document reconciliation | Important data-integrity control. Requires a live inspection state, non-empty PO/invoice/delivery-note arrays with matching line counts, matching product/unit identity and order, finite non-negative quantities, and records quantity variances before marking documents verified. |
| `1c4a597` | `simulator/js/case02-workspace.js` | Routes the Case 02 document-verification action through the validated operations handler | Important control-flow fix. The main version delegates to `ops-docs-verify` and logs the recorded variance count. The v2 branch still directly sets `documents.verified = true` in the Case 02 handler, bypassing validation. |

## Merge and preservation assessment

- PR #1 changes seven files: the v2 architecture, state/event model, runtime baseline, domain module, domain tests, README and validation workflow.
- None of PR #1's changed paths overlap the three main-only functional-fix paths.
- Therefore, merging PR #1 into main should preserve the three main-only fixes automatically, provided the PR's file set remains unchanged and no later commit modifies those paths.
- The fixes are **not** present on `architecture-v2-red-team` or this documentation cleanup branch. Any future development directly on the v2 branch that touches receiving or Case 02 must first bring these changes forward or reimplement their validated behavior against the new state/event contract.
- Do not cherry-pick the entire main branch or force-update either branch merely to resolve the divergence. The divergence is understood and the changes are isolated.

## CI evidence

- `db868f6`: SCORM package build completed successfully; GitHub Pages preview build and deploy completed successfully.
- `0e9f162`: SCORM package build completed successfully; v6 validation workflow completed successfully. The v6 validation steps included JavaScript syntax checks, SCORM manifest/resource validation, mission content checks and source/runtime copy parity.
- The later `1c4a597` commit has no separately associated workflow run in the queried push-event records.
- Current main head `fdbed6e`: SCORM package assembly and upload completed successfully. This confirms packaging, not a live Moodle launch or full interactive browser test.

## Final disposition

**Preserve main's three functional fixes. Do not copy or revert them.** PR #1 does not currently overwrite those paths, so the existing main-side changes should survive integration. Before any new Case 02 development on the v2 branch, port the validated document-reconciliation behavior through the canonical v2 command/state contract and add regression tests for mismatched documents, missing lines, invalid quantities and recorded variances.
