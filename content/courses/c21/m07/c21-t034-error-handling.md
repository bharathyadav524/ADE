---
id: c21-t034
title: "Error handling"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, error-handling]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t033]
related: [c21-t035]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Error handling**

## Short Interview Definition

Pipeline error handling classifies transient infrastructure failures, permanent configuration errors and invalid records, applying appropriate retry, stop or quarantine behavior.

## Technical Definition

Pipeline error handling classifies transient infrastructure failures, permanent configuration errors and invalid records, applying appropriate retry, stop or quarantine behavior.

## Detailed Explanation

Pipeline error handling classifies transient infrastructure failures, permanent configuration errors and invalid records, applying appropriate retry, stop or quarantine behavior.

**Practical situation:** Retry a temporary API timeout but reject a malformed order record.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Retry a temporary API timeout but reject a malformed order record.

## Why It Matters

Pipeline error handling classifies transient infrastructure failures, permanent configuration errors and invalid records, applying appropriate retry, stop or quarantine behavior. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Pipeline error handling classifies transient infrastructure failures, permanent configuration errors and invalid records, applying appropriate retry, stop or quarantine behavior.
3. **Output.** Retry a temporary API timeout but reject a malformed order record.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **Error handling**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Reliability"] --> T(["Error handling"])
  T --> D["What it is<br/>Pipeline error handling classifies<br/>transient infrastructure failures,<br/>permanent configuration errors and<br/>invalid ..."]
  T --> W["Why it matters<br/>Pipeline error handling classifies<br/>transient infrastructure failures,<br/>permanent configuration ..."]
  D --> E["Real example<br/>Retry a temporary API timeout but<br/>reject a malformed order record."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

Retry a temporary API timeout but reject a malformed order record.

## Python Syntax and Verified Output

```python
def parse(x):
    try:return int(x)
    except ValueError:return None
print(parse("bad"))
```

```text
None
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Error handling
> level: Basic | type: Definition

Pipeline error handling classifies transient infrastructure failures, permanent configuration errors and invalid records, applying appropriate retry, stop or quarantine behavior.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Retry a temporary API timeout but reject a malformed order record.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Pipeline error handling classifies transient infrastructure failures, permanent configuration errors and invalid records, applying appropriate retry, stop or quarantine behavior. **Example:** Retry a temporary API timeout but reject a malformed order record.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Pipeline error handling classifies transient infrastructure failures, permanent configuration errors and invalid records, applying appropriate retry, stop or quarantine behavior.
- Retry a temporary API timeout but reject a malformed order record.
