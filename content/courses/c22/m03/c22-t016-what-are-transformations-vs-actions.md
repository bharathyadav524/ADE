---
id: c22-t016
title: "What are transformations vs actions?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, what-are-transformations-vs-actions]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t015]
related: [c22-t017]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**What are transformations vs actions?**

## Short Interview Definition

Transformations create new RDDs or DataFrames and plans; actions request results or side effects and trigger computation.

## Technical Definition

Transformations create new RDDs or DataFrames and plans; actions request results or side effects and trigger computation.

## Detailed Textbook Explanation

Transformations create new RDDs or DataFrames and plans; actions request results or side effects and trigger computation.

**Worked situation:** filter and select are transformations; count and collect are actions.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: filter and select are transformations; count and collect are actions.

## Why It Matters

Transformations create new RDDs or DataFrames and plans; actions request results or side effects and trigger computation. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** Transformations create new RDDs or DataFrames and plans; actions request results or side effects and trigger computation.
3. **Execution:** filter and select are transformations; count and collect are actions.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Comparison Table

| Type | Examples | Execution |
| --- | --- | --- |
| Transformation | select, filter, groupBy | Builds plan |
| Action | count, collect, write | Triggers execution |

## Visual Explanation

This diagram shows how **What are transformations vs actions?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  T1["read"] --> T2["filter (narrow)"] --> T3["select (narrow)"]
  T3 --> SH["groupBy (wide -> shuffle)"]
  SH --> A["count() ACTION triggers job"]
  subgraph ST1["Stage 1"]
    T1
    T2
    T3
  end
  subgraph ST2["Stage 2"]
    SH
  end
```

## Real-World Example

filter and select are transformations; count and collect are actions.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: What are transformations vs actions?
> level: Basic | type: Definition

Transformations create new RDDs or DataFrames and plans; actions request results or side effects and trigger computation.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

filter and select are transformations; count and collect are actions.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind what are transformations vs actions?</summary>

**Answer:** Transformations create new RDDs or DataFrames and plans; actions request results or side effects and trigger computation. **Example:** filter and select are transformations; count and collect are actions.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- Transformations create new RDDs or DataFrames and plans; actions request results or side effects and trigger computation.
- filter and select are transformations; count and collect are actions.
