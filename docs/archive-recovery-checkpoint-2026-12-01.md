# Archive recovery checkpoint — 2026-12-01

## Baseline
The user-designated archive `Golden_Service_Quest_LanguageLab_INTEGRATED_FIXED_2026-11-08.zip` remains the functional reference for the pre-v6 Golden Service Quest application. Its root app files map to the repository's `simulator/` directory.

## Verified comparison
- Archive contains 343 files: 122 PDF source documents, 159 JPG images, 2 PNG sheets, 19 MP3 files, 25 JS files, 7 CSS files, 3 HTML files, and supporting manifests/reports.
- Archive `js/state.js` and repository `simulator/js/state.js` were confirmed identical in the previous audit. Preserve the repository copy; do not replace it.
- Archive `js/case-routing.js`: 32,187 characters; repository `simulator/js/case-routing.js`: 30,966 characters before the seven-case counter correction. Both expose the same core route function set. Repository route table contains Cases 1–7.
- Archive `js/operations.js`: 99,261 characters; repository `simulator/js/operations.js`: 94,907 characters. Both contain the key operational workspaces and function families: shift management, guest calls, receiving/stock decisions/storage, top-ups, order control, regional menu adaptation, incident/challenge handling, guest feedback, and cooking timer controls.
- The archive route file's visible case counter incorrectly displayed `/ 06`; fixed in repository commit `4b96b4ae5d4d90732875e2b36da452518912b0dd` to `/ 07`. Verified by fetching the committed file.
- The archive's five key JS files (`case-routing.js`, `operations.js`, `state.js`, `language-labs-expanded.js`, `dream-restaurant-case1.js`) pass `node --check`.

## Recovery decision
Do not wholesale overwrite repository files with archive copies. The repository has later edits and bug-fix layers not proven to exist in the archive. The current evidence shows that the operational workspaces already exist in both versions; the remaining task is a semantic, function-by-function diff to isolate the archive-only behavior and merge only compatible changes.

## Protected paths
- Keep `simulator/v6/` separate; do not replace it with the legacy application.
- Preserve repository `simulator/js/state.js`.
- Preserve current persistence/SCORM code unless a specific regression is demonstrated.
- Do not claim browser end-to-end or Moodle launch/resume/grade testing from static checks.

## Next technical pass
1. Compare function bodies in `case-routing.js` and `operations.js`, not only file sizes.
2. Prioritize receiving/storage lifecycle, regional adaptation persistence, order feedback/closure, and shift/incident lifecycle.
3. Merge only isolated, compatible deltas; run syntax checks and repository workflows after each change.
4. Then inspect the actual hosted app and SCORM package behavior.
