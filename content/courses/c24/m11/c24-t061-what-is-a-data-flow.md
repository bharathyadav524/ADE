---
id: c24-t061
title: "What is a Data Flow?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-a-data-flow]
objectives:
  - "'What is a Data Flow?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t060]
related: [c24-t062, c24-t070]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is a Data Flow?**

## Short Interview Definition

A Mapping Data Flow is a visual, code-free transformation designed in ADF and executed on ADF-managed Spark clusters.

## Technical Definition

Built as a graph of transformations (source, derived column, join, aggregate, conditional split, alter row, sink...) using the data flow expression language. Executed via the Data Flow activity on Azure IR with compute size and TTL. Supports schema drift, inline datasets, Delta format, partitioning.

## Detailed Explanation

Use for moderate transformations when the team prefers low-code. For complex logic, large volumes or ML, Databricks is usually preferred.

## Simple Explanation

Building a transformation as a flowchart instead of writing Spark code.

## Why It Matters

Commonly asked in ADF interviews.

## How It Works Internally

1. Design graph.
2. Debug with sample data.
3. Add Data Flow activity in pipeline.
4. ADF converts to Spark and runs on Azure IR.

## Visual Explanation

```mermaid
flowchart LR
  S["Source"] --> D["Derived column"] --> J["Join"] --> A["Aggregate"] --> K["Sink"]
  RT["Azure IR Spark cluster"] -.-> J
```

## Real-World Example

Clean, join and aggregate sales into a Gold Parquet table without writing code.

## Common Mistakes

- Using data flows for simple copies (startup cost).
- Ignoring cluster startup time.

## Troubleshooting

Slow start → cluster startup; use TTL on Azure IR.

## Interview Questions

### Q: What is a Mapping Data Flow?
> level: Basic | type: Definition

Visual transformation running on ADF-managed Spark.

### Q: Data Flow vs Databricks?
> level: Intermediate | type: Comparison

Data Flow is low-code and managed; Databricks is code-first and more flexible/powerful.

### Q: Where do data flows run?
> level: Basic | type: Definition

Spark clusters on Azure IR.

## Check Your Understanding

<details>
<summary>Which IR runs data flows?</summary>

**Answer:** Azure IR.

</details>

## Practice

1. Build source → derived → sink data flow.

## Summary

- Visual Spark.
- Azure IR.
- Use for moderate transformations.
