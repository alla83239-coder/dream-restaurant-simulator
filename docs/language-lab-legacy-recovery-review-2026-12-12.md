# Legacy Language Lab branch — red-team recovery review

**Reviewed:** 2026-12-12  
**Reference branch:** `fix/premium-language-lab-2026-11`  
**Reference head:** `55521c69d09129921be5b925b88d4e9cb1cde256`  
**Merge base:** `fbc16ed985d82053b21e23367c76afea97bc7368`  
**Unique commits reviewed:** 9  
**Decision:** retain the branch as a read-only recovery source; do not merge or cherry-pick the branch wholesale.

## Summary

The nine unique commits are concentrated in two areas:

1. Earlier story/case alignment, including a five-founder narrative and older role/case ownership.
2. Case 01 Language Lab UX improvements: vocabulary flashcards, section navigation, shorter grammar/listening screens, viewport fitting and a high-contrast theme.

The story and ownership changes conflict with approved architecture v2, which defines six recurring characters and a different seven-case ownership model. The Language Lab improvements contain reusable interaction ideas, but their implementation is coupled to the legacy global `S` state, `S.academy` routing, old `handleAction` delegation and the legacy case view IDs. They are not safe to cherry-pick directly into the v2 architecture.

## Review of the nine unique commits

| Commit | Main change | Red-team decision |
|---|---|---|
| `55521c6` | Changes the old academy/start screen story text and version label; also causes substantial line-ending churn in `index.html` and `academy.js` | Do not port. The five-friend story conflicts with v2; line-ending churn adds noise. |
| `7ba733b` | Aligns the old runtime to five founders, changes owner/role/case assignments, story copy, images and case routing | Do not port as written. Five-character ownership and several case responsibilities are superseded by v2. Retain the branch only as historical recovery evidence. |
| `afee8a4` | Updates the QA report for compact Language Lab sub-screens | Documentation-only evidence; useful as a record, not executable functionality. |
| `e5937af` | Adds CSS fitting grammar, listening and video panels into a constrained viewport | Reusable UX intent. Rebuild against the current design system and responsive acceptance tests; do not copy the legacy selectors wholesale. |
| `a118f07` | Splits grammar and listening into smaller screens, adds sequential actions, optional video and back/review paths | Strong interaction pattern to preserve in the new Language Lab specification. Current implementation is coupled to legacy tab state and action handlers. |
| `5306dfe` | Records Language Lab validation in the QA report | Historical QA note only. It does not prove a live browser or Moodle test. |
| `a18350e` | Edits learner-facing Language Lab labels and content references | Content change requires source/audio reconciliation before reuse; do not assume copy accuracy from the commit message. |
| `8583974` | Adds premium dark/high-contrast styles, Montserrat and fixed-layout rules | Visual intent is broadly compatible with the project's palette, but global `!important` rules and legacy selectors should not be imported. Translate design tokens and responsive rules instead. |
| `ee0f47d` | Adds topic-filtered vocabulary flashcards, flashcard navigation, reveal/save-for-review actions, matching mode and sequential tab navigation; removes browser speech-synthesis action | Highest-value interaction reference. Rebuild as a self-contained feature against the approved state/event contract; validate keyboard/touch use, progress persistence and content provenance. |

## Reusable feature requirements (port by specification, not by cherry-pick)

1. **Vocabulary flashcards:** category filters, card count, previous/next, contextual example, reveal/hide translation and save-for-review list.
2. **Vocabulary practice modes:** switch between flashcards and matching; keep matching as a separate task with its own progress and feedback.
3. **Sequential learning screens:** one primary Continue/Back action; grammar reference and grammar practice are separate screens; long listening tasks are divided into manageable steps.
4. **Optional media:** video remains optional and does not block completion of required language outcomes.
5. **Responsive viewport behavior:** content panels fit the available desktop/mobile viewport without clipping or hidden controls; no fixed-height assumptions that break smaller screens.
6. **Accessible interaction:** drag-and-drop must have a select-and-place alternative; navigation and flashcards must be keyboard operable.
7. **State integrity:** review words, active category, active card, current sub-screen and completion evidence must use the canonical versioned learner/campaign state, not the legacy global object.

## Risks and open verification

- The old Language Lab script is 753 lines; the v2 branch copy is 700 lines. They differ in both behavior and content, not merely styling.
- The old implementation references the five-friend story and old Case 01 copy. Do not copy the entire file.
- The old branch's CSS contains many broad overrides. Porting it as a block risks visual regressions in the desktop shell.
- The old QA report describes source and screen review, but no current v2 browser walkthrough or Moodle SCORM launch was established by this review.
- Before implementation, map every proposed vocabulary/grammar/listening/video activity to the exact approved EXCELLENT! source page, audio track or video. Do not inherit old activity labels where source evidence is not verified.

## Final disposition

**Keep the branch. Do not merge it.** Add the seven reusable requirements above to the Language Lab implementation backlog for the v2 build. Reimplement only after the canonical learning-content schema, state contract and screen navigation are in place.
