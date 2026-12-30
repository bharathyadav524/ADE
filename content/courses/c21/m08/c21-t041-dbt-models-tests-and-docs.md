---
id: c21-t041
title: "dbt models, tests and docs"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, dbt-models-tests-and-docs]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t040]
related: [c21-t042]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**dbt models, tests and docs**

## Short Interview Definition

dbt models are versioned SQL or Python transformations, tests assert data contracts, and generated docs describe lineage and columns.

## Technical Definition

dbt models are versioned SQL or Python transformations, tests assert data contracts, and generated docs describe lineage and columns.

## Detailed Explanation

dbt models are versioned SQL or Python transformations, tests assert data contracts, and generated docs describe lineage and columns.

**Practical situation:** A uniqueness test ensures order_id is not duplicated in a staging model.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, A uniqueness test ensures order_id is not duplicated in a staging model.

## Why It Matters

dbt models are versioned SQL or Python transformations, tests assert data contracts, and generated docs describe lineage and columns. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: dbt models are versioned SQL or Python transformations, tests assert data contracts, and generated docs describe lineage and columns.
3. **Output.** A uniqueness test ensures order_id is not duplicated in a staging model.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **dbt models, tests and docs**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Tools"] --> T(["dbt models, tests and docs"])
  T --> D["What it is<br/>dbt models are versioned SQL or<br/>Python transformations, tests<br/>assert data contracts, and<br/>generated docs describe ..."]
  T --> W["Why it matters<br/>dbt models are versioned SQL or<br/>Python transformations, tests<br/>assert data contracts, and<br/>generated ..."]
  D --> E["Real example<br/>A uniqueness test ensures order_id<br/>is not duplicated in a staging<br/>model."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

A uniqueness test ensures order_id is not duplicated in a staging model.

## Platform Syntax Reference

```yaml
version: 2
models:
  - name: stg_orders
    columns:
      - name: order_id
        data_tests:
          - not_null
          - unique
```

**Not executed:** Requires a configured external platform and version-specific verification.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: dbt models, tests and docs
> level: Basic | type: Definition

dbt models are versioned SQL or Python transformations, tests assert data contracts, and generated docs describe lineage and columns.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

A uniqueness test ensures order_id is not duplicated in a staging model.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** dbt models are versioned SQL or Python transformations, tests assert data contracts, and generated docs describe lineage and columns. **Example:** A uniqueness test ensures order_id is not duplicated in a staging model.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- dbt models are versioned SQL or Python transformations, tests assert data contracts, and generated docs describe lineage and columns.
- A uniqueness test ensures order_id is not duplicated in a staging model.
