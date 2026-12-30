---
id: c21-t027
title: "Reprocessing failed loads"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, reprocessing-failed-loads]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t026]
related: [c21-t028]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Reprocessing failed loads**

## Short Interview Definition

Reprocessing failed loads uses saved checkpoints, batch identifiers and safe write semantics to retry only incomplete work.

## Technical Definition

Reprocessing failed loads uses saved checkpoints, batch identifiers and safe write semantics to retry only incomplete work.

## Detailed Explanation

Reprocessing failed loads uses saved checkpoints, batch identifiers and safe write semantics to retry only incomplete work.

**Practical situation:** Retry batch 42 after a network failure without reloading previously committed records.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Retry batch 42 after a network failure without reloading previously committed records.

## Why It Matters

Reprocessing failed loads uses saved checkpoints, batch identifiers and safe write semantics to retry only incomplete work. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Reprocessing failed loads uses saved checkpoints, batch identifiers and safe write semantics to retry only incomplete work.
3. **Output.** Retry batch 42 after a network failure without reloading previously committed records.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **Reprocessing failed loads**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Pipeline Patterns"] --> T(["Reprocessing failed loads"])
  T --> D["What it is<br/>Reprocessing failed loads uses<br/>saved checkpoints, batch<br/>identifiers and safe write<br/>semantics to retry only incomplete<br/>..."]
  T --> W["Why it matters<br/>Reprocessing failed loads uses<br/>saved checkpoints, batch<br/>identifiers and safe write<br/>semantics to ..."]
  D --> E["Real example<br/>Retry batch 42 after a network<br/>failure without reloading<br/>previously committed records."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

Retry batch 42 after a network failure without reloading previously committed records.

## Python Syntax and Verified Output

```python
committed={1,2};pending={2,3}
print(sorted(pending-committed))
```

```text
[3]
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Reprocessing failed loads
> level: Basic | type: Definition

Reprocessing failed loads uses saved checkpoints, batch identifiers and safe write semantics to retry only incomplete work.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Retry batch 42 after a network failure without reloading previously committed records.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Reprocessing failed loads uses saved checkpoints, batch identifiers and safe write semantics to retry only incomplete work. **Example:** Retry batch 42 after a network failure without reloading previously committed records.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Reprocessing failed loads uses saved checkpoints, batch identifiers and safe write semantics to retry only incomplete work.
- Retry batch 42 after a network failure without reloading previously committed records.
