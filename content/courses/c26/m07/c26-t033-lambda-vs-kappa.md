---
id: c26-t033
title: "Lambda vs Kappa"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [streaming, lambda-vs-kappa]
objectives:
  - "Explain Lambda vs Kappa in an interview."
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

**Lambda vs Kappa**

## Short Interview Definition

Lambda architecture uses separate batch and speed paths; Kappa uses a streaming-first path with replay.

## Technical Definition

Lambda merges historical batch and real-time results; Kappa reprocesses by replaying a durable event log.

## Detailed Explanation

Lambda architecture uses separate batch and speed paths; Kappa uses a streaming-first path with replay.

**Internal mechanism:** Lambda merges historical batch and real-time results; Kappa reprocesses by replaying a durable event log.

**Design decision:** Decide whether correctness requires replay, deduplication, bounded state, event-time ordering or transactional writes. Choose Kappa for a replayable Kafka event source and one consistent transformation codebase.

## Simple Explanation

Imagine an ongoing feed of records. For lambda vs kappa, the important idea is: Lambda architecture uses separate batch and speed paths; Kappa uses a streaming-first path with replay.

## Why It Matters

Choose Kappa for a replayable Kafka event source and one consistent transformation codebase.

## How It Works Internally

1. Identify the source event, timestamp, key and delivery contract.
2. Lambda merges historical batch and real-time results; Kappa reprocesses by replaying a durable event log.
3. Persist progress or state as needed and make retries safe.
4. Check latency, completeness and duplicates against the business requirement.

## Visual Explanation

This diagram shows how **Lambda vs Kappa** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  subgraph LAMBDA["Lambda"]
    S1["events"] --> BL["batch layer"] --> SV["serving: merge views"]
    S1 --> SL["speed layer"] --> SV
  end
  subgraph KAPPA["Kappa"]
    S2["event log"] --> SP["single stream pipeline<br/>replay log to reprocess"] --> SV2["serving"]
  end
```

## Real-World Example

Choose Kappa for a replayable Kafka event source and one consistent transformation codebase.

## Common Mistakes

- Choosing Kappa when raw events are not retained long enough for replay.
- Confusing a broker-level guarantee with an end-to-end business guarantee.

## Troubleshooting

When this scenario fails, first inspect the source offsets and timestamps, the consumer lag or state/checkpoint, and the sink results. **Specific failure to check:** Choosing Kappa when raw events are not retained long enough for replay. Compare the input event IDs with sink IDs and reproduce one retry.

## Interview Questions

### Q: Lambda vs Kappa?
> level: Basic | type: Definition

Lambda architecture uses separate batch and speed paths; Kappa uses a streaming-first path with replay.

### Q: How does it work internally?
> level: Intermediate | type: Definition

Lambda merges historical batch and real-time results; Kappa reprocesses by replaying a durable event log.

### Q: What would you do in production?
> level: Advanced | type: Scenario-based

Choose Kappa for a replayable Kafka event source and one consistent transformation codebase. Prevent this failure: Choosing Kappa when raw events are not retained long enough for replay.

## Check Your Understanding

<details>
<summary>What is the main failure mode to prevent for lambda vs kappa?</summary>

**Answer:** Choosing Kappa when raw events are not retained long enough for replay.

</details>

## Practice

1. Draw the input, state, output and failure-recovery path for lambda vs kappa.
2. Explain how you would test this case: Choose Kappa for a replayable Kafka event source and one consistent transformation codebase.

## Summary

- Lambda architecture uses separate batch and speed paths; Kappa uses a streaming-first path with replay.
- Lambda merges historical batch and real-time results; Kappa reprocesses by replaying a durable event log.
- **Watch out:** Choosing Kappa when raw events are not retained long enough for replay.
