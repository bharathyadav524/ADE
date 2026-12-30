---
id: c22-t061
title: "Small files problem"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, small-files-problem]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t060]
related: [c22-t062]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Small files problem**

## Short Interview Definition

The small-files problem occurs when many tiny files increase listing, scheduling and metadata overhead relative to useful data processing.

## Technical Definition

The small-files problem occurs when many tiny files increase listing, scheduling and metadata overhead relative to useful data processing.

## Detailed Textbook Explanation

The small-files problem occurs when many tiny files increase listing, scheduling and metadata overhead relative to useful data processing.

**Worked situation:** A million 1-KB Parquet files take far longer to plan than a smaller set of larger files.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: A million 1-KB Parquet files take far longer to plan than a smaller set of larger files.

## Why It Matters

The small-files problem occurs when many tiny files increase listing, scheduling and metadata overhead relative to useful data processing. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** The small-files problem occurs when many tiny files increase listing, scheduling and metadata overhead relative to useful data processing.
3. **Execution:** A million 1-KB Parquet files take far longer to plan than a smaller set of larger files.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

This diagram shows how **Small files problem** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SF["10,000 x 100 KB files"] --> OPT["compaction / OPTIMIZE"]
  OPT --> BF["~1,000 x 128 MB-1 GB files"]
  BF --> FAST["fewer tasks, faster reads"]
```

## Real-World Example

A million 1-KB Parquet files take far longer to plan than a smaller set of larger files.

## Executed Python Illustration

```python
files=[1000]*100
print(len(files),sum(files))
```

**Verified output:**

```text
100 100000
```

This illustrates the calculation locally; it is not a Spark job.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: Small files problem
> level: Basic | type: Definition

The small-files problem occurs when many tiny files increase listing, scheduling and metadata overhead relative to useful data processing.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

A million 1-KB Parquet files take far longer to plan than a smaller set of larger files.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind small files problem?</summary>

**Answer:** The small-files problem occurs when many tiny files increase listing, scheduling and metadata overhead relative to useful data processing. **Example:** A million 1-KB Parquet files take far longer to plan than a smaller set of larger files.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- The small-files problem occurs when many tiny files increase listing, scheduling and metadata overhead relative to useful data processing.
- A million 1-KB Parquet files take far longer to plan than a smaller set of larger files.
