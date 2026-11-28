# Quality assurance checklist

## Content fidelity
- [ ] Every screen has an exact source reference or is labeled as project-authored.
- [ ] All required source text is present; no silent omissions or paraphrasing.
- [ ] Page/slide/track references are verified.
- [ ] Scanned/image-only sources are not treated as empty.
- [ ] Uncertain OCR and source ambiguities are flagged.
- [ ] Listening tasks match the exact audio.
- [ ] Answer keys and feedback are checked against the source.

## Interface and navigation
- [ ] Only one primary Continue button appears on a sequential screen.
- [ ] Continue works and respects required interactions.
- [ ] Progress indicator updates correctly.
- [ ] No dead, duplicated, or misleading buttons.
- [ ] No autoplay.
- [ ] Audio player is visible before answer options.
- [ ] Answer options use a vertical or 2×2 layout.
- [ ] Text and controls fit at desktop and mobile breakpoints.
- [ ] Contrast and focus states are readable.

## Simulation
- [ ] Floor plan is interactive where required.
- [ ] Drag-and-drop has clear drop targets and feedback.
- [ ] Mission state and unlock sequence work.
- [ ] Scoring is deterministic and tested.
- [ ] Visual assets match the scenario and remain stylistically consistent.

## SCORM 1.2
- [ ] Package manifest is valid.
- [ ] LMS API is detected safely.
- [ ] Initialize/commit/finish lifecycle is tested.
- [ ] Completion and score mapping are documented.
- [ ] Preview mode does not persist browser progress during testing.
- [ ] Moodle launch and reporting are tested.

## Release gate
A module is not considered complete until all applicable checks above pass. A successful build alone is not evidence that the learning experience works.
