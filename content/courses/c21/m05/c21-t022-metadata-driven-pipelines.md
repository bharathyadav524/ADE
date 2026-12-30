---
id: c21-t022
title: "Metadata-driven pipelines"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, metadata-driven-pipelines]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t021]
related: [c21-t023]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Metadata-driven pipelines**

## Short Interview Definition

A metadata-driven pipeline reads source names, mappings, keys and rules from configuration to reuse one ingestion implementation across datasets.

## Technical Definition

A metadata-driven pipeline reads source names, mappings, keys and rules from configuration to reuse one ingestion implementation across datasets.

## Detailed Explanation

A metadata-driven pipeline reads source names, mappings, keys and rules from configuration to reuse one ingestion implementation across datasets.

**Practical situation:** A config table defines source API, target table and watermark field for each entity.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, A config table defines source API, target table and watermark field for each entity.

## Why It Matters

A metadata-driven pipeline reads source names, mappings, keys and rules from configuration to reuse one ingestion implementation across datasets. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: A metadata-driven pipeline reads source names, mappings, keys and rules from configuration to reuse one ingestion implementation across datasets.
3. **Output.** A config table defines source API, target table and watermark field for each entity.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **Metadata-driven pipelines**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Pipeline Patterns"] --> T(["Metadata-driven pipelines"])
  T --> D["What it is<br/>A metadata-driven pipeline reads<br/>source names, mappings, keys and<br/>rules from configuration to reuse<br/>one ingestion ..."]
  T --> W["Why it matters<br/>A metadata-driven pipeline reads<br/>source names, mappings, keys and<br/>rules from configuration to reuse<br/>..."]
  D --> E["Real example<br/>A config table defines source API,<br/>target table and watermark field<br/>for each entity."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

A config table defines source API, target table and watermark field for each entity.

## Python Syntax and Verified Output

```python
config={"entity":"orders","key":"order_id","target":"silver_orders"}
print(config["key"])
```

```text
order_id
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Metadata-driven pipelines
> level: Basic | type: Definition

A metadata-driven pipeline reads source names, mappings, keys and rules from configuration to reuse one ingestion implementation across datasets.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

A config table defines source API, target table and watermark field for each entity.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** A metadata-driven pipeline reads source names, mappings, keys and rules from configuration to reuse one ingestion implementation across datasets. **Example:** A config table defines source API, target table and watermark field for each entity.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- A metadata-driven pipeline reads source names, mappings, keys and rules from configuration to reuse one ingestion implementation across datasets.
- A config table defines source API, target table and watermark field for each entity.
