---
id: c21-t009
title: "Full vs incremental extraction"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, full-vs-incremental-extraction]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t008]
related: [c21-t010]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Full vs incremental extraction**

## Short Interview Definition

Full extraction reads the entire dataset; incremental extraction reads only changes since a reliable watermark or version and must handle deletes and late updates.

## Technical Definition

Full extraction reads the entire dataset; incremental extraction reads only changes since a reliable watermark or version and must handle deletes and late updates.

## Detailed Explanation

Full extraction reads the entire dataset; incremental extraction reads only changes since a reliable watermark or version and must handle deletes and late updates.

**Practical situation:** Load all orders initially, then fetch rows modified since the last committed timestamp.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Load all orders initially, then fetch rows modified since the last committed timestamp.

## Why It Matters

Full extraction reads the entire dataset; incremental extraction reads only changes since a reliable watermark or version and must handle deletes and late updates. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Full extraction reads the entire dataset; incremental extraction reads only changes since a reliable watermark or version and must handle deletes and late updates.
3. **Output.** Load all orders initially, then fetch rows modified since the last committed timestamp.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **Full vs incremental extraction**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Extraction"] --> T(["Full vs incremental<br/>extraction"])
  T --> A["Full"]
  T --> B["incremental extraction"]
  T --> D["What it is<br/>Full extraction reads the entire<br/>dataset, incremental extraction<br/>reads only changes since a<br/>reliable watermark or ..."]
  T --> W["Why it matters<br/>Full extraction reads the entire<br/>dataset, incremental extraction<br/>reads only changes since a ..."]
  D --> E["Real example<br/>Load all orders initially, then<br/>fetch rows modified since the last<br/>committed timestamp."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Comparison Table

| Load | Read scope | Risk |
| --- | --- | --- |
| Full | All rows | Expensive |
| Incremental | Changed rows | Missed updates/deletes |

## Real-World Example

Load all orders initially, then fetch rows modified since the last committed timestamp.

## Python Syntax and Verified Output

```python
rows=[{"id":1,"updated":3},{"id":2,"updated":8}]
print([r["id"] for r in rows if r["updated"]>5])
```

```text
[2]
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Full vs incremental extraction
> level: Basic | type: Definition

Full extraction reads the entire dataset; incremental extraction reads only changes since a reliable watermark or version and must handle deletes and late updates.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Load all orders initially, then fetch rows modified since the last committed timestamp.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Full extraction reads the entire dataset; incremental extraction reads only changes since a reliable watermark or version and must handle deletes and late updates. **Example:** Load all orders initially, then fetch rows modified since the last committed timestamp.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Full extraction reads the entire dataset; incremental extraction reads only changes since a reliable watermark or version and must handle deletes and late updates.
- Load all orders initially, then fetch rows modified since the last committed timestamp.
