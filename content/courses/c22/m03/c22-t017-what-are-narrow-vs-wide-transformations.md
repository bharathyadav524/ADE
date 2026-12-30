---
id: c22-t017
title: "What are narrow vs wide transformations?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, what-are-narrow-vs-wide-transformations]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t016]
related: [c22-t018]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**What are narrow vs wide transformations?**

## Short Interview Definition

A narrow transformation lets each output partition depend on a limited number of input partitions, while a wide transformation requires data redistribution across partitions.

## Technical Definition

A narrow transformation lets each output partition depend on a limited number of input partitions, while a wide transformation requires data redistribution across partitions.

## Detailed Textbook Explanation

A narrow transformation lets each output partition depend on a limited number of input partitions, while a wide transformation requires data redistribution across partitions.

**Worked situation:** filter is narrow; groupByKey generally causes a shuffle.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: filter is narrow; groupByKey generally causes a shuffle.

## Why It Matters

A narrow transformation lets each output partition depend on a limited number of input partitions, while a wide transformation requires data redistribution across partitions. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** A narrow transformation lets each output partition depend on a limited number of input partitions, while a wide transformation requires data redistribution across partitions.
3. **Execution:** filter is narrow; groupByKey generally causes a shuffle.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

This diagram shows how **What are narrow vs wide transformations?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

## Comparison Table

| Dependency | Data movement | Example |
| --- | --- | --- |
| Narrow | Local | filter |
| Wide | Shuffle | groupBy |

## Real-World Example

filter is narrow; groupByKey generally causes a shuffle.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: What are narrow vs wide transformations?
> level: Basic | type: Definition

A narrow transformation lets each output partition depend on a limited number of input partitions, while a wide transformation requires data redistribution across partitions.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

filter is narrow; groupByKey generally causes a shuffle.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind what are narrow vs wide transformations?</summary>

**Answer:** A narrow transformation lets each output partition depend on a limited number of input partitions, while a wide transformation requires data redistribution across partitions. **Example:** filter is narrow; groupByKey generally causes a shuffle.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- A narrow transformation lets each output partition depend on a limited number of input partitions, while a wide transformation requires data redistribution across partitions.
- filter is narrow; groupByKey generally causes a shuffle.
