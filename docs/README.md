# Documentation index — Dream Restaurant Simulator

This index separates the approved product architecture, curriculum/source records, implementation notes and historical material. It is an entry point; it does not replace the source documents.

## Current approved product baseline

1. [Approved architecture v2](approved-architecture-v2.md) — controlling product and seven-case architecture (12 December 2026). Use this when older design drafts conflict.
2. [Canonical state and event model v1](canonical-state-event-model-v1.md) — shared campaign state, commands, events, ticket lifecycle, persistence and invariants.
3. [Runtime v2 red-team baseline](runtime-v2-red-team-baseline.md) — legacy-runtime risks, compatibility constraints and migration checks.
4. [Case 02 supply-chain implementation notes](case-02-supply-chain-red-team-implementation.md) — implementation work that must be reconciled with the canonical state/event contract.

## Curriculum and source provenance

- [Seven-case source map](seven-case-source-map.md) — case-by-case source titles, outcomes, practical sequences and scope boundaries.
- [Seven-case curriculum source map](seven-case-curriculum-source-map.md) — module-level archive index, not proof of transcription or case-level assignment.
- [Seven-case source-map reconciliation](seven-case-source-map-reconciliation-2026-12-12.md) — approved case-name alignment, corrected scope conflict and unresolved source-allocation register.
- [Main-only procurement fixes review](main-only-procurement-fixes-review-2026-12-12.md) — three functional changes on `main` that must be preserved when integrating PR #1.
- [Case 02 document-reconciliation gap review](case-02-document-reconciliation-gap-review-2026-12-12.md) — residual receiving-variance risks and regression requirements.
- [Culinary Essentials source reconciliation](culinary-essentials-source-reconciliation-2026-12-01.md) — source inspection and reconciliation record.
- [Source reconciliation audit](source-reconciliation-audit-2026-12-01.md) — source coverage and open gaps.
- [Content workflow](content-workflow.md) — authoring and provenance workflow.
- [Quality checklist](quality-checklist.md) — release and content QA criteria.

## Module 1 — eight safety missions

The eight Module 1 safety missions are a separate curriculum sequence, not the seven-case restaurant campaign. Preserve their numbering and source coverage.

- [Module 1 master blueprint](module-1-master-blueprint.md) — mission sequence and detailed source coverage.
- [Mission coherence matrix](module-1-mission-coherence-matrix.md) — progression, task allocation, anti-duplication rules and verification gates.
- [Module 1 preliminary map](module-1-preliminary-map.md) — earlier planning draft; retain as an audit trail until its decisions are reconciled.
- [Mission design standard](mission-design-standard.md) — mission authoring requirements.
- The root `/missions/` directory is the current source of truth: its README explicitly declares this, records the 2026-11-29 approval, and lists all eight mission folders and statuses. Earlier drafts from `/docs/missions/` have been preserved in [the November 2026 mission-drafts archive](archive/mission-drafts-2026-11/README.md); they are historical only.

## Historical and superseded design records

These files remain useful as decision history, but they must not override architecture v2:

- [Archived architecture drafts](archive/architecture-drafts-2026-12/README.md) — early architecture and 1 December simulation design, retained for context only.
- [Archived audit snapshots](archive/audits-2026-12/README.md) — dated recovery, integration and red-team records, not current specifications.
- [Legacy Language Lab recovery review](language-lab-legacy-recovery-review-2026-12-12.md) — review of nine unique commits on the old branch and reusable UX requirements for a future v2 rebuild.
- The five-character `restaurant-story-canon.md` exists only on the old Language Lab recovery branch; it is not part of the current v2 baseline.

Historical records are preserved under `docs/archive/`. They must not override v2; consult them only for traceability or recovery.

## Repository cleanup rules

1. Never delete source materials, mission specifications, media, SCORM files, or working runtime code based on filenames alone.
2. Treat architecture v2 as the controlling product baseline; preserve source maps and module-specific mission records as distinct evidence layers.
3. Keep the seven-case campaign distinct from the eight Module 1 safety missions and preserve Case 08/capstone references.
4. Keep old branches as read-only recovery references until unique code and content have been reviewed.
5. Every move or deletion requires a dependency/reference check and a recorded reason.
6. Runtime and SCORM changes require regression, package-resource and browser checks; static CI alone is not a live Moodle test.

See [Repository cleanup red-team report](repository-cleanup-audit-2026-12-12.md) for the current classification and next actions.
