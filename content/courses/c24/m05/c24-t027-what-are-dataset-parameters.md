---
id: c24-t027
title: "What are dataset parameters?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-are-dataset-parameters]
objectives:
  - "'What are dataset parameters?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t026]
related: [c24-t008, c24-t026]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What are dataset parameters?**

## Short Interview Definition

Dataset parameters make one dataset reusable by letting the caller pass values such as folder, file name or table name.

## Technical Definition

Defined in the dataset's `parameters` and used in typeProperties with `@dataset().name`. Activities supply values when they reference the dataset, usually from pipeline parameters or `item()`.

## Detailed Explanation

Flow: pipeline parameter → activity dataset reference → `@dataset().x` inside dataset. Without dataset parameters, you need one dataset per table/file.

## Simple Explanation

A blank envelope template: each time you send a letter you write a different address on it.

## Why It Matters

Key to metadata-driven design.

## How It Works Internally

1. Add parameters in the dataset.
2. Use @dataset().param in path/table.
3. In the activity, fill the values.
4. ADF resolves the path at runtime.

## Visual Explanation

Concept map for **What are dataset parameters?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Parameters & Variables"] --> T(["What are dataset parameters?"])
  T --> D["What it is<br/>Defined in the dataset's<br/>parameters and used in<br/>typeProperties with<br/>@dataset().name."]
  T --> W["Why it matters<br/>Key to metadata-driven design."]
  D --> E["Real example<br/>One ds_sql_table dataset serves<br/>all 200 tables in a ForEach."]
  D --> M["Watch out<br/>Using @pipeline() inside a dataset<br/>(not allowed, use @dataset())."]
```

## Real-World Example

One `ds_sql_table` dataset serves all 200 tables in a ForEach.

## Platform Syntax Reference

```json
"inputs": [ { "referenceName": "ds_sql_table", "type": "DatasetReference",
   "parameters": { "schema": "@item().schema_name", "table": "@item().table_name" } } ]
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Using @pipeline() inside a dataset (not allowed; use @dataset()).
- Leaving an imported fixed schema on generic datasets.

## Troubleshooting

Path errors → open the activity input JSON in Monitor and check the resolved dataset parameter values.

## Interview Questions

### Q: What is a dataset parameter?
> level: Basic | type: Definition

A value passed into a dataset at runtime and read with @dataset().name.

### Q: Can a dataset read pipeline parameters directly?
> level: Intermediate | type: Definition

No; the activity must pass them into dataset parameters.

### Q: How do you copy 50 tables with one dataset?
> level: Intermediate | type: Scenario-based

Parameterize schema/table and pass values from ForEach item().

## Check Your Understanding

<details>
<summary>Which expression reads a dataset parameter?</summary>

**Answer:** @dataset().paramName

</details>

## Practice

1. Parameterize an ADLS Parquet dataset with folder and file.

## Summary

- @dataset().x inside dataset.
- Caller passes values.
- One dataset, many objects.
