---
id: c26-t006
title: "Event time vs processing time"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, event-time-vs-processing-time]
objectives:
  - "Explain Event time vs processing time in an interview."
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

**Event time vs processing time**

## Short Interview Definition

Event time is when an event occurred; processing time is when a system handles it.

## Technical Definition

Network delays and retries reorder arrivals; event-time windows use embedded timestamps while processing-time windows use local execution clocks.

## Detailed Explanation

Event time is when an event occurred; processing time is when a system handles it.

**Internal mechanism:** Network delays and retries reorder arrivals; event-time windows use embedded timestamps while processing-time windows use local execution clocks.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. A purchase made at 10:01 arrives at 10:08 after a mobile-network outage.

## Simple Explanation

Imagine an ongoing feed of records. For event time vs processing time, the important idea is: Event time is when an event occurred; processing time is when a system handles it.

## Why It Matters

A purchase made at 10:01 arrives at 10:08 after a mobile-network outage.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Network delays and retries reorder arrivals; event-time windows use embedded timestamps while processing-time windows use local execution clocks.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **Event time vs processing time** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  E["event created 10:00:05<br/>(event time)"] --> N["network delay"] --> P["arrives 10:03:00<br/>(processing time)"]
  WM["watermark = max event time - 5 min"] --> D{"event older than watermark?"}
  P --> D
  D -->|"no"| IN["included in window"]
  D -->|"yes"| DROP["dropped / side output"]
```

## Real-World Example

A purchase made at 10:01 arrives at 10:08 after a mobile-network outage.

## Common Mistakes

- Using processing time for financial windows that require transaction time.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Using processing time for financial windows that require transaction time. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: Event time vs processing time?
> level: Basic | type: Definition

Event time is when an event occurred; processing time is when a system handles it.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Network delays and retries reorder arrivals; event-time windows use embedded timestamps while processing-time windows use local execution clocks.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

A purchase made at 10:01 arrives at 10:08 after a mobile-network outage. Prevent this failure: Using processing time for financial windows that require transaction time.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for event time vs processing time?</summary>

**Answer:** Using processing time for financial windows that require transaction time.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for event time vs processing time.
2. Explain how you would test this case: A purchase made at 10:01 arrives at 10:08 after a mobile-network outage.

## Summary

- Event time is when an event occurred; processing time is when a system handles it.
- Network delays and retries reorder arrivals; event-time windows use embedded timestamps while processing-time windows use local execution clocks.
- **Watch out:** Using processing time for financial windows that require transaction time.
