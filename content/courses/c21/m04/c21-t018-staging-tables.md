---
id: c21-t018
title: "Staging tables"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, staging-tables]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t017]
related: [c21-t019]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Staging tables**

## Short Interview Definition

A staging table holds intermediate data for validation, reconciliation and controlled merge into final tables.

## Technical Definition

A staging table holds intermediate data for validation, reconciliation and controlled merge into final tables.

## Detailed Explanation

A staging table holds intermediate data for validation, reconciliation and controlled merge into final tables.

**Practical situation:** Load raw order rows into staging_orders, then validate and merge into orders.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Load raw order rows into staging_orders, then validate and merge into orders.

## Why It Matters

A staging table holds intermediate data for validation, reconciliation and controlled merge into final tables. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: A staging table holds intermediate data for validation, reconciliation and controlled merge into final tables.
3. **Output.** Load raw order rows into staging_orders, then validate and merge into orders.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **Staging tables**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Loading"] --> T(["Staging tables"])
  T --> D["What it is<br/>A staging table holds intermediate<br/>data for validation,<br/>reconciliation and controlled<br/>merge into final tables."]
  T --> W["Why it matters<br/>A staging table holds intermediate<br/>data for validation,<br/>reconciliation and controlled<br/>merge into ..."]
  D --> E["Real example<br/>Load raw order rows into<br/>staging_orders, then validate and<br/>merge into orders."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

Load raw order rows into staging_orders, then validate and merge into orders.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Staging tables
> level: Basic | type: Definition

A staging table holds intermediate data for validation, reconciliation and controlled merge into final tables.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Load raw order rows into staging_orders, then validate and merge into orders.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** A staging table holds intermediate data for validation, reconciliation and controlled merge into final tables. **Example:** Load raw order rows into staging_orders, then validate and merge into orders.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- A staging table holds intermediate data for validation, reconciliation and controlled merge into final tables.
- Load raw order rows into staging_orders, then validate and merge into orders.
