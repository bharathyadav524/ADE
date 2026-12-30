---
id: c21-t019
title: "Bulk loading"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, bulk-loading]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t018]
related: [c21-t020]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Bulk loading**

## Short Interview Definition

Bulk loading transfers many records efficiently using batched operations or database-native loaders rather than one transaction per row.

## Technical Definition

Bulk loading transfers many records efficiently using batched operations or database-native loaders rather than one transaction per row.

## Detailed Explanation

Bulk loading transfers many records efficiently using batched operations or database-native loaders rather than one transaction per row.

**Practical situation:** Load 100,000 records using COPY or bulk insert with error reporting.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Load 100,000 records using COPY or bulk insert with error reporting.

## Why It Matters

Bulk loading transfers many records efficiently using batched operations or database-native loaders rather than one transaction per row. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Bulk loading transfers many records efficiently using batched operations or database-native loaders rather than one transaction per row.
3. **Output.** Load 100,000 records using COPY or bulk insert with error reporting.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **Bulk loading**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Loading"] --> T(["Bulk loading"])
  T --> D["What it is<br/>Bulk loading transfers many<br/>records efficiently using batched<br/>operations or database-native<br/>loaders rather than one ..."]
  T --> W["Why it matters<br/>Bulk loading transfers many<br/>records efficiently using batched<br/>operations or database-native<br/>loaders ..."]
  D --> E["Real example<br/>Load 100,000 records using COPY or<br/>bulk insert with error reporting."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

Load 100,000 records using COPY or bulk insert with error reporting.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Bulk loading
> level: Basic | type: Definition

Bulk loading transfers many records efficiently using batched operations or database-native loaders rather than one transaction per row.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Load 100,000 records using COPY or bulk insert with error reporting.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Bulk loading transfers many records efficiently using batched operations or database-native loaders rather than one transaction per row. **Example:** Load 100,000 records using COPY or bulk insert with error reporting.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Bulk loading transfers many records efficiently using batched operations or database-native loaders rather than one transaction per row.
- Load 100,000 records using COPY or bulk insert with error reporting.
