---
id: c21-t038
title: "Audit columns and logging tables"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, audit-columns-and-logging-tables]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t037]
related: [c21-t039]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Audit columns and logging tables**

## Short Interview Definition

Audit columns and logging tables record lineage and execution facts such as batch_id, source_system, ingestion_time, row counts, status and errors.

## Technical Definition

Audit columns and logging tables record lineage and execution facts such as batch_id, source_system, ingestion_time, row counts, status and errors.

## Detailed Explanation

Audit columns and logging tables record lineage and execution facts such as batch_id, source_system, ingestion_time, row counts, status and errors.

**Practical situation:** An audit table records that batch 42 loaded 97 rows and rejected 3.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, An audit table records that batch 42 loaded 97 rows and rejected 3.

## Why It Matters

Audit columns and logging tables record lineage and execution facts such as batch_id, source_system, ingestion_time, row counts, status and errors. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Audit columns and logging tables record lineage and execution facts such as batch_id, source_system, ingestion_time, row counts, status and errors.
3. **Output.** An audit table records that batch 42 loaded 97 rows and rejected 3.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **Audit columns and logging tables**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Reliability"] --> T(["Audit columns and logging<br/>tables"])
  T --> D["What it is<br/>Audit columns and logging tables<br/>record lineage and execution facts<br/>such as batch_id, source_system,<br/>ingestion_time ..."]
  T --> W["Why it matters<br/>Audit columns and logging tables<br/>record lineage and execution facts<br/>such as batch_id ..."]
  D --> E["Real example<br/>An audit table records that batch<br/>42 loaded 97 rows and rejected 3."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

An audit table records that batch 42 loaded 97 rows and rejected 3.

## Python Syntax and Verified Output

```python
audit={"batch_id":42,"accepted":97,"rejected":3}
print(audit["batch_id"])
```

```text
42
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Audit columns and logging tables
> level: Basic | type: Definition

Audit columns and logging tables record lineage and execution facts such as batch_id, source_system, ingestion_time, row counts, status and errors.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

An audit table records that batch 42 loaded 97 rows and rejected 3.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Audit columns and logging tables record lineage and execution facts such as batch_id, source_system, ingestion_time, row counts, status and errors. **Example:** An audit table records that batch 42 loaded 97 rows and rejected 3.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Audit columns and logging tables record lineage and execution facts such as batch_id, source_system, ingestion_time, row counts, status and errors.
- An audit table records that batch 42 loaded 97 rows and rejected 3.
