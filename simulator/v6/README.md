# Dream Restaurant Simulator · v6

This folder contains the v6 learning environment. It is separate from the legacy Golden Service Quest application in `simulator/`.

## Preview

Serve this folder over HTTP (do not open `index.html` with `file://`, because mission text is loaded with `fetch()`):

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` from this folder.

## SCORM 1.2

The package is assembled by the GitHub Actions workflow `.github/workflows/scorm-release.yml` when a tag beginning with `v6` is pushed. It copies this application and `simulator/assets/` into one standalone package, adjusts the image path for the package root, validates the ZIP, and attaches it to a GitHub Release.

The runtime communicates with an LMS through the SCORM 1.2 API and stores learner state in `cmi.suspend_data`. It does not use browser local or session storage.

## Content structure

All mission text is loaded from `content/`. Keep the source mission files in sync with `missions/` when editing content. The parser recognizes Screen headings, numbered headings, and Stage headings. A mission must not be marked complete until its final screen is reached; interactive checkpoints may add their own completion gates.

## Current implementation boundary

The eight mission routes and source text files are present. Mission-specific interactive mechanics are implemented only where an interaction has been explicitly authored and mapped to a reliable source. Do not convert editorial notes or source-era safety instructions into current operational advice without review. Mission 01 is currently an orientation shell, and some source scripts are explicitly marked as drafts; these require content approval before the course can be considered instructionally complete.
