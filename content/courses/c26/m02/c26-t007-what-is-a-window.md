---
id: c26-t007
title: "What is a window?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, what-is-a-window]
objectives:
  - "Explain What is a window? in an interview."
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

**What is a window?**

## Short Interview Definition

A window groups events into bounded time intervals so an unbounded stream can be aggregated.

## Technical Definition

A processor assigns records to time intervals, maintains state by window/key and emits updates or final results under watermark/output rules.

## Detailed Explanation

A window groups events into bounded time intervals so an unbounded stream can be aggregated.

**Internal mechanism:** A processor assigns records to time intervals, maintains state by window/key and emits updates or final results under watermark/output rules.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Count orders in each five-minute interval by store.

## Simple Explanation

Imagine an ongoing feed of records. For what is a window?, the important idea is: A window groups events into bounded time intervals so an unbounded stream can be aggregated.

## Why It Matters

Count orders in each five-minute interval by store.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. A processor assigns records to time intervals, maintains state by window/key and emits updates or final results under watermark/output rules.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **What is a window?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  EV["events 10:00:05, 10:00:40, 10:01:10"] --> TW["tumbling 1-min windows"]
  TW --> W1["10:00-10:01: 2 events"]
  TW --> W2["10:01-10:02: 1 event"]
  SL["sliding 2 min every 1 min: windows overlap"] -.-> TW
  SE["session: closes after inactivity gap"] -.-> TW
```

## Real-World Example

Count orders in each five-minute interval by store.

## Common Mistakes

- Forgetting that late events may update an already emitted window.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Forgetting that late events may update an already emitted window. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: What is a window??
> level: Basic | type: Definition

A window groups events into bounded time intervals so an unbounded stream can be aggregated.

### Q: How does it work internally?
> level: Intermediate | type: Definition

A processor assigns records to time intervals, maintains state by window/key and emits updates or final results under watermark/output rules.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Count orders in each five-minute interval by store. Prevent this failure: Forgetting that late events may update an already emitted window.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for what is a window??</summary>

**Answer:** Forgetting that late events may update an already emitted window.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for what is a window?.
2. Explain how you would test this case: Count orders in each five-minute interval by store.

## Summary

- A window groups events into bounded time intervals so an unbounded stream can be aggregated.
- A processor assigns records to time intervals, maintains state by window/key and emits updates or final results under watermark/output rules.
- **Watch out:** Forgetting that late events may update an already emitted window.
