---
id: c22-t055
title: "What is Adaptive Query Execution?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, what-is-adaptive-query-execution]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t054]
related: [c22-t056]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**What is Adaptive Query Execution?**

## Short Interview Definition

Adaptive Query Execution (AQE) adjusts physical query plans using runtime statistics, such as coalescing shuffle partitions and changing join strategies.

## Technical Definition

Adaptive Query Execution (AQE) adjusts physical query plans using runtime statistics, such as coalescing shuffle partitions and changing join strategies.

## Detailed Textbook Explanation

Adaptive Query Execution (AQE) adjusts physical query plans using runtime statistics, such as coalescing shuffle partitions and changing join strategies.

**Worked situation:** AQE switches to a broadcast join when one side is smaller than expected.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: AQE switches to a broadcast join when one side is smaller than expected.

## Why It Matters

Adaptive Query Execution (AQE) adjusts physical query plans using runtime statistics, such as coalescing shuffle partitions and changing join strategies. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** Adaptive Query Execution (AQE) adjusts physical query plans using runtime statistics, such as coalescing shuffle partitions and changing join strategies.
3. **Execution:** AQE switches to a broadcast join when one side is smaller than expected.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

This diagram shows how **What is Adaptive Query Execution?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  Q["DataFrame / SQL"] --> LP["unresolved logical plan"] --> AN["analyzed (catalog)"] --> OPT["optimized logical plan<br/>predicate pushdown, pruning"]
  OPT --> PP["physical plans"] --> CBO["cost model picks one"] --> CG["whole-stage codegen"]
  AQE["AQE at runtime: coalesce partitions, switch join, fix skew"] -.-> PP
```

## Real-World Example

AQE switches to a broadcast join when one side is smaller than expected.

## PySpark Syntax Reference

```python
from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, IntegerType
# Assumes a configured SparkSession named spark and relevant DataFrames
spark.conf.set("spark.sql.adaptive.enabled", "true")
```

**Runtime requirement:** PySpark and a compatible Java/Spark environment, plus the stated input tables or files, are required. This snippet was not executed here.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: What is Adaptive Query Execution?
> level: Basic | type: Definition

Adaptive Query Execution (AQE) adjusts physical query plans using runtime statistics, such as coalescing shuffle partitions and changing join strategies.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

AQE switches to a broadcast join when one side is smaller than expected.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is adaptive query execution?</summary>

**Answer:** Adaptive Query Execution (AQE) adjusts physical query plans using runtime statistics, such as coalescing shuffle partitions and changing join strategies. **Example:** AQE switches to a broadcast join when one side is smaller than expected.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- Adaptive Query Execution (AQE) adjusts physical query plans using runtime statistics, such as coalescing shuffle partitions and changing join strategies.
- AQE switches to a broadcast join when one side is smaller than expected.
