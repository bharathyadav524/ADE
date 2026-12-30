---
id: c21-t017
title: "Load strategies (append, overwrite, upsert)"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, load-strategies-append-overwrite-upsert]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t016]
related: [c21-t018]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Load strategies (append, overwrite, upsert)**

## Short Interview Definition

Append adds new rows, overwrite replaces target content, and upsert inserts or updates rows by key; choose according to data semantics and retry guarantees.

## Technical Definition

Append adds new rows, overwrite replaces target content, and upsert inserts or updates rows by key; choose according to data semantics and retry guarantees.

## Detailed Explanation

Append adds new rows, overwrite replaces target content, and upsert inserts or updates rows by key; choose according to data semantics and retry guarantees.

**Practical situation:** Upsert order_id=101 so reruns do not create duplicates.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Upsert order_id=101 so reruns do not create duplicates.

## Why It Matters

Append adds new rows, overwrite replaces target content, and upsert inserts or updates rows by key; choose according to data semantics and retry guarantees. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Append adds new rows, overwrite replaces target content, and upsert inserts or updates rows by key; choose according to data semantics and retry guarantees.
3. **Output.** Upsert order_id=101 so reruns do not create duplicates.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

This diagram shows how **Load strategies (append, overwrite, upsert)** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["updates (source)"] --> M{"MERGE ON t.id = s.id"}
  TGT[("target Delta table")] --> M
  M -->|"matched"| U["UPDATE SET *"]
  M -->|"not matched"| I["INSERT *"]
  M -->|"matched AND s.deleted"| D["DELETE"]
```

## Comparison Table

| Mode | Behavior | Retry consideration |
| --- | --- | --- |
| Append | Add rows | May duplicate |
| Overwrite | Replace target | Partial failure |
| Upsert | Match by key | Requires uniqueness |

## Real-World Example

Upsert order_id=101 so reruns do not create duplicates.

## Python Syntax and Verified Output

```python
orders={1:20};orders.update({1:30,2:40})
print(orders)
```

```text
{1: 30, 2: 40}
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Load strategies (append, overwrite, upsert)
> level: Basic | type: Definition

Append adds new rows, overwrite replaces target content, and upsert inserts or updates rows by key; choose according to data semantics and retry guarantees.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Upsert order_id=101 so reruns do not create duplicates.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Append adds new rows, overwrite replaces target content, and upsert inserts or updates rows by key; choose according to data semantics and retry guarantees. **Example:** Upsert order_id=101 so reruns do not create duplicates.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Append adds new rows, overwrite replaces target content, and upsert inserts or updates rows by key; choose according to data semantics and retry guarantees.
- Upsert order_id=101 so reruns do not create duplicates.
