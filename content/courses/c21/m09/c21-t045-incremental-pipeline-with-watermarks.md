---
id: c21-t045
title: "Incremental pipeline with watermarks"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, incremental-pipeline-with-watermarks]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t044]
related: [c21-t046]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Incremental pipeline with watermarks**

## Short Interview Definition

An incremental watermark project persists a high-water mark only after successful target commit and uses stable tie-breakers or overlap to avoid missed updates.

## Technical Definition

An incremental watermark project persists a high-water mark only after successful target commit and uses stable tie-breakers or overlap to avoid missed updates.

## Detailed Explanation

An incremental watermark project persists a high-water mark only after successful target commit and uses stable tie-breakers or overlap to avoid missed updates.

**Practical situation:** Fetch rows after (updated_at, order_id), upsert and advance the checkpoint.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Fetch rows after (updated_at, order_id), upsert and advance the checkpoint.

## Why It Matters

An incremental watermark project persists a high-water mark only after successful target commit and uses stable tie-breakers or overlap to avoid missed updates. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: An incremental watermark project persists a high-water mark only after successful target commit and uses stable tie-breakers or overlap to avoid missed updates.
3. **Output.** Fetch rows after (updated_at, order_id), upsert and advance the checkpoint.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

This diagram shows how **Incremental pipeline with watermarks** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  WM[("control table<br/>last_watermark = 2026-12-01")] --> Q["SELECT * FROM src<br/>WHERE modified > last_watermark"]
  Q --> LOAD["load changed rows<br/>(MERGE / upsert)"]
  LOAD --> UPD["update watermark = MAX(modified)<br/>only after success"]
  UPD --> WM
```

## Real-World Example

Fetch rows after (updated_at, order_id), upsert and advance the checkpoint.

## Python Syntax and Verified Output

```python
last=(5,100);rows=[(5,101),(6,1)]
print([r for r in rows if r>last])
```

```text
[(5, 101), (6, 1)]
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Incremental pipeline with watermarks
> level: Basic | type: Definition

An incremental watermark project persists a high-water mark only after successful target commit and uses stable tie-breakers or overlap to avoid missed updates.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Fetch rows after (updated_at, order_id), upsert and advance the checkpoint.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** An incremental watermark project persists a high-water mark only after successful target commit and uses stable tie-breakers or overlap to avoid missed updates. **Example:** Fetch rows after (updated_at, order_id), upsert and advance the checkpoint.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- An incremental watermark project persists a high-water mark only after successful target commit and uses stable tie-breakers or overlap to avoid missed updates.
- Fetch rows after (updated_at, order_id), upsert and advance the checkpoint.
