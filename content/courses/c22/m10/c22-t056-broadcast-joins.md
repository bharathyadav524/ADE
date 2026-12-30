---
id: c22-t056
title: "Broadcast joins"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, broadcast-joins]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t055]
related: [c22-t057]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Broadcast joins**

## Short Interview Definition

A broadcast join distributes a small table to executors so each can join locally with large partitions, avoiding a large shuffle of both sides.

## Technical Definition

A broadcast join distributes a small table to executors so each can join locally with large partitions, avoiding a large shuffle of both sides.

## Detailed Textbook Explanation

A broadcast join distributes a small table to executors so each can join locally with large partitions, avoiding a large shuffle of both sides.

**Worked situation:** Broadcast a 1,000-row customer lookup to join a huge orders table.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: Broadcast a 1,000-row customer lookup to join a huge orders table.

## Why It Matters

A broadcast join distributes a small table to executors so each can join locally with large partitions, avoiding a large shuffle of both sides. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** A broadcast join distributes a small table to executors so each can join locally with large partitions, avoiding a large shuffle of both sides.
3. **Execution:** Broadcast a 1,000-row customer lookup to join a huge orders table.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

This diagram shows how **Broadcast joins** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  J{"table sizes"} -->|"one side small (< broadcast threshold)"| BH["Broadcast hash join<br/>no shuffle"]
  J -->|"both large"| SM["Sort-merge join<br/>shuffle + sort both"]
  J -->|"medium"| SH["Shuffle hash join"]
```

## Comparison Table

| Join | Data movement | Use |
| --- | --- | --- |
| Broadcast | Small side sent to workers | Small dimension |
| Sort-merge | Shuffle and sort | Large joins |

## Real-World Example

Broadcast a 1,000-row customer lookup to join a huge orders table.

## PySpark Syntax Reference

```python
from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, IntegerType
# Assumes a configured SparkSession named spark and relevant DataFrames
orders.join(F.broadcast(customers), "customer_id")
```

**Runtime requirement:** PySpark and a compatible Java/Spark environment, plus the stated input tables or files, are required. This snippet was not executed here.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: Broadcast joins
> level: Basic | type: Definition

A broadcast join distributes a small table to executors so each can join locally with large partitions, avoiding a large shuffle of both sides.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

Broadcast a 1,000-row customer lookup to join a huge orders table.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind broadcast joins?</summary>

**Answer:** A broadcast join distributes a small table to executors so each can join locally with large partitions, avoiding a large shuffle of both sides. **Example:** Broadcast a 1,000-row customer lookup to join a huge orders table.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- A broadcast join distributes a small table to executors so each can join locally with large partitions, avoiding a large shuffle of both sides.
- Broadcast a 1,000-row customer lookup to join a huge orders table.
