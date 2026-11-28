# Project architecture

## 1. Product concept

**Dream Restaurant Simulator** is a guided, scenario-based culinary learning environment. Learners move through connected learning spaces rather than separate disconnected tools.

## 2. Learning spaces

### Theory & Knowledge
- Full source-based learning texts.
- Images, diagrams, process maps, and terminology.
- Sequential screens for long content.
- A single clear Continue action per screen.
- Progress indicator showing position within the learning sequence.

### Language Lab
- Vocabulary and pronunciation.
- Grammar Reference in culinary and hospitality contexts.
- Listening and reading comprehension.
- Speaking and writing tasks.
- Audio player placed before related response options.
- No autoplay.
- Tasks must be checked against the exact audio or reading source they assess.

### Restaurant Simulator
- Scenario-based missions and role-play.
- Interactive kitchen and restaurant floor plans.
- Drag-and-drop and decision mechanics where pedagogically justified.
- Realistic kitchen, service, equipment, and character imagery.
- Mission outcomes tied to learning objectives.

### Progress & Assessment
- Knowledge checks and practical evidence.
- Project submissions and rubrics.
- Learner progress and completion status.
- SCORM 1.2 reporting to an LMS.

## 3. Proposed application layers

- **Presentation layer:** responsive application shell, screen navigation, reusable components.
- **Learning-content layer:** structured lessons, source references, screen sequences, activities, answer keys, and feedback.
- **Simulation layer:** mission state, scenario rules, scoring, unlock conditions, and interactive floor plans.
- **Language layer:** listening/reading assets, vocabulary, grammar, and communication tasks.
- **Assessment layer:** attempts, rubric criteria, completion rules, and feedback.
- **SCORM adapter:** LMSInitialize, LMSGetValue, LMSSetValue, LMSCommit, LMSFinish, error handling, and completion/score mapping.
- **Asset layer:** approved images, audio, video references, captions, and attribution metadata.

## 4. SCORM 1.2 design requirements

The SCORM adapter must:
- detect the LMS API object safely;
- initialize and finish the session correctly;
- read learner identity and prior lesson status where available;
- write lesson status and score only according to documented assessment rules;
- commit changes at appropriate checkpoints;
- handle unavailable LMS API without crashing preview mode;
- keep preview/testing behavior distinct from LMS persistence.

Do not assume every LMS supports identical launch or navigation behavior. Validate the exported package in the target Moodle environment.

## 5. Navigation and interaction rules

- One primary Continue button per sequential learning screen.
- Continue is disabled until required interactions on that screen are complete.
- No duplicate navigation controls.
- Progress bar reflects actual screen/mission progress.
- Avoid long scrolling pages when content can be divided into meaningful screens.
- Answer options are vertical or arranged in a 2×2 grid, never compressed into a long horizontal row.
- All controls must have implemented behavior and keyboard-accessible states.
- No automatic audio playback.

## 6. Visual system

- Palette: coffee with milk, chocolate, graphite/black, white, restrained gold.
- Typography: Montserrat.
- Visual direction: photorealistic and cinematic, not cartoon-like.
- Maintain consistent character and environment art across missions.
- Ensure readable contrast, responsive layout, and visible controls at common viewport sizes.

## 7. Proposed source-code organization

See the top-level directory structure in the repository README. Module content should be data-driven where possible, with source attribution stored alongside each content item.
