---
id: c21-t036
title: "Checkpointing"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, checkpointing]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t035]
related: [c21-t037]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Checkpointing**

## Short Interview Definition

Checkpointing records durable progress such as offsets, batch IDs or watermarks so a pipeline can resume without reprocessing committed work incorrectly.

## Technical Definition

Checkpointing records durable progress such as offsets, batch IDs or watermarks so a pipeline can resume without reprocessing committed work incorrectly.

## Detailed Explanation

Checkpointing records durable progress such as offsets, batch IDs or watermarks so a pipeline can resume without reprocessing committed work incorrectly.

**Practical situation:** Store the last committed change sequence after a successful load.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, Store the last committed change sequence after a successful load.

## Why It Matters

Checkpointing records durable progress such as offsets, batch IDs or watermarks so a pipeline can resume without reprocessing committed work incorrectly. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Checkpointing records durable progress such as offsets, batch IDs or watermarks so a pipeline can resume without reprocessing committed work incorrectly.
3. **Output.** Store the last committed change sequence after a successful load.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

This diagram shows how **Checkpointing** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["Kafka / Event Hubs / files"] --> RS["readStream"] --> TR["transform"] --> WS["writeStream"]
  WS --> SINK[("Delta table")]
  WS --> CP[("checkpoint<br/>offsets + state")]
  T["trigger: every 1 min / availableNow"] -.-> WS
```

## Real-World Example

Store the last committed change sequence after a successful load.

## Python Syntax and Verified Output

```python
checkpoint=10;new_offsets=[11,12]
print(max([checkpoint]+new_offsets))
```

```text
12
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Checkpointing
> level: Basic | type: Definition

Checkpointing records durable progress such as offsets, batch IDs or watermarks so a pipeline can resume without reprocessing committed work incorrectly.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

Store the last committed change sequence after a successful load.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Checkpointing records durable progress such as offsets, batch IDs or watermarks so a pipeline can resume without reprocessing committed work incorrectly. **Example:** Store the last committed change sequence after a successful load.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Checkpointing records durable progress such as offsets, batch IDs or watermarks so a pipeline can resume without reprocessing committed work incorrectly.
- Store the last committed change sequence after a successful load.
