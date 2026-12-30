---
id: c24-t042
title: "What is Switch?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-switch]
objectives:
  - "'What is Switch?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t041]
related: [c24-t041]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is Switch?**

## Short Interview Definition

Switch runs one set of activities based on matching a value to cases, with a default case.

## Technical Definition

`on` expression returns a string; `cases` with `value` and `activities`; `defaultActivities` when nothing matches. Values compare as strings.

## Detailed Explanation

Replace nested Ifs when choosing by source type, file type or region.

## Simple Explanation

A lift: press a floor number and it goes to that floor only.

## Why It Matters

Shows clean branching design.

## How It Works Internally

1. Evaluate on expression.
2. Match case value.
3. Run that case's activities (or default).

## Visual Explanation

```mermaid
flowchart LR
  S{"Switch on file_type"} -->|"csv"| C["Copy CSV"]
  S -->|"json"| J["Copy JSON"]
  S -->|"default"| D["Fail: unknown type"]
```

## Real-World Example

One ingestion pipeline handles CSV, JSON and Parquet by Switch on control table column.

## Platform Syntax Reference

```json
"on": "@toLower(item().file_type)",
"cases": [ { "value": "csv", "activities": [] }, { "value": "json", "activities": [] } ]
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Case mismatch ('CSV' vs 'csv').
- Empty default case hiding unknown values.

## Troubleshooting

Always ending in default → print the on value; normalize with toLower/trim.

## Interview Questions

### Q: What is Switch?
> level: Basic | type: Definition

Runs activities for the case matching an expression value.

### Q: Why use default?
> level: Intermediate | type: Scenario-based

Catch unknown values, e.g., fail with clear message.

### Q: Switch vs If?
> level: Basic | type: Comparison

Switch for many values, If for true/false.

## Check Your Understanding

<details>
<summary>What type is compared?</summary>

**Answer:** String values.

</details>

## Practice

1. Switch on file_type with Fail in default.

## Summary

- Many cases + default.
- String compare.
- Normalize values.
