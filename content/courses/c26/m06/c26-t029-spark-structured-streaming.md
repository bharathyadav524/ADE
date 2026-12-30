---
id: c26-t029
title: "Spark Structured Streaming"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, spark-structured-streaming]
objectives:
  - "Explain Spark Structured Streaming in an interview."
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

**Spark Structured Streaming**

## Short Interview Definition

Spark Structured Streaming runs incremental DataFrame computations on unbounded data, commonly using micro-batches.

## Technical Definition

readStream builds a logical query; triggers execute batches, checkpoints store offsets/state and writeStream commits to a sink.

## Detailed Explanation

Spark Structured Streaming runs incremental DataFrame computations on unbounded data, commonly using micro-batches.

**Internal mechanism:** readStream builds a logical query; triggers execute batches, checkpoints store offsets/state and writeStream commits to a sink.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Read Kafka JSON, parse schema, aggregate and write Delta with a checkpoint.

## Simple Explanation

Imagine an ongoing feed of records. For spark structured streaming, the important idea is: Spark Structured Streaming runs incremental DataFrame computations on unbounded data, commonly using micro-batches.

## Why It Matters

Read Kafka JSON, parse schema, aggregate and write Delta with a checkpoint.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. readStream builds a logical query; triggers execute batches, checkpoints store offsets/state and writeStream commits to a sink.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **Spark Structured Streaming** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["Kafka / Event Hubs / files"] --> RS["readStream"] --> TR["transform"] --> WS["writeStream"]
  WS --> SINK[("Delta table")]
  WS --> CP[("checkpoint<br/>offsets + state")]
  T["trigger: every 1 min / availableNow"] -.-> WS
```

## Real-World Example

Read Kafka JSON, parse schema, aggregate and write Delta with a checkpoint.

## Platform Syntax Reference

```python
query = (spark.readStream.format("kafka").option("kafka.bootstrap.servers", brokers).option("subscribe", "orders").load().writeStream.format("delta").option("checkpointLocation", checkpoint_path).toTable("bronze.orders_raw"))
```

**Not executed:** Reference syntax; test with your Spark/Kafka/Azure version, schemas and permissions.

## Common Mistakes

- Using collect() or driver-side loops on an unbounded stream.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Using collect() or driver-side loops on an unbounded stream. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: Spark Structured Streaming?
> level: Basic | type: Definition

Spark Structured Streaming runs incremental DataFrame computations on unbounded data, commonly using micro-batches.

### Q: How does it work internally?
> level: Intermediate | type: Definition

readStream builds a logical query; triggers execute batches, checkpoints store offsets/state and writeStream commits to a sink.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Read Kafka JSON, parse schema, aggregate and write Delta with a checkpoint. Prevent this failure: Using collect() or driver-side loops on an unbounded stream.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for spark structured streaming?</summary>

**Answer:** Using collect() or driver-side loops on an unbounded stream.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for spark structured streaming.
2. Explain how you would test this case: Read Kafka JSON, parse schema, aggregate and write Delta with a checkpoint.

## Summary

- Spark Structured Streaming runs incremental DataFrame computations on unbounded data, commonly using micro-batches.
- readStream builds a logical query; triggers execute batches, checkpoints store offsets/state and writeStream commits to a sink.
- **Watch out:** Using collect() or driver-side loops on an unbounded stream.
