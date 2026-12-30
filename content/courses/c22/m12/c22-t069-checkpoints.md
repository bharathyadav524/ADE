---
id: c22-t069
title: "Checkpoints"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, checkpoints]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t068]
related: [c22-t070]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Checkpoints**

## Short Interview Definition

A streaming checkpoint persists offsets, progress and state metadata so a query can restart consistently when its source and sink support recovery.

## Technical Definition

A streaming checkpoint persists offsets, progress and state metadata so a query can restart consistently when its source and sink support recovery.

## Detailed Textbook Explanation

A streaming checkpoint persists offsets, progress and state metadata so a query can restart consistently when its source and sink support recovery.

**Worked situation:** Restart a streaming job from its checkpoint directory after failure.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: Restart a streaming job from its checkpoint directory after failure.

## Why It Matters

A streaming checkpoint persists offsets, progress and state metadata so a query can restart consistently when its source and sink support recovery. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** A streaming checkpoint persists offsets, progress and state metadata so a query can restart consistently when its source and sink support recovery.
3. **Execution:** Restart a streaming job from its checkpoint directory after failure.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

This diagram shows how **Checkpoints** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["Kafka / Event Hubs / files"] --> RS["readStream"] --> TR["transform"] --> WS["writeStream"]
  WS --> SINK[("Delta table")]
  WS --> CP[("checkpoint<br/>offsets + state")]
  T["trigger: every 1 min / availableNow"] -.-> WS
```

## Real-World Example

Restart a streaming job from its checkpoint directory after failure.

## PySpark Syntax Reference

```python
from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, IntegerType
# Assumes a configured SparkSession named spark and relevant DataFrames
query = stream.writeStream.option("checkpointLocation", "/checkpoints/orders").format("console").start()
```

**Runtime requirement:** PySpark and a compatible Java/Spark environment, plus the stated input tables or files, are required. This snippet was not executed here.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: Checkpoints
> level: Basic | type: Definition

A streaming checkpoint persists offsets, progress and state metadata so a query can restart consistently when its source and sink support recovery.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

Restart a streaming job from its checkpoint directory after failure.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind checkpoints?</summary>

**Answer:** A streaming checkpoint persists offsets, progress and state metadata so a query can restart consistently when its source and sink support recovery. **Example:** Restart a streaming job from its checkpoint directory after failure.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- A streaming checkpoint persists offsets, progress and state metadata so a query can restart consistently when its source and sink support recovery.
- Restart a streaming job from its checkpoint directory after failure.
