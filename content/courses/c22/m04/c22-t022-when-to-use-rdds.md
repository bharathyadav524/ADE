---
id: c22-t022
title: "When to use RDDs"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [apache-spark, pyspark, when-to-use-rdds]
objectives:
  - Explain the concept in a short technical interview answer.
  - Understand execution mechanics and relevant syntax.
prerequisites: [c22-t021]
related: [c22-t023]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**When to use RDDs**

## Short Interview Definition

Use RDDs when low-level partition or custom object operations are genuinely needed and DataFrame built-ins cannot express the logic efficiently.

## Technical Definition

Use RDDs when low-level partition or custom object operations are genuinely needed and DataFrame built-ins cannot express the logic efficiently.

## Detailed Textbook Explanation

Use RDDs when low-level partition or custom object operations are genuinely needed and DataFrame built-ins cannot express the logic efficiently.

**Worked situation:** A custom non-tabular transformation may require mapPartitions.

## Simple Explanation

Imagine a dataset too large for one computer. Spark divides work among executors, but the exact behavior depends on the operation. For this topic: A custom non-tabular transformation may require mapPartitions.

## Why It Matters

Use RDDs when low-level partition or custom object operations are genuinely needed and DataFrame built-ins cannot express the logic efficiently. Knowing where computation happens, which operations trigger execution and when shuffles occur helps prevent slow or incorrect pipelines.

## How It Works Internally

1. **Input and plan:** Identify the input partitions, schema and transformation requested.
2. **Mechanism:** Use RDDs when low-level partition or custom object operations are genuinely needed and DataFrame built-ins cannot express the logic efficiently.
3. **Execution:** A custom non-tabular transformation may require mapPartitions.
4. **Validation:** Inspect the logical/physical plan, task metrics, data types and output rows when applicable.

## Visual Explanation

Concept map for **When to use RDDs**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Apache Spark & PySpark<br/>module: RDDs"] --> T(["When to use RDDs"])
  T --> D["What it is<br/>Use RDDs when low-level partition<br/>or custom object operations are<br/>genuinely needed and DataFrame<br/>built-ins cannot ..."]
  T --> W["Why it matters<br/>Use RDDs when low-level partition<br/>or custom object operations are<br/>genuinely needed and DataFrame ..."]
  D --> E["Real example<br/>A custom non-tabular<br/>transformation may require<br/>mapPartitions."]
  D --> M["Watch out<br/>Assuming every transformation<br/>executes immediately instead of<br/>being lazy."]
```

## Real-World Example

A custom non-tabular transformation may require mapPartitions.

## Common Mistakes

- Assuming every transformation executes immediately instead of being lazy.
- Ignoring shuffles, skew, schema changes and partition counts.
- Using a Python UDF when an equivalent optimized built-in function exists.

## Troubleshooting

If a Spark job is slow or fails, inspect Spark UI stages, task duration, shuffle read/write, spills, executor memory and the physical plan. Reproduce on a small typed DataFrame, then verify correctness before tuning partitions or joins.

## Interview Questions

### Q: When to use RDDs
> level: Basic | type: Definition

Use RDDs when low-level partition or custom object operations are genuinely needed and DataFrame built-ins cannot express the logic efficiently.

### Q: Explain what happens internally.
> level: Intermediate | type: Internal working

A custom non-tabular transformation may require mapPartitions.

### Q: What would you check in production?
> level: Advanced | type: Troubleshooting

Inspect schema, partitioning, shuffle boundaries, skew, task metrics and output quality as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What is the main idea behind when to use rdds?</summary>

**Answer:** Use RDDs when low-level partition or custom object operations are genuinely needed and DataFrame built-ins cannot express the logic efficiently. **Example:** A custom non-tabular transformation may require mapPartitions.

</details>

## Practice

1. Identify the input, Spark operation and expected output.
2. Predict whether the operation triggers a shuffle or an action.
3. Explain how to verify its result using a small test dataset and Spark UI.

## Summary

- Use RDDs when low-level partition or custom object operations are genuinely needed and DataFrame built-ins cannot express the logic efficiently.
- A custom non-tabular transformation may require mapPartitions.
