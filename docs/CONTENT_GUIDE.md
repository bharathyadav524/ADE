# Content Guide: writing lessons for BharathYadav

This guide explains how to add and update courses, modules and lessons without touching the UI code.

## 1. The structure

```
Track → Course → Module → Topic (= one lesson)
```

- The **syllabus** lives in `content/syllabus/`:
  - `tracks.json` lists the 6 tracks and the course IDs in each track (in order).
  - `c01.json` … `c40.json` hold each course: title, level, description, technologies, prerequisite courses and modules with their topics.
- **Lessons** live in `content/courses/<courseId>/m<NN>/<lessonId>-<slug>.md`.
- A topic with **no lesson file** is shown as **Planned**.

### Stable IDs: never reuse or renumber

| Thing | Format | Example |
|---|---|---|
| Course | `cNN` | `c12` |
| Module | `cNN-mNN` | `c12-m01` |
| Topic / lesson | `cNN-tNNN` | `c12-t004` |

Progress, bookmarks, notes and links are saved against these IDs. If you rename a topic title, keep its ID. If you add a topic in the middle of a course, give it the **next unused number** in that course (for example `c12-t168`) and place it where it belongs in the module's `topics` list. The order in the list controls the order on the site, not the number.

## 2. Create a lesson

```bash
npm run new-lesson -- c01-t002
```

This creates `content/courses/c01/m01/c01-t002-what-is-hardware.md` with a draft template.

## 3. Frontmatter reference

```yaml
---
id: c01-t002                 # required, must exist in the syllabus
title: "What is Hardware?"   # optional; a warning appears if it differs from the syllabus
status: published            # planned | draft | review | published
sample: false                # true only for demo lessons (shows a "Sample lesson" badge)
difficulty: Beginner         # Beginner | Intermediate | Advanced
version: 1.0.0               # semantic version, required
updated: 2026-12-08          # YYYY-MM-DD, required
readingTime: 8               # optional, minutes (calculated automatically if omitted)
tags: [hardware, cpu]        # used by search
objectives: [ ... ]          # shown in the right panel
prerequisites: [c01-t001]    # lesson IDs (validated)
related: [c01-t003]          # lesson IDs (validated)
glossary:                    # "Important definitions" + Glossary page
  - term: CPU
    definition: The processor that executes instructions.
changelog:
  - version: 1.0.0
    date: 2026-12-08
    note: First published version.
---
```

### Publication status

| Status | Shown as | Use when |
|---|---|---|
| `planned` | Planned (no content shown) | Usually you just don't create the file |
| `draft` | Draft banner | Content is being written |
| `review` | In-review banner | Content is complete and being checked |
| `published` | Normal lesson | Content is final and accurate |

Only `published` lessons count as normal content. Draft and review lessons are visible but clearly labelled.

## 4. Lesson sections

Write each section as a `## ` heading. Use only the sections the topic needs. **Never leave an empty heading** (the build fails if a section is empty).

These titles are recognised and styled (Interview Mode uses them):

| # | Heading | Shown in Interview Mode |
|---|---|---|
| 1 | `## Interview Question` | ✓ |
| 2 | `## Technical Definition` | ✓ |
| 3 | `## Simple Explanation` | |
| 4 | `## Why It Matters` | |
| 5 | `## How It Works Internally` | |
| 6 | `## Components` | |
| 7 | `## Architecture` | |
| 8 | `## Visual Explanation` | |
| 9 | `## Real-World Example` | |
| 10 | `## Types` | |
| 11 | `## Comparisons` | ✓ |
| 12 | `## Mathematical Explanation` | |
| 13 | `## Practical Implementation` | |
| 14 | `## Expected Output` | |
| 15 | `## Common Mistakes` | |
| 16 | `## Troubleshooting` | ✓ |
| 17 | `## Interview Questions` | ✓ (answers hidden) |
| 18 | `## Practice` | |
| 19 | `## Related Topics` | |
| 20 | `## Summary` | ✓ |

