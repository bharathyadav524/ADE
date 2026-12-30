---
id: c21-t024
title: "Idempotent pipelines"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, idempotent-pipelines]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t023]
related: [c21-t025]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Idempotent pipelines**

## Short Interview Definition

An idempotent pipeline produces the same final state when retried with the same logical input, usually using stable keys, deduplication and transactional writes.

## Technical Definition

An idempotent pipeline produces the same final state when retried with the same logical input, usually using stable keys, deduplication and transactional writes.

## Detailed Explanation

An idempotent pipeline produces the same final state when retried with the same logical input, usually using stable keys, deduplication and transactional writes.

**Practical situation:** Two runs of the same order batch leave one row per order_id.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Two runs of the same order batch leave one row per order_id.

## Why It Matters

An idempotent pipeline produces the same final state when retried with the same logical input, usually using stable keys, deduplication and transactional writes. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: An idempotent pipeline produces the same final state when retried with the same logical input, usually using stable keys, deduplication and transactional writes.
3. **Output.** Two runs of the same order batch leave one row per order_id.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

This diagram shows how **Idempotent pipelines** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  RUN1["run 1 for date 2026-12-01"] --> W["overwrite partition / MERGE on key"]
  RUN2["re-run same date"] --> W
  W --> T[("table: same result, no duplicates")]
```

## Comparison Table

| Operation | Safe retry? |
| --- | --- |
| Blind append | No, duplicates possible |
| Upsert on unique key | Usually, if deterministic |
| Overwrite partition atomically | If atomic and input stable |

## Real-World Example

Two runs of the same order batch leave one row per order_id.

## Python Syntax and Verified Output

```python
target={1:20};target.update({1:20});print(len(target))
```

```text
1
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Idempotent pipelines
> level: Basic | type: Definition

An idempotent pipeline produces the same final state when retried with the same logical input, usually using stable keys, deduplication and transactional writes.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Two runs of the same order batch leave one row per order_id.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** An idempotent pipeline produces the same final state when retried with the same logical input, usually using stable keys, deduplication and transactional writes. **Example:** Two runs of the same order batch leave one row per order_id.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- An idempotent pipeline produces the same final state when retried with the same logical input, usually using stable keys, deduplication and transactional writes.
- Two runs of the same order batch leave one row per order_id.
