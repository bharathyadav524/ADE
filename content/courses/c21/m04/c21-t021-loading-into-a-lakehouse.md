---
id: c21-t021
title: "Loading into a lakehouse"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, loading-into-a-lakehouse]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t020]
related: [c21-t022]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Loading into a lakehouse**

## Short Interview Definition

Lakehouse loading writes files and commits transactional table metadata through supported formats such as Delta Lake, preserving consistent snapshots.

## Technical Definition

Lakehouse loading writes files and commits transactional table metadata through supported formats such as Delta Lake, preserving consistent snapshots.

## Detailed Explanation

Lakehouse loading writes files and commits transactional table metadata through supported formats such as Delta Lake, preserving consistent snapshots.

**Practical situation:** Write cleaned orders to a Delta Silver table with schema checks.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Write cleaned orders to a Delta Silver table with schema checks.

## Why It Matters

Lakehouse loading writes files and commits transactional table metadata through supported formats such as Delta Lake, preserving consistent snapshots. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Lakehouse loading writes files and commits transactional table metadata through supported formats such as Delta Lake, preserving consistent snapshots.
3. **Output.** Write cleaned orders to a Delta Silver table with schema checks.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **Loading into a lakehouse**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Loading"] --> T(["Loading into a lakehouse"])
  T --> D["What it is<br/>Lakehouse loading writes files and<br/>commits transactional table<br/>metadata through supported formats<br/>such as Delta Lake ..."]
  T --> W["Why it matters<br/>Lakehouse loading writes files and<br/>commits transactional table<br/>metadata through supported formats<br/>..."]
  D --> E["Real example<br/>Write cleaned orders to a Delta<br/>Silver table with schema checks."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

Write cleaned orders to a Delta Silver table with schema checks.

## Platform Syntax Reference

```sql
-- Delta Lake / Databricks SQL example; requires actual tables
MERGE INTO silver.orders AS target
USING staging.orders AS source
ON target.order_id = source.order_id
WHEN MATCHED THEN UPDATE SET amount = source.amount
WHEN NOT MATCHED THEN INSERT (order_id, amount)
VALUES (source.order_id, source.amount);
```

**Not executed:** Requires a configured external platform and version-specific verification.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Loading into a lakehouse
> level: Basic | type: Definition

Lakehouse loading writes files and commits transactional table metadata through supported formats such as Delta Lake, preserving consistent snapshots.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Write cleaned orders to a Delta Silver table with schema checks.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Lakehouse loading writes files and commits transactional table metadata through supported formats such as Delta Lake, preserving consistent snapshots. **Example:** Write cleaned orders to a Delta Silver table with schema checks.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Lakehouse loading writes files and commits transactional table metadata through supported formats such as Delta Lake, preserving consistent snapshots.
- Write cleaned orders to a Delta Silver table with schema checks.
