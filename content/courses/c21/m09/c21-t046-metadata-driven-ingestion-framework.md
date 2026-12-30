---
id: c21-t046
title: "Metadata-driven ingestion framework"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, metadata-driven-ingestion-framework]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t045]
related: [c21-t001]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Metadata-driven ingestion framework**

## Short Interview Definition

A metadata-driven ingestion framework stores per-source configuration and uses shared extraction, validation, loading and audit components to onboard sources without duplicating pipeline code.

## Technical Definition

A metadata-driven ingestion framework stores per-source configuration and uses shared extraction, validation, loading and audit components to onboard sources without duplicating pipeline code.

## Detailed Explanation

A metadata-driven ingestion framework stores per-source configuration and uses shared extraction, validation, loading and audit components to onboard sources without duplicating pipeline code.

**Practical situation:** A configuration table controls ingestion for orders, customers and products.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, A configuration table controls ingestion for orders, customers and products.

## Why It Matters

A metadata-driven ingestion framework stores per-source configuration and uses shared extraction, validation, loading and audit components to onboard sources without duplicating pipeline code. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: A metadata-driven ingestion framework stores per-source configuration and uses shared extraction, validation, loading and audit components to onboard sources without duplicating pipeline code.
3. **Output.** A configuration table controls ingestion for orders, customers and products.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **Metadata-driven ingestion framework**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Pipeline Projects"] --> T(["Metadata-driven ingestion<br/>framework"])
  T --> D["What it is<br/>A metadata-driven ingestion<br/>framework stores per-source<br/>configuration and uses shared<br/>extraction, validation, loading<br/>..."]
  T --> W["Why it matters<br/>A metadata-driven ingestion<br/>framework stores per-source<br/>configuration and uses shared<br/>extraction ..."]
  D --> E["Real example<br/>A configuration table controls<br/>ingestion for orders, customers<br/>and products."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

A configuration table controls ingestion for orders, customers and products.

## Python Syntax and Verified Output

```python
config=[{"entity":"orders"},{"entity":"customers"}]
print([x["entity"] for x in config])
```

```text
['orders', 'customers']
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Metadata-driven ingestion framework
> level: Basic | type: Definition

A metadata-driven ingestion framework stores per-source configuration and uses shared extraction, validation, loading and audit components to onboard sources without duplicating pipeline code.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

A configuration table controls ingestion for orders, customers and products.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** A metadata-driven ingestion framework stores per-source configuration and uses shared extraction, validation, loading and audit components to onboard sources without duplicating pipeline code. **Example:** A configuration table controls ingestion for orders, customers and products.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- A metadata-driven ingestion framework stores per-source configuration and uses shared extraction, validation, loading and audit components to onboard sources without duplicating pipeline code.
- A configuration table controls ingestion for orders, customers and products.
