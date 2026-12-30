---
id: c26-t032
title: "Stateful aggregations"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, stateful-aggregations]
objectives:
  - "Explain Stateful aggregations in an interview."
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

**Stateful aggregations**

## Short Interview Definition

Stateful aggregation maintains per-key or per-window metrics across successive events.

## Technical Definition

Incremental counts/sums update a state store; watermark and output mode govern eviction and emission.

## Detailed Explanation

Stateful aggregation maintains per-key or per-window metrics across successive events.

**Internal mechanism:** Incremental counts/sums update a state store; watermark and output mode govern eviction and emission.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Track failed payments per merchant in a sliding window.

## Simple Explanation

Imagine an ongoing feed of records. For stateful aggregations, the important idea is: Stateful aggregation maintains per-key or per-window metrics across successive events.

## Why It Matters

Track failed payments per merchant in a sliding window.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Incremental counts/sums update a state store; watermark and output mode govern eviction and emission.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

Concept map for **Stateful aggregations**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Streaming Data Engineering<br/>module: Stream Processing Engines"] --> T(["Stateful aggregations"])
  T --> D["What it is<br/>Incremental counts/sums update a<br/>state store, watermark and output<br/>mode govern eviction and emission."]
  T --> W["Why it matters<br/>Track failed payments per merchant<br/>in a sliding window."]
  D --> E["Real example<br/>Track failed payments per merchant<br/>in a sliding window."]
  D --> M["Watch out<br/>High-cardinality keys and no state<br/>expiration causing memory<br/>pressure."]
```

## Real-World Example

Track failed payments per merchant in a sliding window.

## Platform Syntax Reference

```python
events.withWatermark("event_time", "10 minutes").groupBy("merchant_id", window("event_time", "5 minutes")).count()
```

**Not executed:** Reference syntax; test with your Spark/Kafka/Azure version, schemas and permissions.

## Common Mistakes

- High-cardinality keys and no state expiration causing memory pressure.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** High-cardinality keys and no state expiration causing memory pressure. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: Stateful aggregations?
> level: Basic | type: Definition

Stateful aggregation maintains per-key or per-window metrics across successive events.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Incremental counts/sums update a state store; watermark and output mode govern eviction and emission.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Track failed payments per merchant in a sliding window. Prevent this failure: High-cardinality keys and no state expiration causing memory pressure.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for stateful aggregations?</summary>

**Answer:** High-cardinality keys and no state expiration causing memory pressure.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for stateful aggregations.
2. Explain how you would test this case: Track failed payments per merchant in a sliding window.

## Summary

- Stateful aggregation maintains per-key or per-window metrics across successive events.
- Incremental counts/sums update a state store; watermark and output mode govern eviction and emission.
- **Watch out:** High-cardinality keys and no state expiration causing memory pressure.
