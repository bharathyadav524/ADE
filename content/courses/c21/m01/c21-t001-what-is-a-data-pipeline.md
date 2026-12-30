---
id: c21-t001
title: "What is a data pipeline?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, what-is-a-data-pipeline]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: []
related: [c21-t002]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**What is a data pipeline?**

## Short Interview Definition

A data pipeline is an automated sequence of operations that moves, validates and transforms data from sources to destinations with defined dependencies and failure handling.

## Technical Definition

A data pipeline is an automated sequence of operations that moves, validates and transforms data from sources to destinations with defined dependencies and failure handling.

## Detailed Explanation

A data pipeline is an automated sequence of operations that moves, validates and transforms data from sources to destinations with defined dependencies and failure handling.

**Practical situation:** An orders pipeline reads API records, validates keys and writes curated tables.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, An orders pipeline reads API records, validates keys and writes curated tables.

## Why It Matters

A data pipeline is an automated sequence of operations that moves, validates and transforms data from sources to destinations with defined dependencies and failure handling. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: A data pipeline is an automated sequence of operations that moves, validates and transforms data from sources to destinations with defined dependencies and failure handling.
3. **Output.** An orders pipeline reads API records, validates keys and writes curated tables.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

This diagram shows how **What is a data pipeline?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  E["Extract<br/>API, DB, files"] --> T["Transform<br/>clean, join, aggregate"] --> L["Load<br/>warehouse / lake"]
  O["orchestrator: schedule, retries, alerts"] -.-> E
  O -.-> T
  O -.-> L
```

## Real-World Example

An orders pipeline reads API records, validates keys and writes curated tables.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: What is a data pipeline?
> level: Basic | type: Definition

A data pipeline is an automated sequence of operations that moves, validates and transforms data from sources to destinations with defined dependencies and failure handling.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

An orders pipeline reads API records, validates keys and writes curated tables.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** A data pipeline is an automated sequence of operations that moves, validates and transforms data from sources to destinations with defined dependencies and failure handling. **Example:** An orders pipeline reads API records, validates keys and writes curated tables.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- A data pipeline is an automated sequence of operations that moves, validates and transforms data from sources to destinations with defined dependencies and failure handling.
- An orders pipeline reads API records, validates keys and writes curated tables.
