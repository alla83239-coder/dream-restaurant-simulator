# Repository cleanup — red-team audit

**Date:** 2026-12-12  
**Audit branch:** `repository-cleanup-audit`  
**Audit basis:** `architecture-v2-red-team` at `9c7b14ed3f26dd5a6aa45e6a485985a9ec5e067b`  
**Disposition:** documentation index and audit added; historical drafts and superseded architecture/audit documents moved into `docs/archive/` with byte-for-byte preservation. No approved root mission, runtime, media or SCORM files were deleted or moved.

## Executive finding

The repository is not simply full of disposable duplicates. It contains several distinct evidence layers and some genuine conflicts:

- an approved desktop-first product architecture v2;
- a versioned state/event contract and legacy-runtime migration baseline;
- two different seven-case source maps with different levels of detail;
- the separate eight-mission Module 1 safety curriculum;
- older narrative and architecture drafts that conflict with v2;
- an older feature branch containing unique but stale code and narrative.

A destructive cleanup now would risk losing source traceability, mission content, SCORM compatibility or useful implementation work. The safe action is to establish a clear index and classify files before moving anything.

## Controlling baseline

| Artifact | Finding | Action |
|---|---|---|
| `docs/approved-architecture-v2.md` | Approved product architecture dated 12 December; explicitly supersedes conflicting earlier design assumptions | **Canonical.** Do not duplicate or replace with another architecture document. |
| `docs/canonical-state-event-model-v1.md` | Defines shared state, validated commands, event log, ticket lifecycle and persistence constraints | **Canonical technical contract.** |
| `docs/runtime-v2-red-team-baseline.md` | Records legacy runtime and migration risks | **Canonical migration baseline.** |
| `docs/case-02-supply-chain-red-team-implementation.md` | Case-specific implementation record | Keep; reconcile against state/event contract before integration. |

Architecture v2 defines the seven campaign cases as: (1) Restaurant Idea & Business Plan; (2) Purchasing & Supply Chain; (3) Menu & Recipe Development; (4) Restaurant Opening & First Service; (5) Safety, Quality & Emergency Response; (6) Catering, Events & Delivery; (7) Full Restaurant Operation & Critical Review. The six character roles and 12 desktop applications are defined in the same document. Do not substitute case numbering or character ownership from older drafts.

## File classification

### A. Keep as active source records

- `docs/seven-case-source-map.md` — detailed case/source titles, outcomes, practical sequences and boundaries. It aligns with the seven-case focus in v2 and is not redundant with the curriculum index.
- `docs/seven-case-curriculum-source-map.md` — a higher-level archive-index mapping across CE modules. It explicitly says the map is planning-level and not proof of transcription. Keep as a separate source index; reconcile any case-name drift during a later content pass.
- `docs/module-1-master-blueprint.md` — detailed eight-mission safety curriculum.
- `docs/module-1-mission-coherence-matrix.md` — progression and source-task allocation across the eight missions.
- `docs/module-1-preliminary-map.md` — earlier planning state. Keep until its remaining decisions are reconciled with the master blueprint and matrix.
- `docs/culinary-essentials-source-reconciliation-2026-12-01.md` and `docs/source-reconciliation-audit-2026-12-01.md` — source evidence and outstanding gaps; do not treat as architecture.
- `docs/content-workflow.md`, `docs/mission-design-standard.md`, `docs/quality-checklist.md` — process/QA documents.
- `missions/` — current canonical Module 1 mission source. Its README explicitly calls the directory the source of truth, records user approval dated 2026-11-29, and lists all eight mission folders. It contains complete screen-level material, including the 772-line Mission 08 scenario.
- `docs/missions/` — its README and two early drafts (M1-M01 and M1-M08) were copied byte-for-byte to `docs/archive/mission-drafts-2026-11/`. The older M01 draft was 89 lines versus the approved root M01's six-screen learner-facing text; the M08 draft was 111 lines versus the root Mission 08's separate 109-line project brief plus 772-line screen-by-screen script. The old location had one inbound reference in `docs/mission-design-standard.md`; that standard has now been updated to point to root `missions/`. The three former files were then removed from `docs/missions/` in this cleanup branch. No source content was discarded.

### B. Preserved in archive

