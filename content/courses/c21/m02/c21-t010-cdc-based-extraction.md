---
id: c21-t010
title: "CDC-based extraction"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, cdc-based-extraction]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t009]
related: [c21-t011]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**CDC-based extraction**

## Short Interview Definition

Change Data Capture (CDC) extracts database inserts, updates and deletes from a change stream or log with ordered positions and restart checkpoints.

## Technical Definition

Change Data Capture (CDC) extracts database inserts, updates and deletes from a change stream or log with ordered positions and restart checkpoints.

## Detailed Explanation

Change Data Capture (CDC) extracts database inserts, updates and deletes from a change stream or log with ordered positions and restart checkpoints.

**Practical situation:** Apply an order UPDATE event and a DELETE event to a target table.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Apply an order UPDATE event and a DELETE event to a target table.

## Why It Matters

Change Data Capture (CDC) extracts database inserts, updates and deletes from a change stream or log with ordered positions and restart checkpoints. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Change Data Capture (CDC) extracts database inserts, updates and deletes from a change stream or log with ordered positions and restart checkpoints.
3. **Output.** Apply an order UPDATE event and a DELETE event to a target table.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

This diagram shows how **CDC-based extraction** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC[("source DB")] --> LOG["transaction log / CDC table"]
  LOG --> OPS["insert, update, delete rows + operation"]
  OPS --> APPLY["MERGE into target in order"]
  APPLY --> T[("target in sync")]
```

## Real-World Example

Apply an order UPDATE event and a DELETE event to a target table.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: CDC-based extraction
> level: Basic | type: Definition

Change Data Capture (CDC) extracts database inserts, updates and deletes from a change stream or log with ordered positions and restart checkpoints.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Apply an order UPDATE event and a DELETE event to a target table.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Change Data Capture (CDC) extracts database inserts, updates and deletes from a change stream or log with ordered positions and restart checkpoints. **Example:** Apply an order UPDATE event and a DELETE event to a target table.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Change Data Capture (CDC) extracts database inserts, updates and deletes from a change stream or log with ordered positions and restart checkpoints.
- Apply an order UPDATE event and a DELETE event to a target table.
