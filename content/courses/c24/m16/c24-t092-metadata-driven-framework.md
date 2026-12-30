---
id: c24-t092
title: "Metadata-driven framework"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, metadata-driven-framework]
objectives:
  - "'Metadata-driven framework' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t091]
related: [c24-t051, c24-t090]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Metadata-driven framework**

## Short Interview Definition

Project: a metadata-driven framework that ingests many sources (SQL, files, APIs) with full/incremental options, logging, alerts and CI/CD.

## Technical Definition

Master pipeline → per-source child → per-object child with Switch on source_type and load_type; generic datasets/linked services; control, watermark and audit tables; try-catch with Fail; rerun-failed mode; Azure Monitor alerts; Git + ARM deployment with env parameters.

## Detailed Explanation

Explain in interviews with numbers: sources, tables, duration, failure rate, how onboarding time dropped.

## Simple Explanation

A standard assembly line serving all products by settings.

## Why It Matters

Senior-level project story.

## How It Works Internally

1. Master reads active sources.
2. Child per source.
3. Object child: Switch type/load.
4. Log/watermark.
5. Report and fail if errors.

## Visual Explanation

```mermaid
flowchart TB
  M["pl_master"] --> S["pl_source"]
  S --> O["pl_object"]
  O --> SW{"Switch source_type"}
  SW -->|"sql"| SQ["Copy SQL (full/incr)"]
  SW -->|"file"| FI["Copy files (last modified)"]
  SW -->|"api"| AP["Copy REST (pagination)"]
  O --> AU[("Audit / watermark")]
```

## Real-World Example

Onboarding time for new tables dropped from days to minutes.

## Common Mistakes

- Over-generic expressions nobody can read.
- No documentation of control columns.

## Troubleshooting

Use audit to filter failed objects and rerun only them.

## Interview Questions

### Q: Design an enterprise ingestion framework.
> level: Advanced | type: Scenario-based

Master-child, Switch on types, control/watermark/audit tables, try-catch, alerts, CI/CD.

### Q: How to support new source types?
> level: Advanced | type: Scenario-based

New Switch case + child pipeline; control rows.

### Q: How measure success?
> level: Intermediate | type: Definition

Audit metrics: runs, rows, durations, failures.

## Check Your Understanding

<details>
<summary>What decides the branch for an object?</summary>

**Answer:** Switch on source_type/load_type from control table.

</details>

## Practice

1. Write a one-page design for your framework.

## Summary

- Master-child.
- Switch by type.
- Audit-driven reruns.
