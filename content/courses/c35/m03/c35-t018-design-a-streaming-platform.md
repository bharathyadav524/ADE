---
id: c35-t018
title: "Design a streaming platform"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, design-a-streaming-platform]
objectives:
  - "Explain Design a streaming platform in a system design interview."
  - "Evaluate scale, reliability, security and cost trade-offs."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 35 review draft.
---
## Interview Question

**Design a streaming platform**

## Short Interview Definition

A streaming platform processes events continuously with bounded state, replay and monitoring.

## Technical Definition

Producers -> Event Hubs/Kafka -> stream processor -> Delta/serving DB; checkpoint offsets, watermark late events, monitor lag.

## Detailed Explanation

**Concept:** A streaming platform processes events continuously with bounded state, replay and monitoring.

**Mechanism / architecture:** Producers -> Event Hubs/Kafka -> stream processor -> Delta/serving DB; checkpoint offsets, watermark late events, monitor lag.

**Use case:** Alert on failed payments within 5s and archive every event.

**Failure/trade-off:** No checkpoint or late-event reconciliation path.

## Simple Explanation

A streaming platform processes events continuously with bounded state, replay and monitoring. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Alert on failed payments within 5s and archive every event. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Producers -> Event Hubs/Kafka -> stream processor -> Delta/serving DB; checkpoint offsets, watermark late events, monitor lag.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Design a streaming platform** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  TX["transactions"] --> EH["Event Hubs"]
  EH --> SS["Spark Structured Streaming<br/>features + model score"]
  SS --> DEC{"score > threshold?"}
  DEC -->|"yes"| AL["block / alert"]
  DEC -->|"no"| OK["approve"]
  SS --> DL[("Delta: audit + history")]
```

## Real-World Example

Alert on failed payments within 5s and archive every event.

## Worked Example / Reference

```text
10,000 events/sec * 1 KB/event = ~10 MB/sec; ~864 GB/day before replication/compression
```

Illustrative assumptions; verify with workload measurements.

## Common Mistakes

- No checkpoint or late-event reconciliation path.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** No checkpoint or late-event reconciliation path.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Design a streaming platform?
> level: Basic | type: Definition

A streaming platform processes events continuously with bounded state, replay and monitoring.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Producers -> Event Hubs/Kafka -> stream processor -> Delta/serving DB; checkpoint offsets, watermark late events, monitor lag.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Alert on failed payments within 5s and archive every event. **Risk:** No checkpoint or late-event reconciliation path.

## Check Your Understanding

<details>
<summary>What is a key design failure for design a streaming platform?</summary>

**Answer:** No checkpoint or late-event reconciliation path.

</details>

## Practice

1. Calculate partitions and state retention from throughput.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- A streaming platform processes events continuously with bounded state, replay and monitoring.
- Producers -> Event Hubs/Kafka -> stream processor -> Delta/serving DB; checkpoint offsets, watermark late events, monitor lag.
- **Avoid:** No checkpoint or late-event reconciliation path.