A published lesson needs at least 3 sections.

## 5. Interview questions

Inside `## Interview Questions`, write each question like this:

```markdown
### Q: Why is a shuffle expensive?
> level: Intermediate | type: Internal working | exp: 1–2 years

The answer in normal Markdown (lists, code and tables are allowed).
```

| Field | Allowed values |
|---|---|
| `level` | Basic, Intermediate, Advanced, Follow-up |
| `type` | Definition, Conceptual, Comparison, Internal working, Coding, Architecture, Troubleshooting, Scenario-based, Production engineering |
| `exp` | Fresher, 1–2 years, 3–4 years, 4+ years |

Choose `exp` by the depth of knowledge actually needed, not randomly. These questions automatically appear in the **Interview workspace**, search and the interview PDF.

## 6. Rich content

**Code:** use fenced blocks with a language. You get highlighting and a copy button. Supported: `python`, `pyspark`, `sql`, `bash`, `yaml`, `json`, `javascript`, `typescript`, `powershell`. Use `text` for program output (shown with a light "Output" style). **Only show output you have actually run.**

**Math (KaTeX):** use `$...$` inline and `$$ ... $$` on their own lines for display math. Avoid a bare `$` for money; write "USD 5" instead.

**Mermaid diagrams:** use a fenced block with the language `mermaid`. Prefer top-to-bottom (`flowchart TB`) for long pipelines so the text stays readable.

**Inline SVG diagrams:** put an SVG inside `<figure class="diagram" role="img" aria-label="...">` with **no blank lines inside**. Use these classes so the diagram works in light and dark mode:
`dg-box`, `dg-accent` (pink), `dg-soft` (yellow), `dg-title`, `dg-sub`, `dg-label`, `dg-line`, `dg-thick`, `dg-yellow`, `dg-dash`, `dg-axis`, and `dg-arrowhead` (for marker paths). Give each `<marker>` a unique id per lesson. See `c01-t001` and `c22-t018` for examples.

**Callouts:**

```markdown
> [!TIP]
> Text of the tip.
```

Types: `NOTE`, `TIP`, `WARNING`, `IMPORTANT`, `EXAMPLE`.

**Expandable deep dives:**

```html
<details><summary>Deep dive: how the CPU pipeline works</summary>

Markdown content here.

</details>
```

**Tables:** standard Markdown tables. They scroll horizontally on mobile.

## 7. Versioning workflow

When you change a published lesson:

1. Bump `version` (patch `1.0.1` for fixes, minor `1.1.0` for new sections, major `2.0.0` for a rewrite).
2. Update `updated`.
3. Add a `changelog` entry with a one-line note.

What happens automatically:

- Learners who completed an older version see **"Updated since you completed it"** with your changelog note.
- Downloads are generated from the current content, so PDFs always match the website.
- Links, progress and bookmarks keep working because the lesson ID does not change.

## 8. Adding or changing a course or module

- **New module:** add an object to `modules` in `cNN.json` with id `cNN-mNN` (next unused number), a title and topics.
- **New course:** create `content/syllabus/c41.json` (copy the shape of an existing file) and add `"c41"` to the right track in `tracks.json`.
- `syllabusStatus` can be `drafted`, `proposed` or `approved`. Set it to `approved` once you approve the course syllabus.
- Run `npm run validate`. It reports duplicate IDs, wrong prefixes, missing files, unknown prerequisites, broken lesson links, bad versions or dates, empty sections and invalid interview metadata.

## 9. Quality checklist before setting `status: published`

- [ ] The definition is technically accurate and interview-ready.
- [ ] The simple explanation defines every new term before using it.
- [ ] Steps in "How it works" follow a logical order.
- [ ] The visual matches the explanation (no generic diagram).
- [ ] Code was run, and the output shown is the real output.
- [ ] Product-specific facts (Azure, Databricks, etc.) were checked against current documentation.
- [ ] Interview questions have correct level, type and experience.
- [ ] `npm run validate` passes.
