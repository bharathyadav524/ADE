---
id: c35-t036
title: "Real-time fraud detection"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, real-time-fraud-detection]
objectives:
  - "Explain Real-time fraud detection in a system design interview."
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

**Real-time fraud detection**

## Short Interview Definition

Real-time fraud detection scores transactions quickly while preserving correctness and auditability.

## Technical Definition

Event ingestion -> stateful features -> low-latency model -> decision service -> audit and feedback; retries idempotent, fallback on outages.

## Detailed Explanation

**Concept:** Real-time fraud detection scores transactions quickly while preserving correctness and auditability.

**Mechanism / architecture:** Event ingestion -> stateful features -> low-latency model -> decision service -> audit and feedback; retries idempotent, fallback on outages.

**Use case:** Flag suspicious card transactions within 200ms and route uncertain cases to review.

**Failure/trade-off:** Blocking all transactions during model outage or duplicate charges on retry.

## Simple Explanation

Real-time fraud detection scores transactions quickly while preserving correctness and auditability. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Flag suspicious card transactions within 200ms and route uncertain cases to review. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Event ingestion -> stateful features -> low-latency model -> decision service -> audit and feedback; retries idempotent, fallback on outages.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Real-time fraud detection** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Flag suspicious card transactions within 200ms and route uncertain cases to review.

## Worked Example / Reference

```text
Latency budget: ingress 20ms + features 40ms + model 60ms + policy 30ms + network 30ms = 180ms
```

Illustrative assumptions; verify with workload measurements.

## Common Mistakes

- Blocking all transactions during model outage or duplicate charges on retry.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Blocking all transactions during model outage or duplicate charges on retry.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Real-time fraud detection?
> level: Basic | type: Definition

Real-time fraud detection scores transactions quickly while preserving correctness and auditability.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Event ingestion -> stateful features -> low-latency model -> decision service -> audit and feedback; retries idempotent, fallback on outages.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Flag suspicious card transactions within 200ms and route uncertain cases to review. **Risk:** Blocking all transactions during model outage or duplicate charges on retry.

## Check Your Understanding

<details>
<summary>What is a key design failure for real-time fraud detection?</summary>

**Answer:** Blocking all transactions during model outage or duplicate charges on retry.

</details>

## Practice

1. Design p99 latency budget and degraded-mode policy.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- Real-time fraud detection scores transactions quickly while preserving correctness and auditability.
- Event ingestion -> stateful features -> low-latency model -> decision service -> audit and feedback; retries idempotent, fallback on outages.
- **Avoid:** Blocking all transactions during model outage or duplicate charges on retry.
