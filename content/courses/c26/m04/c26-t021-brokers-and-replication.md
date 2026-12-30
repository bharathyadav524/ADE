---
id: c26-t021
title: "Brokers and replication"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, brokers-and-replication]
objectives:
  - "Explain Brokers and replication in an interview."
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

**Brokers and replication**

## Short Interview Definition

Kafka brokers store partition leaders and replicas to tolerate failures.

## Technical Definition

Leader handles reads/writes, replicas follow; replication factor and min.insync.replicas plus producer acks govern durability.

## Detailed Explanation

Kafka brokers store partition leaders and replicas to tolerate failures.

**Internal mechanism:** Leader handles reads/writes, replicas follow; replication factor and min.insync.replicas plus producer acks govern durability.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. A three-broker cluster keeps data available during one broker outage if configured correctly.

## Simple Explanation

Imagine an ongoing feed of records. For brokers and replication, the important idea is: Kafka brokers store partition leaders and replicas to tolerate failures.

## Why It Matters

A three-broker cluster keeps data available during one broker outage if configured correctly.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Leader handles reads/writes, replicas follow; replication factor and min.insync.replicas plus producer acks govern durability.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **Brokers and replication** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  APP["writes"] --> P[("primary")]
  P -->|"replicate"| R1[("replica 1 - reads")]
  P -->|"replicate"| R2[("replica 2 - other region DR")]
  RD["read traffic"] --> R1
```

## Real-World Example

A three-broker cluster keeps data available during one broker outage if configured correctly.

## Platform Syntax Reference

```text
replication.factor=3; min.insync.replicas=2; producer acks=all (example durability configuration)
```

**Not executed:** Reference syntax; test with your Spark/Kafka/Azure version, schemas and permissions.

## Common Mistakes

- Setting replication factor 1 for critical events.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Setting replication factor 1 for critical events. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: Brokers and replication?
> level: Basic | type: Definition

Kafka brokers store partition leaders and replicas to tolerate failures.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Leader handles reads/writes, replicas follow; replication factor and min.insync.replicas plus producer acks govern durability.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

A three-broker cluster keeps data available during one broker outage if configured correctly. Prevent this failure: Setting replication factor 1 for critical events.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for brokers and replication?</summary>

**Answer:** Setting replication factor 1 for critical events.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for brokers and replication.
2. Explain how you would test this case: A three-broker cluster keeps data available during one broker outage if configured correctly.

## Summary

- Kafka brokers store partition leaders and replicas to tolerate failures.
- Leader handles reads/writes, replicas follow; replication factor and min.insync.replicas plus producer acks govern durability.
- **Watch out:** Setting replication factor 1 for critical events.
