---
id: c21-t029
title: "DAGs and dependencies"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, dags-and-dependencies]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t028]
related: [c21-t030]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**DAGs and dependencies**

## Short Interview Definition

A directed acyclic graph (DAG) represents tasks as nodes and one-way dependencies without cycles, enabling valid scheduling and parallel execution.

## Technical Definition

A directed acyclic graph (DAG) represents tasks as nodes and one-way dependencies without cycles, enabling valid scheduling and parallel execution.

## Detailed Explanation

A directed acyclic graph (DAG) represents tasks as nodes and one-way dependencies without cycles, enabling valid scheduling and parallel execution.

**Practical situation:** Orders and customers extract in parallel, then a join waits for both.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Orders and customers extract in parallel, then a join waits for both.

## Why It Matters

A directed acyclic graph (DAG) represents tasks as nodes and one-way dependencies without cycles, enabling valid scheduling and parallel execution. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: A directed acyclic graph (DAG) represents tasks as nodes and one-way dependencies without cycles, enabling valid scheduling and parallel execution.
3. **Output.** Orders and customers extract in parallel, then a join waits for both.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

This diagram shows how **DAGs and dependencies** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  A["extract_orders"] --> C["transform_sales"]
  B["extract_customers"] --> C
  C --> D["load_warehouse"]
  D --> E["refresh_dashboard"]
  C -.->|"fail: retry 3x with backoff, then alert"| C
```

## Real-World Example

Orders and customers extract in parallel, then a join waits for both.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: DAGs and dependencies
> level: Basic | type: Definition

A directed acyclic graph (DAG) represents tasks as nodes and one-way dependencies without cycles, enabling valid scheduling and parallel execution.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Orders and customers extract in parallel, then a join waits for both.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** A directed acyclic graph (DAG) represents tasks as nodes and one-way dependencies without cycles, enabling valid scheduling and parallel execution. **Example:** Orders and customers extract in parallel, then a join waits for both.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- A directed acyclic graph (DAG) represents tasks as nodes and one-way dependencies without cycles, enabling valid scheduling and parallel execution.
- Orders and customers extract in parallel, then a join waits for both.
