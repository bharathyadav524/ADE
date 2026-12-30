---
id: c26-t002
title: "Batch vs streaming"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, batch-vs-streaming]
objectives:
  - "Explain Batch vs streaming in an interview."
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

**Batch vs streaming**

## Short Interview Definition

Batch processes bounded datasets on a schedule; streaming incrementally processes unbounded arrivals with lower latency.

## Technical Definition

Batch can recompute complete partitions; streaming tracks progress, state and event-time boundaries across many small executions.

## Detailed Explanation

Batch processes bounded datasets on a schedule; streaming incrementally processes unbounded arrivals with lower latency.

**Internal mechanism:** Batch can recompute complete partitions; streaming tracks progress, state and event-time boundaries across many small executions.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Use nightly batch for historical reports and streaming for live fraud alerts.

## Simple Explanation

Imagine an ongoing feed of records. For batch vs streaming, the important idea is: Batch processes bounded datasets on a schedule; streaming incrementally processes unbounded arrivals with lower latency.

## Why It Matters

Use nightly batch for historical reports and streaming for live fraud alerts.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Batch can recompute complete partitions; streaming tracks progress, state and event-time boundaries across many small executions.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **Batch vs streaming** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph B["Batch"]
    F[("files for the day")] --> J["job at 02:00"] --> R1["report ready next morning"]
  end
  subgraph S["Streaming"]
    E["events continuously"] --> P["stream processor"] --> R2["dashboard updated in seconds"]
  end
```

## Real-World Example

Use nightly batch for historical reports and streaming for live fraud alerts.

## Common Mistakes

- Assuming streaming is automatically cheaper or more accurate than batch.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Assuming streaming is automatically cheaper or more accurate than batch. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: Batch vs streaming?
> level: Basic | type: Definition

Batch processes bounded datasets on a schedule; streaming incrementally processes unbounded arrivals with lower latency.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Batch can recompute complete partitions; streaming tracks progress, state and event-time boundaries across many small executions.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Use nightly batch for historical reports and streaming for live fraud alerts. Prevent this failure: Assuming streaming is automatically cheaper or more accurate than batch.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for batch vs streaming?</summary>

**Answer:** Assuming streaming is automatically cheaper or more accurate than batch.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for batch vs streaming.
2. Explain how you would test this case: Use nightly batch for historical reports and streaming for live fraud alerts.

## Summary

- Batch processes bounded datasets on a schedule; streaming incrementally processes unbounded arrivals with lower latency.
- Batch can recompute complete partitions; streaming tracks progress, state and event-time boundaries across many small executions.
- **Watch out:** Assuming streaming is automatically cheaper or more accurate than batch.
