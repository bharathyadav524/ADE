---
id: c22-t005
title: "What is the driver?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, what-is-the-driver]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t004]
related: [c22-t006]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**What is the driver?**

## Short Interview Definition

The Spark driver runs application control logic, creates the execution plan and coordinates jobs, stages and tasks through the scheduler.

## Technical Definition

The Spark driver runs application control logic, creates the execution plan and coordinates jobs, stages and tasks through the scheduler.

## Detailed Textbook Explanation

The Spark driver runs application control logic, creates the execution plan and coordinates jobs, stages and tasks through the scheduler.

**Worked situation:** The driver starts a groupBy job and monitors executor results.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: The driver starts a groupBy job and monitors executor results.

## Why It Matters

The Spark driver runs application control logic, creates the execution plan and coordinates jobs, stages and tasks through the scheduler. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** The Spark driver runs application control logic, creates the execution plan and coordinates jobs, stages and tasks through the scheduler.
3. **Execution:** The driver starts a groupBy job and monitors executor results.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

This diagram shows how **What is the driver?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  D["Driver<br/>SparkSession, builds DAG, schedules tasks"] --> CM["Cluster manager<br/>YARN / Kubernetes / Databricks"]
  CM --> E1["Executor 1<br/>task, task, cache"]
  CM --> E2["Executor 2<br/>task, task, cache"]
  CM --> E3["Executor 3<br/>task, task, cache"]
  E1 & E2 & E3 --> ST[("ADLS / S3 data")]
```

## Comparison Table

| Component | Responsibility |
| --- | --- |
| Driver | Plan and coordinate |
| Executor | Execute partition tasks |
| Cluster manager | Allocate resources |

## Real-World Example

The driver starts a groupBy job and monitors executor results.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: What is the driver?
> level: Basic | type: Definition

The Spark driver runs application control logic, creates the execution plan and coordinates jobs, stages and tasks through the scheduler.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

The driver starts a groupBy job and monitors executor results.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind what is the driver?</summary>

**Answer:** The Spark driver runs application control logic, creates the execution plan and coordinates jobs, stages and tasks through the scheduler. **Example:** The driver starts a groupBy job and monitors executor results.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- The Spark driver runs application control logic, creates the execution plan and coordinates jobs, stages and tasks through the scheduler.
- The driver starts a groupBy job and monitors executor results.
