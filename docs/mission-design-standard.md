# Mission design standard

Every mission must have a complete, version-controlled scenario specification before implementation begins.

## Required sections

1. **Mission identity** — ID, title, module, version, status, owner/reviewer.
2. **Learning purpose** — learning outcomes and prerequisite knowledge.
3. **Source traceability** — exact source filename, page/section/exercise/audio track; identify source-derived content versus project-authored additions.
4. **Narrative setup** — location, time, situation, characters, context, and learner role.
5. **Mission brief** — what the learner is asked to achieve.
6. **Screen sequence** — each screen's title, complete learner-facing text, visual direction, controls, and Continue condition.
7. **Interactions** — mechanics, draggable items, hotspots, floor-plan actions, decision points, accepted responses, and state changes.
8. **Feedback** — response for correct, partially correct, and incorrect attempts; do not reveal answers before learner action.
9. **Assessment** — scoring, attempts, completion criteria, evidence, and rubric where relevant.
10. **Assets** — required images, diagrams, audio, video, captions, attribution, and rights status.
11. **Accessibility and UX** — keyboard behavior, contrast, responsive behavior, audio controls, and screen fit.
12. **SCORM mapping** — completion, score, suspend/resume needs, and LMS data mapping.
13. **QA test cases** — expected behavior and edge cases.
14. **Change log** — what changed, why, and which source or decision supports the change.

## Mission status values

- Draft
- Source review
- Content approved
- Interaction design approved
- In development
- QA
- Approved
- Released

A mission must not move to implementation until its source mapping and learner-facing content have been reviewed. A mission must not be marked Released until the relevant QA checks pass.

## Naming

Use stable IDs such as `M1-M02` (Module 1, Mission 2). Store the approved Module 1 mission source files under the root `missions/` directory, in one numbered folder per mission. Maintain the mission index at `missions/README.md`. The older proposal files formerly stored in `docs/missions/` are retained in `docs/archive/mission-drafts-2026-11/` for historical reference only.

## Content integrity

Do not replace source activities with generic game mechanics. Mechanics must support the learning objective and retain the source task's intent. Any narrative framing or additional scenario material must be explicitly labeled as project-authored.
