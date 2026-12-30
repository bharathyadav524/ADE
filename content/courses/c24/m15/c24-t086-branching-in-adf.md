---
id: c24-t086
title: "Branching in ADF"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, branching-in-adf]
objectives:
  - "'Branching in ADF' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t085]
related: [c24-t085]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Branching in ADF**

## Short Interview Definition

Branching in ADF: each developer works in a feature branch, merges to the collaboration branch via pull request, and publishes from it.

## Technical Definition

Feature branches can be debugged in Studio. Publishing is only allowed from the collaboration branch. adf_publish holds generated ARM templates (legacy manual publish). Hotfix: branch from the deployed commit, fix, deploy, merge back.

## Detailed Explanation

Keep PRs small; avoid two people editing the same pipeline.

## Simple Explanation

Each writer drafts a chapter separately, editor merges them into the book.

## Why It Matters

Team workflow question.

## How It Works Internally

1. Create feature branch.
2. Develop and debug.
3. PR and review.
4. Merge to main.
5. Publish/CI.

## Visual Explanation

```mermaid
gitGraph
  commit id: "main"
  branch feature/orders
  commit id: "add pipeline"
  checkout main
  merge feature/orders
  commit id: "publish"
```

## Real-World Example

Two engineers work in parallel on different pipelines without conflicts.

## Common Mistakes

- Publishing from feature branch (not allowed).
- Long-lived branches with conflicts.

## Troubleshooting

JSON merge conflicts → resolve in repo, re-open in Studio, validate all.

## Interview Questions

### Q: Branching strategy for ADF?
> level: Intermediate | type: Scenario-based

Feature branches → PR → main → publish/CI.

### Q: What is adf_publish?
> level: Intermediate | type: Definition

Branch with generated ARM templates.

### Q: Hotfix process?
> level: Advanced | type: Scenario-based

Branch from deployed version, fix, deploy, merge back.

## Check Your Understanding

<details>
<summary>Where can you publish from?</summary>

**Answer:** Collaboration branch.

</details>

## Practice

1. Create feature branch, PR, merge.

## Summary

- Feature branches.
- PR to main.
- Publish from main.
