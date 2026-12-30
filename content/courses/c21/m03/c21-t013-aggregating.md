---
id: c21-t013
title: "Aggregating"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, aggregating]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t012]
related: [c21-t014]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Aggregating**

## Short Interview Definition

Aggregation groups records and calculates measures such as counts, sums or averages at a declared output grain.

## Technical Definition

Aggregation groups records and calculates measures such as counts, sums or averages at a declared output grain.

## Detailed Explanation

Aggregation groups records and calculates measures such as counts, sums or averages at a declared output grain.

**Practical situation:** Compute revenue by customer and order_date.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Compute revenue by customer and order_date.

## Why It Matters

Aggregation groups records and calculates measures such as counts, sums or averages at a declared output grain. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Aggregation groups records and calculates measures such as counts, sums or averages at a declared output grain.
3. **Output.** Compute revenue by customer and order_date.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **Aggregating**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Transformation"] --> T(["Aggregating"])
  T --> D["What it is<br/>Aggregation groups records and<br/>calculates measures such as<br/>counts, sums or averages at a<br/>declared output grain."]
  T --> W["Why it matters<br/>Aggregation groups records and<br/>calculates measures such as<br/>counts, sums or averages at a<br/>declared ..."]
  D --> E["Real example<br/>Compute revenue by customer and<br/>order_date."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

Compute revenue by customer and order_date.

## Python Syntax and Verified Output

```python
rows=[{"city":"HYD","amount":20},{"city":"HYD","amount":30}]
print(sum(r["amount"] for r in rows if r["city"]=="HYD"))
```

```text
50
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Aggregating
> level: Basic | type: Definition

Aggregation groups records and calculates measures such as counts, sums or averages at a declared output grain.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Compute revenue by customer and order_date.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Aggregation groups records and calculates measures such as counts, sums or averages at a declared output grain. **Example:** Compute revenue by customer and order_date.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Aggregation groups records and calculates measures such as counts, sums or averages at a declared output grain.
- Compute revenue by customer and order_date.
