# Dream Restaurant Simulator

An interactive culinary education platform built around the learning concept **«Ресторан мечты: от идеи к реализации»**.

The platform combines culinary theory, professional English, realistic restaurant simulations, multimedia learning resources, assessment, and LMS reporting.

## Product areas

- **Theory & Knowledge** — source-based culinary learning content, diagrams, terminology, and guided screen-by-screen reading.
- **Language Lab** — integrated professional English: vocabulary, grammar, listening, reading, speaking, and writing.
- **Restaurant Simulator** — scenario-based missions covering food safety, kitchen operations, procurement, menu development, service, and problem solving.
- **Progress & Assessment** — formative and summative assessment, project evidence, achievements, and LMS progress reporting.

## Technical direction

- Web-based application.
- SCORM 1.2 as the initial LMS integration target.
- Moodle compatibility.
- Responsive interface.
- Premium visual system: coffee, chocolate, graphite, white, and restrained gold.
- Typography: Montserrat.
- Visual direction: realistic, cinematic, and professional.

## Repository structure

```text
docs/                 Product, architecture, content, and QA documentation
content/              Curated learning content and source maps
public/
  images/             Approved visual assets
  audio/              Approved audio assets
  video/              Video references and permitted media
src/
  app/                Application shell and navigation
  components/         Reusable interface components
  modules/            Learning modules and missions
  language-lab/       Integrated English learning activities
  simulator/          Restaurant simulation mechanics
  scorm/              SCORM 1.2 adapter and LMS communication
  styles/             Design tokens and global styles
tests/                Functional and regression tests
scripts/              Build and validation utilities
```

## Source-material policy

1. Preserve original source files unchanged.
2. Record the origin of each learning text, activity, image, and audio track.
3. Do not silently shorten, rewrite, or replace source content.
4. Split long source texts into sequential screens while preserving the complete text.
5. Mark proposed adaptations separately from source-derived content.
6. Verify media-to-task alignment before publishing an activity.
7. Do not commit copyrighted source books, worksheets, or audio unless the right to redistribute them in this repository has been confirmed. Keep originals in the owner's controlled storage and commit only permitted excerpts, references, metadata, and project-authored assets.

## Development status

Repository foundation only. No source course files or finished application have been imported yet.

See [Project architecture](docs/architecture.md), [Content workflow](docs/content-workflow.md), and [Quality checklist](docs/quality-checklist.md).


## Mission scenarios

Mission scripts are first-class project assets and are maintained in `missions/`, not buried in application code. Each mission has a dedicated folder containing its narrative brief, screen-by-screen script, learning objectives, source map, interactions, answer/feedback rules, visual and audio requirements, assessment criteria, and QA status.

See [Mission design index](missions/README.md) and the [mission specification template](missions/_template/README.md).
