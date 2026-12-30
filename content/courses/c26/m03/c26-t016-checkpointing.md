---
id: c26-t016
title: "Checkpointing"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, checkpointing]
objectives:
  - "Explain Checkpointing in an interview."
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

**Checkpointing**

## Short Interview Definition

Checkpointing persists stream progress and state so a failed processor can resume instead of starting over.

## Technical Definition

A checkpoint stores source offsets, commit logs and state snapshots; restore requires compatible query logic and stable checkpoint storage.

## Detailed Explanation

Checkpointing persists stream progress and state so a failed processor can resume instead of starting over.

**Internal mechanism:** A checkpoint stores source offsets, commit logs and state snapshots; restore requires compatible query logic and stable checkpoint storage.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Restart a Structured Streaming job after a worker failure without rereading all files.

## Simple Explanation

Imagine an ongoing feed of records. For checkpointing, the important idea is: Checkpointing persists stream progress and state so a failed processor can resume instead of starting over.

## Why It Matters

Restart a Structured Streaming job after a worker failure without rereading all files.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. A checkpoint stores source offsets, commit logs and state snapshots; restore requires compatible query logic and stable checkpoint storage.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **Checkpointing** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["Kafka / Event Hubs / files"] --> RS["readStream"] --> TR["transform"] --> WS["writeStream"]
  WS --> SINK[("Delta table")]
  WS --> CP[("checkpoint<br/>offsets + state")]
  T["trigger: every 1 min / availableNow"] -.-> WS
```

## Real-World Example

Restart a Structured Streaming job after a worker failure without rereading all files.

## Platform Syntax Reference

```python
query = df.writeStream.format("delta").option("checkpointLocation", checkpoint_path).toTable("bronze.events")
```

**Not executed:** Reference syntax; test with your Spark/Kafka/Azure version, schemas and permissions.

## Common Mistakes

- Deleting or reusing checkpoints between unrelated queries.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Deleting or reusing checkpoints between unrelated queries. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: Checkpointing?
> level: Basic | type: Definition

Checkpointing persists stream progress and state so a failed processor can resume instead of starting over.

### Q: How does it work internally?
> level: Intermediate | type: Definition

A checkpoint stores source offsets, commit logs and state snapshots; restore requires compatible query logic and stable checkpoint storage.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Restart a Structured Streaming job after a worker failure without rereading all files. Prevent this failure: Deleting or reusing checkpoints between unrelated queries.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for checkpointing?</summary>

**Answer:** Deleting or reusing checkpoints between unrelated queries.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for checkpointing.
2. Explain how you would test this case: Restart a Structured Streaming job after a worker failure without rereading all files.

## Summary

- Checkpointing persists stream progress and state so a failed processor can resume instead of starting over.
- A checkpoint stores source offsets, commit logs and state snapshots; restore requires compatible query logic and stable checkpoint storage.
- **Watch out:** Deleting or reusing checkpoints between unrelated queries.
