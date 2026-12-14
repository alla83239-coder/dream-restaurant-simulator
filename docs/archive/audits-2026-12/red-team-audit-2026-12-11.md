# Red-team audit — Dream Restaurant Simulator
Date: 2026-12-11
Branch: main

## Scope and evidence
Reviewed the public repository tree, root simulator entry point and SCORM manifest, v6 entry point and story layer, mission routing, persistence, Case 1 custom screens, workflow definitions, and the latest GitHub Actions runs. Static code and build configuration were inspected. A live browser end-to-end session and Moodle launch/resume/gradebook test were not available during this audit; those are explicitly not marked as passed.

## Architecture finding — two different applications
The public root URL publishes the full legacy Golden Service Quest application from `simulator/index.html`. The `/v6/` URL publishes a separate, lighter eight-mission reading-and-activity environment. They do not share one runtime or one progress model. The SCORM workflow previously produced only the v6 package, even though the root app also has its own manifest. This could lead to importing the wrong learning experience into Moodle.

**Action taken:** the release workflow now builds two separate packages: the v6 learning environment and the full root Golden Service Quest restaurant simulator. Both are uploaded as distinct workflow artifacts and attached to tagged releases.

## Confirmed defects found and changes made

### P1 — Case 1 grant controls did not react to typing
The grant screen calculated whether all seven answers were complete only during render. Typing into the final required field did not update the Submit button's disabled state. This made a correctly completed form appear unresponsive.

**Fixed:** grant completeness, Submit state and the explanatory note now update on every input.

### P1 — Case 1 route progression skipped task records
The custom Continue handlers moved from budget to grant and from grant to business plan by directly changing the route index. They did not record route task indexes 3 and 4. The learner could move forward, but the route's task history, award and KPI effects could be skipped.

**Fixed:** both transitions now record the matching route task and award the task completion once before moving on.

### P1 — zero available cash was treated as the default budget
The Case 1 budget helper used a truthy fallback. A legitimate balance of zero was interpreted as the default €120,000, potentially allowing an invalid budget allocation.

**Fixed:** zero is now retained as zero; the default is used only when the balance is not a finite number.

### P1 — root SCORM manifest omitted active runtime files
The root manifest did not declare the newer Case 1 stylesheet and runtime modules. A package built from that manifest could omit the budget, grant, business-plan and startup-render modules.

**Fixed:** the root manifest now declares the missing CSS and JavaScript resources. The root package assembly copies the complete simulator tree.

### P1 — v6 did not restore the current lesson screen
The v6 app wrote `cmi.core.lesson_location` as `mission:screen` but did not read it when resuming. A learner could return to the course but not to the exact lesson screen.

**Fixed:** v6 now parses the saved lesson location and restores the screen after the selected mission content is loaded.

### P2 — automated validation was too narrow
The prior workflow checked only a hand-picked subset of legacy JavaScript files and only the v6 manifest. It could pass while an unlisted root module or a root SCORM resource reference was broken.

**Fixed:** CI now syntax-checks every JavaScript file under both application directories and validates both SCORM manifests plus their declared resources. Pull requests touching root app scripts, styles or the root manifest now trigger the same checks.

### P2 — validation initially misidentified shared v6 assets
The v6 source manifest references assets shared from `simulator/assets/`, while the standalone package copies them beside the v6 app. The first expanded validation treated these shared source assets as missing.

**Fixed:** the manifest check now resolves the shared source asset directory correctly. The validation run for commit `2062ab8` completed successfully.

## Remaining risks — not yet cleared

1. **Browser end-to-end:** no real click-through test was possible in the connected browser during this audit. The build and syntax checks do not prove that every button, modal, drag/drop interaction, timer, responsive breakpoint or screen transition works in a browser.
2. **Moodle SCORM runtime:** neither package has been launched in a real Moodle test course in this audit. LMSInitialize, suspend/resume, lesson status, score reporting, exit behavior and suspend-data size must still be verified there.
3. **v6 suspend-data size:** when its JSON payload exceeds the SCORM 1.2 limit, the current fallback drops learner `responses` and `taskAnswers`. That can lose written work or practical activity answers on resume. This needs a bounded/compact data strategy and a long-session test.
4. **Root preview persistence:** the root app saves state to browser `localStorage` as well as SCORM. This can restore stale test data across preview sessions and is not equivalent to a clean test profile. The requested testing policy should be made explicit before changing persistence, to avoid deleting existing learner progress.
5. **Source/content fidelity:** the repository contains separate source maps and mission drafts, but this code audit did not compare every learner-facing paragraph, answer key, audio track and image against all original Culinary Essentials PDFs. Content completeness is not certified by a successful code build.
6. **Two curriculum routes:** root Golden Service Quest and v6 are intentionally different routes. Their labels, mission numbering, completion records and Moodle packages must remain clearly distinguished in deployment and course instructions.

## Current release gate
- Static JavaScript syntax: checked by the expanded workflow.
- SCORM manifest XML and declared resource existence: checked by the expanded workflow.
- v6 mission source/runtime Markdown mirrors: checked by CI.
- SCORM ZIP integrity: checked by the packaging workflow.
- Live browser interaction: pending.
- Moodle launch/resume/gradebook: pending.
- Full source-to-screen and media audit: pending.

A green GitHub Actions run is therefore a static/build pass, not a declaration that the complete learner experience has passed end-to-end QA.


## Follow-up audit — sequential case closure and recruitment leak

A learner reported that, after submitting the Case 1 business plan, the next flow exposed recruitment and selecting a candidate returned the learner to the Case 1 results. The cause was a split between the new route controller and the older Academy chapter checklist: the new Case 1 route correctly ended at the business plan, but the older Case 1 closure checklist still required opening menu, supplier order and all staff positions. That legacy checklist contradicted the revised Case 1 scope and could route the learner into later operations.

**Corrections committed:**
- Replaced all seven Academy closure checklists so they match the ordered route requirements rather than the obsolete legacy Case 1 requirements.
- Removed hiring from Case 1 closure requirements. Case 1 now closes after concept, premises, design/floor plan, start-up budget, grant presentation and business plan (plus its English checkpoint).
- Added an explicit recruitment task to the beginning of Case 4 — Restaurant Opening. Recruitment is now a named, ordered task before reservations and live service.
- Added a Case 4 completion gate requiring all restaurant positions to be filled.
- Added a non-destructive route migration that shifts saved Case 4 task indexes to account for the new recruitment station without resetting completed progress.
- Blocked hiring controls while Case 1 is active.

### Ordered practical route after correction
1. Case 1 — The Foodservice Industry: concept → premises → design → start-up budget → development grant presentation → business plan.
2. Case 2 — The Supply Chain: place supplier order → inspect delivery → accept/reject discrepancies → store stock.
3. Case 3 — Menu & Recipe Development: menu and costing → recipe test/adaptation.
4. Case 4 — Restaurant Opening: recruit team → reservations/guest seating → order taking → kitchen pass → complaint recovery.
5. Case 5 — Emergency Situations: safety and incident response.
6. Case 6 — Catering & Delivery: event brief → catering order and preparation.
7. Case 7 — The Restaurant Critic: final critic assessment.

Static validation and SCORM build for the latest route changes are running. Browser end-to-end and Moodle verification remain pending; do not mark the reported candidate-selection sequence as browser-tested until it is exercised in the deployed preview.
