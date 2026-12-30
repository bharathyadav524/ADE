---
id: c22-t058
title: "Caching and persistence"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, caching-and-persistence]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t057]
related: [c22-t059]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Caching and persistence**

## Short Interview Definition

Caching retains reused DataFrame or RDD partitions in memory or storage according to a storage level, avoiding repeated recomputation when beneficial.

## Technical Definition

Caching retains reused DataFrame or RDD partitions in memory or storage according to a storage level, avoiding repeated recomputation when beneficial.

## Detailed Textbook Explanation

Caching retains reused DataFrame or RDD partitions in memory or storage according to a storage level, avoiding repeated recomputation when beneficial.

**Worked situation:** Cache a cleaned dimension used by three downstream aggregations.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: Cache a cleaned dimension used by three downstream aggregations.

## Why It Matters

Caching retains reused DataFrame or RDD partitions in memory or storage according to a storage level, avoiding repeated recomputation when beneficial. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** Caching retains reused DataFrame or RDD partitions in memory or storage according to a storage level, avoiding repeated recomputation when beneficial.
3. **Execution:** Cache a cleaned dimension used by three downstream aggregations.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

This diagram shows how **Caching and persistence** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  DF["expensive DataFrame"] --> C["df.cache()"]
  C --> A1["action 1 computes + stores in memory"]
  C --> A2["action 2 reads cache (fast)"]
  A2 --> U["unpersist() when done"]
```

## Comparison Table

| Choice | Benefit | Cost |
| --- | --- | --- |
| cache | Reuse computation | Memory |
| persist | Select storage level | Storage / recomputation |

## Real-World Example

Cache a cleaned dimension used by three downstream aggregations.

## PySpark Syntax Reference

```python
from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, IntegerType
# Assumes a configured SparkSession named spark and relevant DataFrames
df.cache()
df.count()
```

**Runtime requirement:** PySpark and a compatible Java/Spark environment, plus the stated input tables or files, are required. This snippet was not executed here.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: Caching and persistence
> level: Basic | type: Definition

Caching retains reused DataFrame or RDD partitions in memory or storage according to a storage level, avoiding repeated recomputation when beneficial.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

Cache a cleaned dimension used by three downstream aggregations.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind caching and persistence?</summary>

**Answer:** Caching retains reused DataFrame or RDD partitions in memory or storage according to a storage level, avoiding repeated recomputation when beneficial. **Example:** Cache a cleaned dimension used by three downstream aggregations.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- Caching retains reused DataFrame or RDD partitions in memory or storage according to a storage level, avoiding repeated recomputation when beneficial.
- Cache a cleaned dimension used by three downstream aggregations.
