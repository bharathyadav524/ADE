---
id: c26-t036
title: "Monitoring streaming pipelines"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, monitoring-streaming-pipelines]
objectives:
  - "Explain Monitoring streaming pipelines in an interview."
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

**Monitoring streaming pipelines**

## Short Interview Definition

Monitoring streaming pipelines means tracking lag, input rate, processing rate, state size, failures and end-to-end freshness.

## Technical Definition

Spark StreamingQueryProgress reports inputRowsPerSecond, processedRowsPerSecond, batch duration and state metrics; broker consumer lag reveals backlog.

## Detailed Explanation

Monitoring streaming pipelines means tracking lag, input rate, processing rate, state size, failures and end-to-end freshness.

**Internal mechanism:** Spark StreamingQueryProgress reports inputRowsPerSecond, processedRowsPerSecond, batch duration and state metrics; broker consumer lag reveals backlog.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Alert when Kafka consumer lag exceeds 100,000 records for five minutes.

## Simple Explanation

Imagine an ongoing feed of records. For monitoring streaming pipelines, the important idea is: Monitoring streaming pipelines means tracking lag, input rate, processing rate, state size, failures and end-to-end freshness.

## Why It Matters

Alert when Kafka consumer lag exceeds 100,000 records for five minutes.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Spark StreamingQueryProgress reports inputRowsPerSecond, processedRowsPerSecond, batch duration and state metrics; broker consumer lag reveals backlog.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

Concept map for **Monitoring streaming pipelines**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Streaming Data Engineering<br/>module: Streaming Architecture"] --> T(["Monitoring streaming<br/>pipelines"])
  T --> D["What it is<br/>Spark StreamingQueryProgress<br/>reports inputRowsPerSecond,<br/>processedRowsPerSecond, batch<br/>duration and state metrics ..."]
  T --> W["Why it matters<br/>Alert when Kafka consumer lag<br/>exceeds 100,000 records for five<br/>minutes."]
  D --> E["Real example<br/>Alert when Kafka consumer lag<br/>exceeds 100,000 records for five<br/>minutes."]
  D --> M["Watch out<br/>Monitoring only job status while a<br/>healthy-looking job falls hours<br/>behind."]
```

## Real-World Example

Alert when Kafka consumer lag exceeds 100,000 records for five minutes.

## Platform Syntax Reference

```python
progress = query.lastProgress
print(progress.get("inputRowsPerSecond"), progress.get("processedRowsPerSecond"))
```

**Not executed:** Reference syntax; test with your Spark/Kafka/Azure version, schemas and permissions.

## Common Mistakes

- Monitoring only job status while a healthy-looking job falls hours behind.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Monitoring only job status while a healthy-looking job falls hours behind. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: Monitoring streaming pipelines?
> level: Basic | type: Definition

Monitoring streaming pipelines means tracking lag, input rate, processing rate, state size, failures and end-to-end freshness.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Spark StreamingQueryProgress reports inputRowsPerSecond, processedRowsPerSecond, batch duration and state metrics; broker consumer lag reveals backlog.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Alert when Kafka consumer lag exceeds 100,000 records for five minutes. Prevent this failure: Monitoring only job status while a healthy-looking job falls hours behind.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for monitoring streaming pipelines?</summary>

**Answer:** Monitoring only job status while a healthy-looking job falls hours behind.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for monitoring streaming pipelines.
2. Explain how you would test this case: Alert when Kafka consumer lag exceeds 100,000 records for five minutes.

## Summary

- Monitoring streaming pipelines means tracking lag, input rate, processing rate, state size, failures and end-to-end freshness.
- Spark StreamingQueryProgress reports inputRowsPerSecond, processedRowsPerSecond, batch duration and state metrics; broker consumer lag reveals backlog.
- **Watch out:** Monitoring only job status while a healthy-looking job falls hours behind.
