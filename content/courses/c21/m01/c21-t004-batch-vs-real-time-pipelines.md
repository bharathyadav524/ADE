---
id: c21-t004
title: "Batch vs real-time pipelines"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, batch-vs-real-time-pipelines]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t003]
related: [c21-t005]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Batch vs real-time pipelines**

## Short Interview Definition

Batch pipelines process bounded inputs on a schedule, whereas real-time pipelines process events continuously or with low latency and stateful checkpoints.

## Technical Definition

Batch pipelines process bounded inputs on a schedule, whereas real-time pipelines process events continuously or with low latency and stateful checkpoints.

## Detailed Explanation

Batch pipelines process bounded inputs on a schedule, whereas real-time pipelines process events continuously or with low latency and stateful checkpoints.

**Practical situation:** Nightly sales totals are batch; a payment fraud alert is event-driven.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Nightly sales totals are batch; a payment fraud alert is event-driven.

## Why It Matters

Batch pipelines process bounded inputs on a schedule, whereas real-time pipelines process events continuously or with low latency and stateful checkpoints. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Batch pipelines process bounded inputs on a schedule, whereas real-time pipelines process events continuously or with low latency and stateful checkpoints.
3. **Output.** Nightly sales totals are batch; a payment fraud alert is event-driven.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

Concept map for **Batch vs real-time pipelines**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["ETL, ELT & Data Pipelines<br/>module: Pipeline Fundamentals"] --> T(["Batch vs real-time pipelines"])
  T --> A["Batch"]
  T --> B["real-time pipelines"]
  T --> D["What it is<br/>Batch pipelines process bounded<br/>inputs on a schedule, whereas<br/>real-time pipelines process events<br/>continuously or with ..."]
  T --> W["Why it matters<br/>Batch pipelines process bounded<br/>inputs on a schedule, whereas<br/>real-time pipelines process events<br/>..."]
  D --> E["Real example<br/>Nightly sales totals are batch, a<br/>payment fraud alert is<br/>event-driven."]
  D --> M["Watch out<br/>Retrying a write that is not<br/>idempotent and producing<br/>duplicates."]
```

## Comparison Table

| Pattern | Latency | State |
| --- | --- | --- |
| Batch | Minutes/hours | Finite run |
| Streaming | Seconds or less | Offsets/checkpoints |

## Real-World Example

Nightly sales totals are batch; a payment fraud alert is event-driven.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Batch vs real-time pipelines
> level: Basic | type: Definition

Batch pipelines process bounded inputs on a schedule, whereas real-time pipelines process events continuously or with low latency and stateful checkpoints.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Nightly sales totals are batch; a payment fraud alert is event-driven.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Batch pipelines process bounded inputs on a schedule, whereas real-time pipelines process events continuously or with low latency and stateful checkpoints. **Example:** Nightly sales totals are batch; a payment fraud alert is event-driven.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Batch pipelines process bounded inputs on a schedule, whereas real-time pipelines process events continuously or with low latency and stateful checkpoints.
- Nightly sales totals are batch; a payment fraud alert is event-driven.
