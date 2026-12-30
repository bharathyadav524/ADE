---
id: c26-t017
title: "What is Kafka?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, what-is-kafka]
objectives:
  - "Explain What is Kafka? in an interview."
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

**What is Kafka?**

## Short Interview Definition

Apache Kafka is a distributed durable event log for publishing, retaining and consuming records at scale.

## Technical Definition

Brokers append messages to topic partitions; consumers read by offset; replication and retention enable independent replay.

## Detailed Explanation

Apache Kafka is a distributed durable event log for publishing, retaining and consuming records at scale.

**Internal mechanism:** Brokers append messages to topic partitions; consumers read by offset; replication and retention enable independent replay.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Stream retail transactions to multiple analytics and alerting consumers.

## Simple Explanation

Imagine an ongoing feed of records. For what is kafka?, the important idea is: Apache Kafka is a distributed durable event log for publishing, retaining and consuming records at scale.

## Why It Matters

Stream retail transactions to multiple analytics and alerting consumers.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Brokers append messages to topic partitions; consumers read by offset; replication and retention enable independent replay.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **What is Kafka?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  P1["producer"] --> T
  subgraph T["topic 'orders'"]
    PA0["partition 0<br/>offsets 0,1,2,..."]
    PA1["partition 1"]
    PA2["partition 2"]
  end
  subgraph G["consumer group"]
    C1["consumer A"]
    C2["consumer B"]
  end
  PA0 --> C1
  PA1 --> C1
  PA2 --> C2
```

## Real-World Example

Stream retail transactions to multiple analytics and alerting consumers.

## Common Mistakes

- Confusing Kafka with a traditional queue that deletes a record after one read.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Confusing Kafka with a traditional queue that deletes a record after one read. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: What is Kafka??
> level: Basic | type: Definition

Apache Kafka is a distributed durable event log for publishing, retaining and consuming records at scale.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Brokers append messages to topic partitions; consumers read by offset; replication and retention enable independent replay.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Stream retail transactions to multiple analytics and alerting consumers. Prevent this failure: Confusing Kafka with a traditional queue that deletes a record after one read.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for what is kafka??</summary>

**Answer:** Confusing Kafka with a traditional queue that deletes a record after one read.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for what is kafka?.
2. Explain how you would test this case: Stream retail transactions to multiple analytics and alerting consumers.

## Summary

- Apache Kafka is a distributed durable event log for publishing, retaining and consuming records at scale.
- Brokers append messages to topic partitions; consumers read by offset; replication and retention enable independent replay.
- **Watch out:** Confusing Kafka with a traditional queue that deletes a record after one read.
