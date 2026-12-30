---
id: c21-t016
title: "Where to transform (source, staging, warehouse)"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, where-to-transform-source-staging-warehouse]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t015]
related: [c21-t017]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Where to transform (source, staging, warehouse)**

## Short Interview Definition

Transformation can run at source, staging or target: source pushdown reduces movement, staging isolates work, and warehouse/lakehouse ELT exploits scalable target compute.

## Technical Definition

Transformation can run at source, staging or target: source pushdown reduces movement, staging isolates work, and warehouse/lakehouse ELT exploits scalable target compute.

## Detailed Explanation

Transformation can run at source, staging or target: source pushdown reduces movement, staging isolates work, and warehouse/lakehouse ELT exploits scalable target compute.

**Practical situation:** Filter rows in source SQL, standardize in staging and aggregate in the lakehouse.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Filter rows in source SQL, standardize in staging and aggregate in the lakehouse.

## Why It Matters

Transformation can run at source, staging or target: source pushdown reduces movement, staging isolates work, and warehouse/lakehouse ELT exploits scalable target compute. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Transformation can run at source, staging or target: source pushdown reduces movement, staging isolates work, and warehouse/lakehouse ELT exploits scalable target compute.
3. **Output.** Filter rows in source SQL, standardize in staging and aggregate in the lakehouse.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **Where to transform (source, staging, warehouse)**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Transformation"] --> T(["Where to transform (source,<br/>staging, warehouse)"])
  T --> D["What it is<br/>Transformation can run at source,<br/>staging or target: source pushdown<br/>reduces movement, staging isolates<br/>work, and ..."]
  T --> W["Why it matters<br/>Transformation can run at source,<br/>staging or target: source pushdown<br/>reduces movement, staging ..."]
  D --> E["Real example<br/>Filter rows in source SQL,<br/>standardize in staging and<br/>aggregate in the lakehouse."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

Filter rows in source SQL, standardize in staging and aggregate in the lakehouse.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Where to transform (source, staging, warehouse)
> level: Basic | type: Definition

Transformation can run at source, staging or target: source pushdown reduces movement, staging isolates work, and warehouse/lakehouse ELT exploits scalable target compute.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Filter rows in source SQL, standardize in staging and aggregate in the lakehouse.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Transformation can run at source, staging or target: source pushdown reduces movement, staging isolates work, and warehouse/lakehouse ELT exploits scalable target compute. **Example:** Filter rows in source SQL, standardize in staging and aggregate in the lakehouse.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Transformation can run at source, staging or target: source pushdown reduces movement, staging isolates work, and warehouse/lakehouse ELT exploits scalable target compute.
- Filter rows in source SQL, standardize in staging and aggregate in the lakehouse.
