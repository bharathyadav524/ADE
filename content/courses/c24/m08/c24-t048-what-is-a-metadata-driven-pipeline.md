---
id: c24-t048
title: "What is a metadata-driven pipeline?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-a-metadata-driven-pipeline]
objectives:
  - "'What is a metadata-driven pipeline?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t047]
related: [c24-t049, c24-t050, c24-t051]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is a metadata-driven pipeline?**

## Short Interview Definition

A metadata-driven pipeline reads what to load (tables, paths, load type) from a control table and uses one generic pipeline for all objects.

## Technical Definition

Pattern: Lookup control table → ForEach → parameterized Copy (generic datasets) → log results → update watermark. Adding a new table means inserting a row, not building a pipeline.

## Detailed Explanation

Benefits: fewer objects, consistent logging, easy onboarding. Costs: more complex expressions and testing; good naming and audit tables are essential.

## Simple Explanation

A delivery boy with one list: he follows the list instead of having a separate plan for each house.

## Why It Matters

Most-asked ADF design question for experienced roles.

## How It Works Internally

1. Store config rows.
2. Lookup active rows.
3. Loop and pass row values.
4. Generic activities run.
5. Log and update control data.

## Visual Explanation

Concept map for **What is a metadata-driven pipeline?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Metadata-Driven Pipelines"] --> T(["What is a metadata-driven<br/>pipeline?"])
  T --> D["What it is<br/>Pattern: Lookup control table →<br/>ForEach → parameterized Copy<br/>(generic datasets) → log results →<br/>update watermark."]
  T --> W["Why it matters<br/>Most-asked ADF design question for<br/>experienced roles."]
  D --> E["Real example<br/>Onboarding 30 new tables took one<br/>SQL insert instead of 30<br/>pipelines."]
  D --> M["Watch out<br/>No audit logging."]
```

## Real-World Example

Onboarding 30 new tables took one SQL insert instead of 30 pipelines.

## Common Mistakes

- No audit logging.
- Control table without active flag/priority.

## Troubleshooting

One table fails repeatedly → check its control row values (names, query, path).

## Interview Questions

### Q: What is a metadata-driven pipeline?
> level: Intermediate | type: Definition

A generic pipeline that reads object configs from a control table and loops over them.

### Q: Benefits?
> level: Intermediate | type: Definition

Fewer pipelines, easy onboarding, consistent logging.

### Q: How do you add a new table?
> level: Basic | type: Scenario-based

Insert a row into the control table.

## Check Your Understanding

<details>
<summary>Which activity reads the control table?</summary>

**Answer:** Lookup.

</details>

## Practice

1. Design a control table for 3 tables.

## Summary

- Config drives pipeline.
- Lookup + ForEach + generic Copy.
- Log everything.
