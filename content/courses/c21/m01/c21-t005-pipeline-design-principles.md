---
id: c21-t005
title: "Pipeline design principles"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, pipeline-design-principles]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t004]
related: [c21-t006]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Pipeline design principles**

## Short Interview Definition

Reliable pipeline design emphasizes explicit schemas, idempotency, restartability, observability, security, data contracts and controlled evolution.

## Technical Definition

Reliable pipeline design emphasizes explicit schemas, idempotency, restartability, observability, security, data contracts and controlled evolution.

## Detailed Explanation

Reliable pipeline design emphasizes explicit schemas, idempotency, restartability, observability, security, data contracts and controlled evolution.

**Practical situation:** A failed batch resumes from its checkpoint without duplicating accepted orders.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, A failed batch resumes from its checkpoint without duplicating accepted orders.

## Why It Matters

Reliable pipeline design emphasizes explicit schemas, idempotency, restartability, observability, security, data contracts and controlled evolution. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Reliable pipeline design emphasizes explicit schemas, idempotency, restartability, observability, security, data contracts and controlled evolution.
3. **Output.** A failed batch resumes from its checkpoint without duplicating accepted orders.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **Pipeline design principles**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Pipeline Fundamentals"] --> T(["Pipeline design principles"])
  T --> D["What it is<br/>Reliable pipeline design<br/>emphasizes explicit schemas,<br/>idempotency, restartability,<br/>observability, security, data ..."]
  T --> W["Why it matters<br/>Reliable pipeline design<br/>emphasizes explicit schemas,<br/>idempotency, restartability,<br/>observability ..."]
  D --> E["Real example<br/>A failed batch resumes from its<br/>checkpoint without duplicating<br/>accepted orders."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

A failed batch resumes from its checkpoint without duplicating accepted orders.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Pipeline design principles
> level: Basic | type: Definition

Reliable pipeline design emphasizes explicit schemas, idempotency, restartability, observability, security, data contracts and controlled evolution.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

A failed batch resumes from its checkpoint without duplicating accepted orders.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Reliable pipeline design emphasizes explicit schemas, idempotency, restartability, observability, security, data contracts and controlled evolution. **Example:** A failed batch resumes from its checkpoint without duplicating accepted orders.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Reliable pipeline design emphasizes explicit schemas, idempotency, restartability, observability, security, data contracts and controlled evolution.
- A failed batch resumes from its checkpoint without duplicating accepted orders.