- `docs/architecture.md`, `docs/simulation-architecture.md` and the earlier user-supplied seven-case production curriculum proposal were preserved under `docs/archive/architecture-drafts-2026-12/`. A repository-wide document and code-reference check found no inbound links to the old paths. The current index points to the archive and identifies architecture v2 as controlling.
- The three dated `archive-*.md` snapshots and `red-team-audit-2026-12-11.md` were preserved under `docs/archive/audits-2026-12/`; no inbound references to their old paths were found.
- The five-character `restaurant-story-canon.md` is not present on the current v2 branch; it remains on the older Language Lab recovery branch and is not imported into the current docs.

### C. Old feature branch — reviewed, retain as read-only

Branch `fix/premium-language-lab-2026-11` has 9 unique commits relative to merge base `fbc16ed985d82053b21e23367c76afea97bc7368` and is 201 commits behind current `main`. All nine unique commits have now been reviewed and classified in [the Language Lab recovery review](language-lab-legacy-recovery-review-2026-12-12.md).

The five-founder story, role ownership and case mapping conflict with the approved v2 canon and are not reusable. The flashcard categories, matching mode, sequential learning screens and viewport-fitting intent are useful requirements, but the code is coupled to legacy `S` state, routing and action handlers. Preserve the branch as a read-only recovery source; rebuild selected behavior against the v2 state/event contract. Do not merge or cherry-pick the branch wholesale.

## Main / PR coordination risk

PR #1 (`architecture-v2-red-team`) remains the active v2 architecture workstream and is separate from `main`. Three main-only functional fixes have now been reviewed and recorded in [the main-only procurement fixes review](main-only-procurement-fixes-review-2026-12-12.md): the HTML newline fix and the receiving-document validation/Case 02 routing fix. PR #1's current seven changed paths do not overlap these three paths, so merging PR #1 into main should preserve them. They are not yet present on the v2 branch; any future Case 02 work there must port their validated behavior through the canonical v2 state/event contract. Do not force-push or merge blindly. The accidental duplicate architecture file previously added to main has been removed.

## High-priority cleanup findings

1. **Mission path duplication:** resolved in this branch. The approved root `missions/` remains canonical; the three stale `docs/missions/` files are preserved under `docs/archive/mission-drafts-2026-11/`, and the only inbound path reference was updated.
2. **Documentation authority:** resolved for the two superseded architecture drafts and four dated audit snapshots. Their contents remain preserved in the archive; no old-path inbound references were found.
3. **Seven-case source-map drift:** case headings now use v2 names; the module-index Case 1 scope was corrected. Four source-allocation discrepancies remain explicitly registered. The accessible `CulinaryStudyGuides.pdf` confirms supplementary coverage for management, facilities, marketing, standards, equipment, cost control and cooking techniques, but does not settle exact six-module/case ownership. The source-map reconciliation also flags the risk of leaving production, baking and pastry without explicit case subtracks.
4. **Legacy branch recovery:** completed. Nine unique commits reviewed; high-value UX patterns are documented for a future v2 rebuild. No legacy code was cherry-picked.
5. **Runtime cleanup is blocked:** old JS modules, duplicate state stores, persistence adapters, CSS and assets must remain until dependency graph, SCORM manifests, runtime loading order and migration/regression coverage are established.
6. **Case 02 receiving:** main has a stronger document validator, but variance details are not surfaced and unresolved discrepancies can still pass the storage gate. See `case-02-document-reconciliation-gap-review-2026-12-12.md`; rebuild this control against the v2 state contract with explicit resolution and tests.

## Safe cleanup sequence

1. **Completed:** archive copies verified byte-for-byte; active documentation links checked (20 links, no broken targets); old paths removed from the cleanup branch. Root mission set and source materials preserved.
2. **Partially completed:** align case titles and Case 1 scope with v2; four source-allocation discrepancies remain open pending inspection of the original PDFs.
3. **Completed:** main-only procurement/receiving fixes reviewed. PR #1 currently does not overlap those paths; preserve the fixes and port their behavior before future v2 Case 02 work.
4. Convert the recovered Language Lab UX requirements into a v2 implementation plan; do not port legacy state/routing code.
5. Keep runtime modules, assets and SCORM manifests until dependency and migration tests prove safe replacements.
6. Run syntax checks, tests, SCORM manifest/resource validation, GitHub Pages/browser checks and, separately, a real Moodle launch/regression test.

## Verification limits

This pass inspected GitHub repository metadata and selected document/code contents. It did not run the application in a browser, execute the simulator tests locally, validate a live Moodle launch, or prove that every old file is unused. Therefore no runtime or SCORM file is approved for deletion in this audit.
