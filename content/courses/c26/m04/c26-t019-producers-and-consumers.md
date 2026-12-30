---
id: c26-t019
title: "Producers and consumers"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, producers-and-consumers]
objectives:
  - "Explain Producers and consumers in an interview."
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

**Producers and consumers**

## Short Interview Definition

Kafka producers publish records and consumers poll partitions and track offsets.

## Technical Definition

Producer acknowledgements and retries affect durability; consumers deserialize, process and commit progress.

## Detailed Explanation

Kafka producers publish records and consumers poll partitions and track offsets.

**Internal mechanism:** Producer acknowledgements and retries affect durability; consumers deserialize, process and commit progress.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Producer writes JSON events; a consumer validates and writes them to Delta.

## Simple Explanation

Imagine an ongoing feed of records. For producers and consumers, the important idea is: Kafka producers publish records and consumers poll partitions and track offsets.

## Why It Matters

Producer writes JSON events; a consumer validates and writes them to Delta.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Producer acknowledgements and retries affect durability; consumers deserialize, process and commit progress.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **Producers and consumers** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Producer writes JSON events; a consumer validates and writes them to Delta.

## Common Mistakes

- Acknowledging a message before a non-idempotent sink write completes.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Acknowledging a message before a non-idempotent sink write completes. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: Producers and consumers?
> level: Basic | type: Definition

Kafka producers publish records and consumers poll partitions and track offsets.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Producer acknowledgements and retries affect durability; consumers deserialize, process and commit progress.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Producer writes JSON events; a consumer validates and writes them to Delta. Prevent this failure: Acknowledging a message before a non-idempotent sink write completes.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for producers and consumers?</summary>

**Answer:** Acknowledging a message before a non-idempotent sink write completes.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for producers and consumers.
2. Explain how you would test this case: Producer writes JSON events; a consumer validates and writes them to Delta.

## Summary

- Kafka producers publish records and consumers poll partitions and track offsets.
- Producer acknowledgements and retries affect durability; consumers deserialize, process and commit progress.
- **Watch out:** Acknowledging a message before a non-idempotent sink write completes.
