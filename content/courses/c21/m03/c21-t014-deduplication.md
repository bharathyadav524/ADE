---
id: c21-t014
title: "Deduplication"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, deduplication]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t013]
related: [c21-t015]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Deduplication**

## Short Interview Definition

Deduplication identifies repeated business keys or events and retains a deterministic survivor, often using timestamps and tie-breakers.

## Technical Definition

Deduplication identifies repeated business keys or events and retains a deterministic survivor, often using timestamps and tie-breakers.

## Detailed Explanation

Deduplication identifies repeated business keys or events and retains a deterministic survivor, often using timestamps and tie-breakers.

**Practical situation:** Keep the latest revision for each order_id.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Keep the latest revision for each order_id.

## Why It Matters

Deduplication identifies repeated business keys or events and retains a deterministic survivor, often using timestamps and tie-breakers. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Deduplication identifies repeated business keys or events and retains a deterministic survivor, often using timestamps and tie-breakers.
3. **Output.** Keep the latest revision for each order_id.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **Deduplication**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Transformation"] --> T(["Deduplication"])
  T --> D["What it is<br/>Deduplication identifies repeated<br/>business keys or events and<br/>retains a deterministic survivor,<br/>often using timestamps ..."]
  T --> W["Why it matters<br/>Deduplication identifies repeated<br/>business keys or events and<br/>retains a deterministic survivor<br/>..."]
  D --> E["Real example<br/>Keep the latest revision for each<br/>order_id."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

Keep the latest revision for each order_id.

## Python Syntax and Verified Output

```python
rows=[{"id":1,"revision":1},{"id":1,"revision":2}]
latest={r["id"]:r for r in sorted(rows,key=lambda r:r["revision"])}
print(latest[1]["revision"])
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

### Q: Deduplication
> level: Basic | type: Definition

Deduplication identifies repeated business keys or events and retains a deterministic survivor, often using timestamps and tie-breakers.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Keep the latest revision for each order_id.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Deduplication identifies repeated business keys or events and retains a deterministic survivor, often using timestamps and tie-breakers. **Example:** Keep the latest revision for each order_id.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Deduplication identifies repeated business keys or events and retains a deterministic survivor, often using timestamps and tie-breakers.
- Keep the latest revision for each order_id.
