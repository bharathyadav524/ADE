---
id: c26-t009
title: "What is a watermark?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, what-is-a-watermark]
objectives:
  - "Explain What is a watermark? in an interview."
  - "Apply it in a failure-safe streaming design."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Streaming course review draft.
---
## Interview Question

**What is a watermark?**

## Short Interview Definition

A watermark is a processor's estimate of how far event time has progressed, used to limit how long it retains state for late data.

## Technical Definition

For a maximum event timestamp T and delay D, a common policy advances watermark toward T-D; exact semantics depend on engine and source.

## Detailed Explanation

A watermark is a processor's estimate of how far event time has progressed, used to limit how long it retains state for late data.

**Internal mechanism:** For a maximum event timestamp T and delay D, a common policy advances watermark toward T-D; exact semantics depend on engine and source.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. A 10-minute watermark lets delayed orders update windows while bounding memory.

## Simple Explanation

Imagine an ongoing feed of records. For what is a watermark?, the important idea is: A watermark is a processor's estimate of how far event time has progressed, used to limit how long it retains state for late data.

## Why It Matters

A 10-minute watermark lets delayed orders update windows while bounding memory.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. For a maximum event timestamp T and delay D, a common policy advances watermark toward T-D; exact semantics depend on engine and source.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **What is a watermark?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  WM[("control table<br/>last_watermark = 2026-12-01")] --> Q["SELECT * FROM src<br/>WHERE modified > last_watermark"]
  Q --> LOAD["load changed rows<br/>(MERGE / upsert)"]
  LOAD --> UPD["update watermark = MAX(modified)<br/>only after success"]
  UPD --> WM
```

## Real-World Example

A 10-minute watermark lets delayed orders update windows while bounding memory.

## Platform Syntax Reference

```python
stream.withWatermark("event_time", "10 minutes").groupBy(window("event_time", "5 minutes")).count()
```

**Not executed:** Reference syntax; test with your Spark/Kafka/Azure version, schemas and permissions.

## Common Mistakes

- Interpreting watermark as a guarantee that no later event can arrive.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Interpreting watermark as a guarantee that no later event can arrive. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: What is a watermark??
> level: Basic | type: Definition

A watermark is a processor's estimate of how far event time has progressed, used to limit how long it retains state for late data.

### Q: How does it work internally?
> level: Intermediate | type: Definition

For a maximum event timestamp T and delay D, a common policy advances watermark toward T-D; exact semantics depend on engine and source.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

A 10-minute watermark lets delayed orders update windows while bounding memory. Prevent this failure: Interpreting watermark as a guarantee that no later event can arrive.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for what is a watermark??</summary>

**Answer:** Interpreting watermark as a guarantee that no later event can arrive.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for what is a watermark?.
2. Explain how you would test this case: A 10-minute watermark lets delayed orders update windows while bounding memory.

## Summary

- A watermark is a processor's estimate of how far event time has progressed, used to limit how long it retains state for late data.
- For a maximum event timestamp T and delay D, a common policy advances watermark toward T-D; exact semantics depend on engine and source.
- **Watch out:** Interpreting watermark as a guarantee that no later event can arrive.
