---
id: c26-t008
title: "Tumbling, sliding and session windows"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, tumbling-sliding-and-session-windows]
objectives:
  - "Explain Tumbling, sliding and session windows in an interview."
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

**Tumbling, sliding and session windows**

## Short Interview Definition

Tumbling windows do not overlap, sliding windows overlap, and session windows group activity separated by inactivity gaps.

## Technical Definition

Tumbling [0,5),[5,10); sliding width 10/slide 5; sessions merge events while gaps remain below threshold.

## Detailed Explanation

Tumbling windows do not overlap, sliding windows overlap, and session windows group activity separated by inactivity gaps.

**Internal mechanism:** Tumbling [0,5),[5,10); sliding width 10/slide 5; sessions merge events while gaps remain below threshold.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Use sessions for website visits, sliding windows for moving error rates and tumbling for fixed billing intervals.

## Simple Explanation

Imagine an ongoing feed of records. For tumbling, sliding and session windows, the important idea is: Tumbling windows do not overlap, sliding windows overlap, and session windows group activity separated by inactivity gaps.

## Why It Matters

Use sessions for website visits, sliding windows for moving error rates and tumbling for fixed billing intervals.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Tumbling [0,5),[5,10); sliding width 10/slide 5; sessions merge events while gaps remain below threshold.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **Tumbling, sliding and session windows** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  EV["events 10:00:05, 10:00:40, 10:01:10"] --> TW["tumbling 1-min windows"]
  TW --> W1["10:00-10:01: 2 events"]
  TW --> W2["10:01-10:02: 1 event"]
  SL["sliding 2 min every 1 min: windows overlap"] -.-> TW
  SE["session: closes after inactivity gap"] -.-> TW
```

## Real-World Example

Use sessions for website visits, sliding windows for moving error rates and tumbling for fixed billing intervals.

## Platform Syntax Reference

```sql
SELECT window(event_time, "10 minutes", "5 minutes") AS w, COUNT(*) FROM events GROUP BY window(event_time, "10 minutes", "5 minutes")
```

**Not executed:** Reference syntax; test with your Spark/Kafka/Azure version, schemas and permissions.

## Common Mistakes

- Double-counting records across overlapping sliding windows when totals are summed.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Double-counting records across overlapping sliding windows when totals are summed. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: Tumbling, sliding and session windows?
> level: Basic | type: Definition

Tumbling windows do not overlap, sliding windows overlap, and session windows group activity separated by inactivity gaps.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Tumbling [0,5),[5,10); sliding width 10/slide 5; sessions merge events while gaps remain below threshold.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Use sessions for website visits, sliding windows for moving error rates and tumbling for fixed billing intervals. Prevent this failure: Double-counting records across overlapping sliding windows when totals are summed.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for tumbling, sliding and session windows?</summary>

**Answer:** Double-counting records across overlapping sliding windows when totals are summed.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for tumbling, sliding and session windows.
2. Explain how you would test this case: Use sessions for website visits, sliding windows for moving error rates and tumbling for fixed billing intervals.

## Summary

- Tumbling windows do not overlap, sliding windows overlap, and session windows group activity separated by inactivity gaps.
- Tumbling [0,5),[5,10); sliding width 10/slide 5; sessions merge events while gaps remain below threshold.
- **Watch out:** Double-counting records across overlapping sliding windows when totals are summed.
