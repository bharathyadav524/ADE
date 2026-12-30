---
id: c21-t026
title: "Late-arriving data handling"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [etl, data-pipelines, late-arriving-data-handling]
objectives:
  - Explain the concept accurately in an interview.
  - Identify its place in a reliable data pipeline.
prerequisites: [c21-t025]
related: [c21-t027]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Topic-specific interactive textbook review draft.
---

## Interview Question

**Late-arriving data handling**

## Short Interview Definition

Late-arriving data handling updates the correct event-time period when records arrive after a normal processing window.

## Technical Definition

Late-arriving data handling updates the correct event-time period when records arrive after a normal processing window.

## Detailed Explanation

Late-arriving data handling updates the correct event-time period when records arrive after a normal processing window.

**Practical situation:** A Monday transaction arriving Wednesday updates Monday's revenue partition.

## Simple Explanation

Imagine an orders pipeline moving records from a source into a reliable reporting system. For this topic, A Monday transaction arriving Wednesday updates Monday's revenue partition.

## Why It Matters

Late-arriving data handling updates the correct event-time period when records arrive after a normal processing window. Without proper validation, retry and checkpoint rules, a pipeline may lose records, duplicate them or publish incorrect results.

## How It Works Internally

1. **Input and state.** Identify the source records, business keys and any saved checkpoint.
2. **Process.** Apply the method in the definition: Late-arriving data handling updates the correct event-time period when records arrive after a normal processing window.
3. **Output.** A Monday transaction arriving Wednesday updates Monday's revenue partition.
4. **Verify.** Compare source, accepted, rejected and target counts; inspect failures and audit metadata.

## Visual Explanation

This diagram shows how **Late-arriving data handling** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  E["event created 10:00:05<br/>(event time)"] --> N["network delay"] --> P["arrives 10:03:00<br/>(processing time)"]
  WM["watermark = max event time - 5 min"] --> D{"event older than watermark?"}
  P --> D
  D -->|"no"| IN["included in window"]
  D -->|"yes"| DROP["dropped / side output"]
```

## Real-World Example

A Monday transaction arriving Wednesday updates Monday's revenue partition.

## Python Syntax and Verified Output

```python
events=[{"day":"Mon","arrived":"Wed"}]
print(events[0]["day"])
```

```text
Mon
```

This local example was executed with Python.

## Common Mistakes

- Retrying a write that is not idempotent and producing duplicates.
- Advancing a watermark before the target transaction succeeds.
- Ignoring malformed records, source deletes or late-arriving events.

## Troubleshooting

If a run fails, inspect its run ID, source status, schema, counts, checkpoint, target transaction and error logs. Reproduce the failed batch with a small known dataset and rerun only after verifying that the operation is safe.

## Interview Questions

### Q: Late-arriving data handling
> level: Basic | type: Definition

Late-arriving data handling updates the correct event-time period when records arrive after a normal processing window.

### Q: Explain a practical use case.
> level: Intermediate | type: Scenario-based

A Monday transaction arriving Wednesday updates Monday's revenue partition.

### Q: How would you make this reliable in production?
> level: Advanced | type: Troubleshooting

Use stable keys, validation, durable checkpoints, bounded retries, reconciliation and audit logs as appropriate to the operation.

## Check Your Understanding

<details>
<summary>What does this concept do, and how would you verify it?</summary>

**Answer:** Late-arriving data handling updates the correct event-time period when records arrive after a normal processing window. **Example:** A Monday transaction arriving Wednesday updates Monday's revenue partition.

</details>

## Practice

1. Identify the input, processing step and expected output.
2. Predict how a retry could affect the result.
3. Describe a validation query or count check for this pipeline.

## Summary

- Late-arriving data handling updates the correct event-time period when records arrive after a normal processing window.
- A Monday transaction arriving Wednesday updates Monday's revenue partition.
