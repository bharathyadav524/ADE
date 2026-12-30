---
id: c22-t015
title: "What is lazy evaluation?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, what-is-lazy-evaluation]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t014]
related: [c22-t016]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**What is lazy evaluation?**

## Short Interview Definition

Lazy evaluation means Spark transformations define a plan without immediately processing all data; execution occurs when an action or write requires a result.

## Technical Definition

Lazy evaluation means Spark transformations define a plan without immediately processing all data; execution occurs when an action or write requires a result.

## Detailed Textbook Explanation

Lazy evaluation means Spark transformations define a plan without immediately processing all data; execution occurs when an action or write requires a result.

**Worked situation:** df.filter(...) creates a new DataFrame plan, while df.count() executes it.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: df.filter(...) creates a new DataFrame plan, while df.count() executes it.

## Why It Matters

Lazy evaluation means Spark transformations define a plan without immediately processing all data; execution occurs when an action or write requires a result. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** Lazy evaluation means Spark transformations define a plan without immediately processing all data; execution occurs when an action or write requires a result.
3. **Execution:** df.filter(...) creates a new DataFrame plan, while df.count() executes it.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

This diagram shows how **What is lazy evaluation?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

df.filter(...) creates a new DataFrame plan, while df.count() executes it.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: What is lazy evaluation?
> level: Basic | type: Definition

Lazy evaluation means Spark transformations define a plan without immediately processing all data; execution occurs when an action or write requires a result.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

df.filter(...) creates a new DataFrame plan, while df.count() executes it.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is lazy evaluation?</summary>

**Answer:** Lazy evaluation means Spark transformations define a plan without immediately processing all data; execution occurs when an action or write requires a result. **Example:** df.filter(...) creates a new DataFrame plan, while df.count() executes it.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- Lazy evaluation means Spark transformations define a plan without immediately processing all data; execution occurs when an action or write requires a result.
- df.filter(...) creates a new DataFrame plan, while df.count() executes it.
