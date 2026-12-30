---
id: c26-t018
title: "Topics, partitions, offsets"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, topics-partitions-offsets]
objectives:
  - "Explain Topics, partitions, offsets in an interview."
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

**Topics, partitions, offsets**

## Short Interview Definition

Kafka topics organize records, partitions provide parallelism and offsets identify positions within each partition.

## Technical Definition

Records with the same key generally map to one partition; order is guaranteed within a partition, not across a topic.

## Detailed Explanation

Kafka topics organize records, partitions provide parallelism and offsets identify positions within each partition.

**Internal mechanism:** Records with the same key generally map to one partition; order is guaranteed within a partition, not across a topic.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Partition orders by customer_id to preserve per-customer ordering.

## Simple Explanation

Imagine an ongoing feed of records. For topics, partitions, offsets, the important idea is: Kafka topics organize records, partitions provide parallelism and offsets identify positions within each partition.

## Why It Matters

Partition orders by customer_id to preserve per-customer ordering.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Records with the same key generally map to one partition; order is guaranteed within a partition, not across a topic.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **Topics, partitions, offsets** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  P["producer key=customer_id"] --> H["hash(key) -> partition"]
  H --> P0["partition 0: offsets 0..120"]
  H --> P1["partition 1: offsets 0..98"]
  P0 --> C1["consumer 1 (group A)"]
  P1 --> C2["consumer 2 (group A)"]
  C1 --> CO["commit offset 120"]
```

## Real-World Example

Partition orders by customer_id to preserve per-customer ordering.

## Platform Syntax Reference

```text
Topic: orders; partition 0 offsets 0..N; partition 1 offsets 0..M. Offsets are partition-local.
```

**Not executed:** Reference syntax; test with your Spark/Kafka/Azure version, schemas and permissions.

## Common Mistakes

- Assuming a globally ordered topic with many partitions.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Assuming a globally ordered topic with many partitions. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: Topics, partitions, offsets?
> level: Basic | type: Definition

Kafka topics organize records, partitions provide parallelism and offsets identify positions within each partition.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Records with the same key generally map to one partition; order is guaranteed within a partition, not across a topic.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Partition orders by customer_id to preserve per-customer ordering. Prevent this failure: Assuming a globally ordered topic with many partitions.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for topics, partitions, offsets?</summary>

**Answer:** Assuming a globally ordered topic with many partitions.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for topics, partitions, offsets.
2. Explain how you would test this case: Partition orders by customer_id to preserve per-customer ordering.

## Summary

- Kafka topics organize records, partitions provide parallelism and offsets identify positions within each partition.
- Records with the same key generally map to one partition; order is guaranteed within a partition, not across a topic.
- **Watch out:** Assuming a globally ordered topic with many partitions.
