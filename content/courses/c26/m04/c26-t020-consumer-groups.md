---
id: c26-t020
title: "Consumer groups"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, consumer-groups]
objectives:
  - "Explain Consumer groups in an interview."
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

**Consumer groups**

## Short Interview Definition

A consumer group shares topic partitions among its members so each partition is assigned to one member of that group at a time.

## Technical Definition

Group coordination rebalances assignments when members join/fail; distinct groups read independently.

## Detailed Explanation

A consumer group shares topic partitions among its members so each partition is assigned to one member of that group at a time.

**Internal mechanism:** Group coordination rebalances assignments when members join/fail; distinct groups read independently.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. One group handles fraud alerts and another builds the data lake.

## Simple Explanation

Imagine an ongoing feed of records. For consumer groups, the important idea is: A consumer group shares topic partitions among its members so each partition is assigned to one member of that group at a time.

## Why It Matters

One group handles fraud alerts and another builds the data lake.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Group coordination rebalances assignments when members join/fail; distinct groups read independently.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **Consumer groups** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

One group handles fraud alerts and another builds the data lake.

## Platform Syntax Reference

```text
Topic partitions = 6; group members = 3 -> approximately 2 partitions/member; members = 8 -> 2 idle.
```

**Not executed:** Reference syntax; test with your Spark/Kafka/Azure version, schemas and permissions.

## Common Mistakes

- Adding consumers beyond partition count and expecting more parallelism.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Adding consumers beyond partition count and expecting more parallelism. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: Consumer groups?
> level: Basic | type: Definition

A consumer group shares topic partitions among its members so each partition is assigned to one member of that group at a time.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Group coordination rebalances assignments when members join/fail; distinct groups read independently.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

One group handles fraud alerts and another builds the data lake. Prevent this failure: Adding consumers beyond partition count and expecting more parallelism.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for consumer groups?</summary>

**Answer:** Adding consumers beyond partition count and expecting more parallelism.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for consumer groups.
2. Explain how you would test this case: One group handles fraud alerts and another builds the data lake.

## Summary

- A consumer group shares topic partitions among its members so each partition is assigned to one member of that group at a time.
- Group coordination rebalances assignments when members join/fail; distinct groups read independently.
- **Watch out:** Adding consumers beyond partition count and expecting more parallelism.
