---
id: c22-t070
title: "Output modes"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, output-modes]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t069]
related: [c22-t071]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Output modes**

## Short Interview Definition

Append, update and complete output modes determine which rows of an incremental result table are emitted by a streaming query, subject to query and sink support.

## Technical Definition

Append, update and complete output modes determine which rows of an incremental result table are emitted by a streaming query, subject to query and sink support.

## Detailed Textbook Explanation

Append, update and complete output modes determine which rows of an incremental result table are emitted by a streaming query, subject to query and sink support.

**Worked situation:** Append emits finalized rows; update emits changed rows; complete emits the full result table.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: Append emits finalized rows; update emits changed rows; complete emits the full result table.

## Why It Matters

Append, update and complete output modes determine which rows of an incremental result table are emitted by a streaming query, subject to query and sink support. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** Append, update and complete output modes determine which rows of an incremental result table are emitted by a streaming query, subject to query and sink support.
3. **Execution:** Append emits finalized rows; update emits changed rows; complete emits the full result table.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Comparison Table

| Mode | Output |
| --- | --- |
| append | New finalized rows |
| update | Changed rows |
| complete | Full result table |

## Visual Explanation

Concept map for **Output modes**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Apache Spark & PySpark<br/>module: Structured Streaming"] --> T(["Output modes"])
  T --> D["What it is<br/>Append, update and complete output<br/>modes determine which rows of an<br/>incremental result table are<br/>emitted by a streaming ..."]
  T --> W["Why it matters<br/>Append, update and complete output<br/>modes determine which rows of an<br/>incremental result table are ..."]
  D --> E["Real example<br/>Append emits finalized rows,<br/>update emits changed rows,<br/>complete emits the full result<br/>table."]
  D --> M["Watch out<br/>Assuming every transformation<br/>executes immediately instead of<br/>being lazy."]
```

## Real-World Example

Append emits finalized rows; update emits changed rows; complete emits the full result table.

## PySpark Syntax Reference

```python
from pyspark.sql import SparkSession, functions as F, Window
from pyspark.sql.types import StructType, StructField, IntegerType
# Assumes a configured SparkSession named spark and relevant DataFrames
stream.writeStream.outputMode("append").format("console").start()
```

**Runtime requirement:** PySpark and a compatible Java/Spark environment, plus the stated input tables or files, are required. This snippet was not executed here.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: Output modes
> level: Basic | type: Definition

Append, update and complete output modes determine which rows of an incremental result table are emitted by a streaming query, subject to query and sink support.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

Append emits finalized rows; update emits changed rows; complete emits the full result table.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind output modes?</summary>

**Answer:** Append, update and complete output modes determine which rows of an incremental result table are emitted by a streaming query, subject to query and sink support. **Example:** Append emits finalized rows; update emits changed rows; complete emits the full result table.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- Append, update and complete output modes determine which rows of an incremental result table are emitted by a streaming query, subject to query and sink support.
- Append emits finalized rows; update emits changed rows; complete emits the full result table.
