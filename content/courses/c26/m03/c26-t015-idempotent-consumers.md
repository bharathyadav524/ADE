---
id: c26-t015
title: "Idempotent consumers"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, idempotent-consumers]
objectives:
  - "Explain Idempotent consumers in an interview."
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

**Idempotent consumers**

## Short Interview Definition

An idempotent consumer produces the same final state when the same event is processed more than once.

## Technical Definition

Store processed event IDs with atomic business updates, or MERGE by stable keys and event version; guard against out-of-order updates.

## Detailed Explanation

An idempotent consumer produces the same final state when the same event is processed more than once.

**Internal mechanism:** Store processed event IDs with atomic business updates, or MERGE by stable keys and event version; guard against out-of-order updates.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Replay OrderUpdated twice without charging a customer twice.

## Simple Explanation

Imagine an ongoing feed of records. For idempotent consumers, the important idea is: An idempotent consumer produces the same final state when the same event is processed more than once.

## Why It Matters

Replay OrderUpdated twice without charging a customer twice.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Store processed event IDs with atomic business updates, or MERGE by stable keys and event version; guard against out-of-order updates.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **Idempotent consumers** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  RUN1["run 1 for date 2026-12-01"] --> W["overwrite partition / MERGE on key"]
  RUN2["re-run same date"] --> W
  W --> T[("table: same result, no duplicates")]
```

## Real-World Example

Replay OrderUpdated twice without charging a customer twice.

## Platform Syntax Reference

```sql
MERGE INTO silver.orders t USING updates s ON t.order_id=s.order_id WHEN MATCHED AND s.version>t.version THEN UPDATE SET * WHEN NOT MATCHED THEN INSERT *
```

**Not executed:** Reference syntax; test with your Spark/Kafka/Azure version, schemas and permissions.

## Common Mistakes

- Checking duplicates separately from writing, creating a race condition.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Checking duplicates separately from writing, creating a race condition. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: Idempotent consumers?
> level: Basic | type: Definition

An idempotent consumer produces the same final state when the same event is processed more than once.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Store processed event IDs with atomic business updates, or MERGE by stable keys and event version; guard against out-of-order updates.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Replay OrderUpdated twice without charging a customer twice. Prevent this failure: Checking duplicates separately from writing, creating a race condition.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for idempotent consumers?</summary>

**Answer:** Checking duplicates separately from writing, creating a race condition.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for idempotent consumers.
2. Explain how you would test this case: Replay OrderUpdated twice without charging a customer twice.

## Summary

- An idempotent consumer produces the same final state when the same event is processed more than once.
- Store processed event IDs with atomic business updates, or MERGE by stable keys and event version; guard against out-of-order updates.
- **Watch out:** Checking duplicates separately from writing, creating a race condition.
