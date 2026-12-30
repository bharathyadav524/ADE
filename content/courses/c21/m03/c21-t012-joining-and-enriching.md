---
id: c21-t012
title: "Joining and enriching"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, joining-and-enriching]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t011]
related: [c21-t013]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Joining and enriching**

## Short Interview Definition

Joining combines records on defined keys, while enrichment adds reference attributes; validate join cardinality to prevent accidental multiplication.

## Technical Definition

Joining combines records on defined keys, while enrichment adds reference attributes; validate join cardinality to prevent accidental multiplication.

## Detailed Explanation

Joining combines records on defined keys, while enrichment adds reference attributes; validate join cardinality to prevent accidental multiplication.

**Practical situation:** Join orders with customer city using a unique customer_id key.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Join orders with customer city using a unique customer_id key.

## Why It Matters

Joining combines records on defined keys, while enrichment adds reference attributes; validate join cardinality to prevent accidental multiplication. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Joining combines records on defined keys, while enrichment adds reference attributes; validate join cardinality to prevent accidental multiplication.
3. **Output.** Join orders with customer city using a unique customer_id key.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **Joining and enriching**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Transformation"] --> T(["Joining and enriching"])
  T --> D["What it is<br/>Joining combines records on<br/>defined keys, while enrichment<br/>adds reference attributes,<br/>validate join cardinality to ..."]
  T --> W["Why it matters<br/>Joining combines records on<br/>defined keys, while enrichment<br/>adds reference attributes,<br/>validate join ..."]
  D --> E["Real example<br/>Join orders with customer city<br/>using a unique customer_id key."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

Join orders with customer city using a unique customer_id key.

## Python Syntax and Verified Output

```python
orders=[{"customer_id":1,"amount":20}]
customers={1:"Asha"}
print([(customers[o["customer_id"]],o["amount"]) for o in orders])
```

```text
[('Asha', 20)]
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Joining and enriching
> level: Basic | type: Definition

Joining combines records on defined keys, while enrichment adds reference attributes; validate join cardinality to prevent accidental multiplication.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Join orders with customer city using a unique customer_id key.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Joining combines records on defined keys, while enrichment adds reference attributes; validate join cardinality to prevent accidental multiplication. **Example:** Join orders with customer city using a unique customer_id key.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Joining combines records on defined keys, while enrichment adds reference attributes; validate join cardinality to prevent accidental multiplication.
- Join orders with customer city using a unique customer_id key.
