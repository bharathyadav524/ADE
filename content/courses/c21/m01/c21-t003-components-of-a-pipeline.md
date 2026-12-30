---
id: c21-t003
title: "Components of a pipeline"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, components-of-a-pipeline]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t002]
related: [c21-t004]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Components of a pipeline**

## Short Interview Definition

Pipeline components include sources, connectors, staging, transformation engines, sinks, orchestration, metadata, validation and observability.

## Technical Definition

Pipeline components include sources, connectors, staging, transformation engines, sinks, orchestration, metadata, validation and observability.

## Detailed Explanation

Pipeline components include sources, connectors, staging, transformation engines, sinks, orchestration, metadata, validation and observability.

**Practical situation:** An API connector fetches orders, a Spark job cleans them and a scheduler tracks the run.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, An API connector fetches orders, a Spark job cleans them and a scheduler tracks the run.

## Why It Matters

Pipeline components include sources, connectors, staging, transformation engines, sinks, orchestration, metadata, validation and observability. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Pipeline components include sources, connectors, staging, transformation engines, sinks, orchestration, metadata, validation and observability.
3. **Output.** An API connector fetches orders, a Spark job cleans them and a scheduler tracks the run.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **Components of a pipeline**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Pipeline Fundamentals"] --> T(["Components of a pipeline"])
  T --> D["What it is<br/>Pipeline components include<br/>sources, connectors, staging,<br/>transformation engines, sinks,<br/>orchestration, metadata ..."]
  T --> W["Why it matters<br/>Pipeline components include<br/>sources, connectors, staging,<br/>transformation engines, sinks ..."]
  D --> E["Real example<br/>An API connector fetches orders, a<br/>Spark job cleans them and a<br/>scheduler tracks the run."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Real-World Example

An API connector fetches orders, a Spark job cleans them and a scheduler tracks the run.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Components of a pipeline
> level: Basic | type: Definition

Pipeline components include sources, connectors, staging, transformation engines, sinks, orchestration, metadata, validation and observability.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

An API connector fetches orders, a Spark job cleans them and a scheduler tracks the run.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Pipeline components include sources, connectors, staging, transformation engines, sinks, orchestration, metadata, validation and observability. **Example:** An API connector fetches orders, a Spark job cleans them and a scheduler tracks the run.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Pipeline components include sources, connectors, staging, transformation engines, sinks, orchestration, metadata, validation and observability.
- An API connector fetches orders, a Spark job cleans them and a scheduler tracks the run.
