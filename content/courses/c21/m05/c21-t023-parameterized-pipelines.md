---
id: c21-t023
title: "Parameterized pipelines"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, parameterized-pipelines]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t022]
related: [c21-t024]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Parameterized pipelines**

## Short Interview Definition

Parameterized pipelines accept runtime values such as source path, target name or processing date instead of hard-coding them.

## Technical Definition

Parameterized pipelines accept runtime values such as source path, target name or processing date instead of hard-coding them.

## Detailed Explanation

Parameterized pipelines accept runtime values such as source path, target name or processing date instead of hard-coding them.

**Practical situation:** Run the same pipeline for orders on two different dates.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Run the same pipeline for orders on two different dates.

## Why It Matters

Parameterized pipelines accept runtime values such as source path, target name or processing date instead of hard-coding them. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Parameterized pipelines accept runtime values such as source path, target name or processing date instead of hard-coding them.
3. **Output.** Run the same pipeline for orders on two different dates.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **Parameterized pipelines**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Pipeline Patterns"] --> T(["Parameterized pipelines"])
  T --> D["What it is<br/>Parameterized pipelines accept<br/>runtime values such as source<br/>path, target name or processing<br/>date instead of ..."]
  T --> W["Why it matters<br/>Parameterized pipelines accept<br/>runtime values such as source<br/>path, target name or processing<br/>date ..."]
  D --> E["Real example<br/>Run the same pipeline for orders<br/>on two different dates."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

Run the same pipeline for orders on two different dates.

## Python Syntax and Verified Output

```python
def load(process_date):return "orders_"+process_date
print(load("2026-12-09"))
```

```text
orders_2026-12-09
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Parameterized pipelines
> level: Basic | type: Definition

Parameterized pipelines accept runtime values such as source path, target name or processing date instead of hard-coding them.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Run the same pipeline for orders on two different dates.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Parameterized pipelines accept runtime values such as source path, target name or processing date instead of hard-coding them. **Example:** Run the same pipeline for orders on two different dates.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Parameterized pipelines accept runtime values such as source path, target name or processing date instead of hard-coding them.
- Run the same pipeline for orders on two different dates.
