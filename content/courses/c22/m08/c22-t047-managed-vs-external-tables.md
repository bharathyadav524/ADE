---
id: c22-t047
title: "Managed vs external tables"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, managed-vs-external-tables]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t046]
related: [c22-t048]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Managed vs external tables**

## Short Interview Definition

Managed tables have data lifecycle managed by the catalog/engine, whereas external tables reference data at user-controlled locations; drop behavior varies by catalog and format.

## Technical Definition

Managed tables have data lifecycle managed by the catalog/engine, whereas external tables reference data at user-controlled locations; drop behavior varies by catalog and format.

## Detailed Textbook Explanation

Managed tables have data lifecycle managed by the catalog/engine, whereas external tables reference data at user-controlled locations; drop behavior varies by catalog and format.

**Worked situation:** Dropping an external table usually removes metadata without deleting underlying files.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: Dropping an external table usually removes metadata without deleting underlying files.

## Why It Matters

Managed tables have data lifecycle managed by the catalog/engine, whereas external tables reference data at user-controlled locations; drop behavior varies by catalog and format. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** Managed tables have data lifecycle managed by the catalog/engine, whereas external tables reference data at user-controlled locations; drop behavior varies by catalog and format.
3. **Execution:** Dropping an external table usually removes metadata without deleting underlying files.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Comparison Table

| Table | Data lifecycle |
| --- | --- |
| Managed | Catalog/engine manages data |
| External | User controls data location |

## Visual Explanation

Concept map for **Managed vs external tables**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Apache Spark & PySpark<br/>module: Spark SQL"] --> T(["Managed vs external tables"])
  T --> A["Managed"]
  T --> B["external tables"]
  T --> D["What it is<br/>Managed tables have data lifecycle<br/>managed by the catalog/engine,<br/>whereas external tables reference<br/>data at ..."]
  T --> W["Why it matters<br/>Managed tables have data lifecycle<br/>managed by the catalog/engine,<br/>whereas external tables reference<br/>..."]
  D --> E["Real example<br/>Dropping an external table usually<br/>removes metadata without deleting<br/>underlying files."]
  D --> M["Watch out<br/>Assuming every transformation<br/>executes immediately instead of<br/>being lazy."]
```

## Real-World Example

Dropping an external table usually removes metadata without deleting underlying files.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: Managed vs external tables
> level: Basic | type: Definition

Managed tables have data lifecycle managed by the catalog/engine, whereas external tables reference data at user-controlled locations; drop behavior varies by catalog and format.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

Dropping an external table usually removes metadata without deleting underlying files.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind managed vs external tables?</summary>

**Answer:** Managed tables have data lifecycle managed by the catalog/engine, whereas external tables reference data at user-controlled locations; drop behavior varies by catalog and format. **Example:** Dropping an external table usually removes metadata without deleting underlying files.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- Managed tables have data lifecycle managed by the catalog/engine, whereas external tables reference data at user-controlled locations; drop behavior varies by catalog and format.
- Dropping an external table usually removes metadata without deleting underlying files.
