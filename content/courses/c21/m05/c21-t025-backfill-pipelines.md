---
id: c21-t025
title: "Backfill pipelines"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, backfill-pipelines]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t024]
related: [c21-t026]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Backfill pipelines**

## Short Interview Definition

Backfill pipelines reprocess historical intervals to repair or populate past data without corrupting newer results.

## Technical Definition

Backfill pipelines reprocess historical intervals to repair or populate past data without corrupting newer results.

## Detailed Explanation

Backfill pipelines reprocess historical intervals to repair or populate past data without corrupting newer results.

**Practical situation:** Recalculate revenue for last month after fixing a currency conversion rule.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Recalculate revenue for last month after fixing a currency conversion rule.

## Why It Matters

Backfill pipelines reprocess historical intervals to repair or populate past data without corrupting newer results. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Backfill pipelines reprocess historical intervals to repair or populate past data without corrupting newer results.
3. **Output.** Recalculate revenue for last month after fixing a currency conversion rule.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

This diagram shows how **Backfill pipelines** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  S["start date 2026-01-01"] --> LOOP["for each day partition"]
  LOOP --> RUN["run idempotent pipeline for that day"]
  RUN --> CHK["reconcile counts"]
  CHK --> LOOP
  LOOP --> E["end date reached"]
```

## Real-World Example

Recalculate revenue for last month after fixing a currency conversion rule.

## Python Syntax and Verified Output

```python
days=["2026-12-07","2026-12-08"]
print(len(days))
```

```text
2
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Backfill pipelines
> level: Basic | type: Definition

Backfill pipelines reprocess historical intervals to repair or populate past data without corrupting newer results.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Recalculate revenue for last month after fixing a currency conversion rule.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Backfill pipelines reprocess historical intervals to repair or populate past data without corrupting newer results. **Example:** Recalculate revenue for last month after fixing a currency conversion rule.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Backfill pipelines reprocess historical intervals to repair or populate past data without corrupting newer results.
- Recalculate revenue for last month after fixing a currency conversion rule.
