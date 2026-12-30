---
id: c26-t010
title: "Late data handling"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, late-data-handling]
objectives:
  - "Explain Late data handling in an interview."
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

**Late data handling**

## Short Interview Definition

Late data arrives after the processor has advanced past its event-time position; policies decide whether to update, discard or route it.

## Technical Definition

Use watermarks, allowed lateness, correction/retraction outputs or a quarantine/reconciliation table.

## Detailed Explanation

Late data arrives after the processor has advanced past its event-time position; policies decide whether to update, discard or route it.

**Internal mechanism:** Use watermarks, allowed lateness, correction/retraction outputs or a quarantine/reconciliation table.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Reconcile mobile purchases arriving hours late with a nightly correction job.

## Simple Explanation

Imagine an ongoing feed of records. For late data handling, the important idea is: Late data arrives after the processor has advanced past its event-time position; policies decide whether to update, discard or route it.

## Why It Matters

Reconcile mobile purchases arriving hours late with a nightly correction job.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Use watermarks, allowed lateness, correction/retraction outputs or a quarantine/reconciliation table.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **Late data handling** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  E["event created 10:00:05<br/>(event time)"] --> N["network delay"] --> P["arrives 10:03:00<br/>(processing time)"]
  WM["watermark = max event time - 5 min"] --> D{"event older than watermark?"}
  P --> D
  D -->|"no"| IN["included in window"]
  D -->|"yes"| DROP["dropped / side output"]
```

## Real-World Example

Reconcile mobile purchases arriving hours late with a nightly correction job.

## Common Mistakes

- Silently dropping late events that affect financial totals.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Silently dropping late events that affect financial totals. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: Late data handling?
> level: Basic | type: Definition

Late data arrives after the processor has advanced past its event-time position; policies decide whether to update, discard or route it.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Use watermarks, allowed lateness, correction/retraction outputs or a quarantine/reconciliation table.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Reconcile mobile purchases arriving hours late with a nightly correction job. Prevent this failure: Silently dropping late events that affect financial totals.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for late data handling?</summary>

**Answer:** Silently dropping late events that affect financial totals.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for late data handling.
2. Explain how you would test this case: Reconcile mobile purchases arriving hours late with a nightly correction job.

## Summary

- Late data arrives after the processor has advanced past its event-time position; policies decide whether to update, discard or route it.
- Use watermarks, allowed lateness, correction/retraction outputs or a quarantine/reconciliation table.
- **Watch out:** Silently dropping late events that affect financial totals.
