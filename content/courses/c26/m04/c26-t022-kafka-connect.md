---
id: c26-t022
title: "Kafka Connect"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, kafka-connect]
objectives:
  - "Explain Kafka Connect in an interview."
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

**Kafka Connect**

## Short Interview Definition

Kafka Connect is a framework of reusable source and sink connectors that move data between Kafka and external systems.

## Technical Definition

Distributed workers run connector tasks, store config/status/offsets and may use converters/Schema Registry.

## Detailed Explanation

Kafka Connect is a framework of reusable source and sink connectors that move data between Kafka and external systems.

**Internal mechanism:** Distributed workers run connector tasks, store config/status/offsets and may use converters/Schema Registry.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Debezium CDC source connector streams SQL changes into Kafka topics.

## Simple Explanation

Imagine an ongoing feed of records. For kafka connect, the important idea is: Kafka Connect is a framework of reusable source and sink connectors that move data between Kafka and external systems.

## Why It Matters

Debezium CDC source connector streams SQL changes into Kafka topics.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Distributed workers run connector tasks, store config/status/offsets and may use converters/Schema Registry.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **Kafka Connect** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Debezium CDC source connector streams SQL changes into Kafka topics.

## Common Mistakes

- Assuming every connector supports exactly-once or automatic schema evolution.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Assuming every connector supports exactly-once or automatic schema evolution. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: Kafka Connect?
> level: Basic | type: Definition

Kafka Connect is a framework of reusable source and sink connectors that move data between Kafka and external systems.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Distributed workers run connector tasks, store config/status/offsets and may use converters/Schema Registry.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Debezium CDC source connector streams SQL changes into Kafka topics. Prevent this failure: Assuming every connector supports exactly-once or automatic schema evolution.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for kafka connect?</summary>

**Answer:** Assuming every connector supports exactly-once or automatic schema evolution.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for kafka connect.
2. Explain how you would test this case: Debezium CDC source connector streams SQL changes into Kafka topics.

## Summary

- Kafka Connect is a framework of reusable source and sink connectors that move data between Kafka and external systems.
- Distributed workers run connector tasks, store config/status/offsets and may use converters/Schema Registry.
- **Watch out:** Assuming every connector supports exactly-once or automatic schema evolution.
