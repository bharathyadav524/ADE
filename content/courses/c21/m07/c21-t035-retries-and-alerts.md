---
id: c21-t035
title: "Retries and alerts"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, retries-and-alerts]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t034]
related: [c21-t036]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Retries and alerts**

## Short Interview Definition

Retries repeat failed operations within bounded attempts and delays; alerts notify operators when failures, delays or quality thresholds require action.

## Technical Definition

Retries repeat failed operations within bounded attempts and delays; alerts notify operators when failures, delays or quality thresholds require action.

## Detailed Explanation

Retries repeat failed operations within bounded attempts and delays; alerts notify operators when failures, delays or quality thresholds require action.

**Practical situation:** Retry a read-only API call twice with exponential backoff, then alert.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Retry a read-only API call twice with exponential backoff, then alert.

## Why It Matters

Retries repeat failed operations within bounded attempts and delays; alerts notify operators when failures, delays or quality thresholds require action. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Retries repeat failed operations within bounded attempts and delays; alerts notify operators when failures, delays or quality thresholds require action.
3. **Output.** Retry a read-only API call twice with exponential backoff, then alert.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Comparison Table

| Failure | Action |
| --- | --- |
| Timeout | Bounded retry |
| Bad record | Quarantine |
| Unauthorized | Stop and alert |

## Visual Explanation

This diagram shows how **Retries and alerts** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  A["extract_orders"] --> C["transform_sales"]
  B["extract_customers"] --> C
  C --> D["load_warehouse"]
  D --> E["refresh_dashboard"]
  C -.->|"fail: retry 3x with backoff, then alert"| C
```

## Real-World Example

Retry a read-only API call twice with exponential backoff, then alert.

## Python Syntax and Verified Output

```python
print([min(2**n,8) for n in range(3)])
```

```text
[1, 2, 4]
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Retries and alerts
> level: Basic | type: Definition

Retries repeat failed operations within bounded attempts and delays; alerts notify operators when failures, delays or quality thresholds require action.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Retry a read-only API call twice with exponential backoff, then alert.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Retries repeat failed operations within bounded attempts and delays; alerts notify operators when failures, delays or quality thresholds require action. **Example:** Retry a read-only API call twice with exponential backoff, then alert.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Retries repeat failed operations within bounded attempts and delays; alerts notify operators when failures, delays or quality thresholds require action.
- Retry a read-only API call twice with exponential backoff, then alert.
