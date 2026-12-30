---
id: c21-t033
title: "Scheduling and triggers"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, scheduling-and-triggers]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t032]
related: [c21-t034]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Scheduling and triggers**

## Short Interview Definition

Scheduling starts jobs according to time or calendar rules, while event-based triggers start work when a defined event occurs; both must account for overlap and missed events.

## Technical Definition

Scheduling starts jobs according to time or calendar rules, while event-based triggers start work when a defined event occurs; both must account for overlap and missed events.

## Detailed Explanation

Scheduling starts jobs according to time or calendar rules, while event-based triggers start work when a defined event occurs; both must account for overlap and missed events.

**Practical situation:** Run a pipeline daily at 01:00 or when a new blob arrives.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Run a pipeline daily at 01:00 or when a new blob arrives.

## Why It Matters

Scheduling starts jobs according to time or calendar rules, while event-based triggers start work when a defined event occurs; both must account for overlap and missed events. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Scheduling starts jobs according to time or calendar rules, while event-based triggers start work when a defined event occurs; both must account for overlap and missed events.
3. **Output.** Run a pipeline daily at 01:00 or when a new blob arrives.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

This diagram shows how **Scheduling and triggers** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  A["extract_orders"] --> C["transform_sales"]
  B["extract_customers"] --> C
  C --> D["load_warehouse"]
  D --> E["refresh_dashboard"]
  C -.->|"fail: retry 3x with backoff, then alert"| C
```

## Real-World Example

Run a pipeline daily at 01:00 or when a new blob arrives.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Scheduling and triggers
> level: Basic | type: Definition

Scheduling starts jobs according to time or calendar rules, while event-based triggers start work when a defined event occurs; both must account for overlap and missed events.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Run a pipeline daily at 01:00 or when a new blob arrives.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Scheduling starts jobs according to time or calendar rules, while event-based triggers start work when a defined event occurs; both must account for overlap and missed events. **Example:** Run a pipeline daily at 01:00 or when a new blob arrives.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Scheduling starts jobs according to time or calendar rules, while event-based triggers start work when a defined event occurs; both must account for overlap and missed events.
- Run a pipeline daily at 01:00 or when a new blob arrives.
