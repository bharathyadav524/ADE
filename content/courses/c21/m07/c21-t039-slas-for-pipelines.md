---
id: c21-t039
title: "SLAs for pipelines"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, slas-for-pipelines]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t038]
related: [c21-t040]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**SLAs for pipelines**

## Short Interview Definition

A pipeline service-level agreement (SLA) defines expected delivery time, freshness, availability or quality targets and how breaches are detected and handled.

## Technical Definition

A pipeline service-level agreement (SLA) defines expected delivery time, freshness, availability or quality targets and how breaches are detected and handled.

## Detailed Explanation

A pipeline service-level agreement (SLA) defines expected delivery time, freshness, availability or quality targets and how breaches are detected and handled.

**Practical situation:** Daily revenue must be available by 08:00 with at least 99.5% completeness.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Daily revenue must be available by 08:00 with at least 99.5% completeness.

## Why It Matters

A pipeline service-level agreement (SLA) defines expected delivery time, freshness, availability or quality targets and how breaches are detected and handled. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: A pipeline service-level agreement (SLA) defines expected delivery time, freshness, availability or quality targets and how breaches are detected and handled.
3. **Output.** Daily revenue must be available by 08:00 with at least 99.5% completeness.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **SLAs for pipelines**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Reliability"] --> T(["SLAs for pipelines"])
  T --> D["What it is<br/>A pipeline service-level agreement<br/>(SLA) defines expected delivery<br/>time, freshness, availability or<br/>quality targets and ..."]
  T --> W["Why it matters<br/>A pipeline service-level agreement<br/>(SLA) defines expected delivery<br/>time, freshness, availability or<br/>..."]
  D --> E["Real example<br/>Daily revenue must be available by<br/>08:00 with at least 99.5%<br/>completeness."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

Daily revenue must be available by 08:00 with at least 99.5% completeness.

## Python Syntax and Verified Output

```python
deadline_hour,completion_hour=8,7
print(completion_hour<=deadline_hour)
```

```text
True
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: SLAs for pipelines
> level: Basic | type: Definition

A pipeline service-level agreement (SLA) defines expected delivery time, freshness, availability or quality targets and how breaches are detected and handled.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Daily revenue must be available by 08:00 with at least 99.5% completeness.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** A pipeline service-level agreement (SLA) defines expected delivery time, freshness, availability or quality targets and how breaches are detected and handled. **Example:** Daily revenue must be available by 08:00 with at least 99.5% completeness.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- A pipeline service-level agreement (SLA) defines expected delivery time, freshness, availability or quality targets and how breaches are detected and handled.
- Daily revenue must be available by 08:00 with at least 99.5% completeness.
