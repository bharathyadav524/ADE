---
id: c17-t049
title: "Kafka"
status: review
sample: false
difficulty: Intermediate
version: 0.9.2
updated: 2026-12-09
tags: [data-engineering, kafka]
objectives:
  - Explain the concept accurately.
  - Understand the technical mechanism and relevant example.
prerequisites: [c17-t048]
related: [c17-t001]
glossary: []
changelog:
  - version: 0.9.2
    date: 2026-12-09
    note: Topic-specific rewrite with diagrams, comparisons and relevant syntax.
---

## Interview Question

**Kafka**

## Technical Definition

Apache Kafka is a distributed event-streaming platform with topics divided into partitions, producers and consumer groups.

## Detailed Explanation

Producers append records; consumers track offsets and partitions provide ordering within each partition.

**How the concept is applied:** Order-created events are published to a topic and consumed by an analytics job.

## Simple Explanation

Order-created events are published to a topic and consumed by an analytics job. The system performs the operation described above so that the resulting data can be used reliably by the next step.

## Why It Matters

Apache Kafka is a distributed event-streaming platform with topics divided into partitions, producers and consumer groups. In a production data pipeline, this affects correctness, scalability, maintainability or the ability to recover from failures.

## How It Works Internally

1. **Input:** Order-created events are published to a topic and consumed by an analytics job.
2. **Mechanism:** Producers append records; consumers track offsets and partitions provide ordering within each partition.
3. **Result:** The data is stored, transformed, delivered or made available according to the stated operation.
4. **Validation:** Check source completeness, schema compatibility, duplicate handling and operational errors where applicable.

## Visual Explanation

This diagram shows how **Kafka** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

## Worked Example Table

| Input or component | Operation | Result |
|---|---|---|
| Kafka | Producers append records; consumers track offsets and partitions provide ordering within each partition. | Order-created events are published to a topic and consumed by an analytics job. |

## Real-World Example

Order-created events are published to a topic and consumed by an analytics job.

## Platform-Specific Syntax Reference

```python
# Requires confluent-kafka and configured brokers
from confluent_kafka import Producer
producer = Producer({"bootstrap.servers": "localhost:9092"})
producer.produce("orders", key="101", value='{"order_id":101}')
producer.flush()
```

**Environment requirement:** Requires Kafka broker and confluent-kafka; not executed.

## Common Mistakes

- Assuming that moving records guarantees their accuracy or completeness.
- Ignoring schema evolution, retries or duplicate records.
- Confusing a conceptual architecture with a particular product implementation.

## Troubleshooting

Start with the input and expected output in this lesson. Inspect record counts, schema, relevant keys, permissions and logs. Test the transformation or retrieval step on a small dataset, then rerun safely after identifying the cause.

## Interview Questions

### Q: Kafka
> level: Basic | type: Definition

Apache Kafka is a distributed event-streaming platform with topics divided into partitions, producers and consumer groups.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Internal working

Producers append records; consumers track offsets and partitions provide ordering within each partition.

### Q: Give a production example.
> level: Advanced | type: Scenario-based

Order-created events are published to a topic and consumed by an analytics job.

## Check Your Understanding

<details>
<summary>What does this concept do, and where is it used?</summary>

**Answer:** Apache Kafka is a distributed event-streaming platform with topics divided into partitions, producers and consumer groups. **Example:** Order-created events are published to a topic and consumed by an analytics job.

</details>

## Practice

1. Describe the input, processing step and output of this example.
2. Identify a data-quality check appropriate to the concept.
3. Explain how you would safely recover from a partial failure.

## Summary

- Apache Kafka is a distributed event-streaming platform with topics divided into partitions, producers and consumer groups.
- Producers append records; consumers track offsets and partitions provide ordering within each partition.
