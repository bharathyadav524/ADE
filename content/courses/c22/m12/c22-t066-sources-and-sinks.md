---
id: c22-t066
title: "Sources and sinks"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, sources-and-sinks]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t065]
related: [c22-t067]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Sources and sinks**

## Short Interview Definition

Structured Streaming sources provide incremental data and sinks receive results; supported combinations and guarantees depend on source, sink and output mode.

## Technical Definition

Structured Streaming sources provide incremental data and sinks receive results; supported combinations and guarantees depend on source, sink and output mode.

## Detailed Textbook Explanation

Structured Streaming sources provide incremental data and sinks receive results; supported combinations and guarantees depend on source, sink and output mode.

**Worked situation:** Read a file or Kafka source and write to a supported checkpointed sink.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: Read a file or Kafka source and write to a supported checkpointed sink.

## Why It Matters

Structured Streaming sources provide incremental data and sinks receive results; supported combinations and guarantees depend on source, sink and output mode. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** Structured Streaming sources provide incremental data and sinks receive results; supported combinations and guarantees depend on source, sink and output mode.
3. **Execution:** Read a file or Kafka source and write to a supported checkpointed sink.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

Concept map for **Sources and sinks**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Apache Spark & PySpark<br/>module: Structured Streaming"] --> T(["Sources and sinks"])
  T --> D["What it is<br/>Structured Streaming sources<br/>provide incremental data and sinks<br/>receive results, supported<br/>combinations and guarantees ..."]
  T --> W["Why it matters<br/>Structured Streaming sources<br/>provide incremental data and sinks<br/>receive results, supported ..."]
  D --> E["Real example<br/>Read a file or Kafka source and<br/>write to a supported checkpointed<br/>sink."]
  D --> M["Watch out<br/>Assuming every transformation<br/>executes immediately instead of<br/>being lazy."]
```

## Real-World Example

Read a file or Kafka source and write to a supported checkpointed sink.

## PySpark Syntax Reference

```python
from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, IntegerType
# Assumes a configured SparkSession named spark and relevant DataFrames
stream = spark.readStream.format("rate").load()
```

**Runtime requirement:** PySpark and a compatible Java/Spark environment, plus the stated input tables or files, are required. This snippet was not executed here.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: Sources and sinks
> level: Basic | type: Definition

Structured Streaming sources provide incremental data and sinks receive results; supported combinations and guarantees depend on source, sink and output mode.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

Read a file or Kafka source and write to a supported checkpointed sink.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind sources and sinks?</summary>

**Answer:** Structured Streaming sources provide incremental data and sinks receive results; supported combinations and guarantees depend on source, sink and output mode. **Example:** Read a file or Kafka source and write to a supported checkpointed sink.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- Structured Streaming sources provide incremental data and sinks receive results; supported combinations and guarantees depend on source, sink and output mode.
- Read a file or Kafka source and write to a supported checkpointed sink.
