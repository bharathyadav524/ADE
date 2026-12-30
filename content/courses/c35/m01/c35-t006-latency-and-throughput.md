---
id: c35-t006
title: "Latency and throughput"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, latency-and-throughput]
objectives:
  - "Explain Latency and throughput in a system design interview."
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

**Latency and throughput**

## Short Interview Definition

Latency measures time per operation; throughput measures operations per time, and the two interact under load.

## Technical Definition

Queueing grows near saturation; p95/p99 reveal tail delays; backpressure and capacity planning protect SLOs.

## Detailed Explanation

**Concept:** Latency measures time per operation; throughput measures operations per time, and the two interact under load.

**Mechanism / architecture:** Queueing grows near saturation; p95/p99 reveal tail delays; backpressure and capacity planning protect SLOs.

**Use case:** A RAG API targets p95 <4s at 50 RPS with model calls dominating time.

**Failure/trade-off:** Reporting only average latency and ignoring queue wait.

## Simple Explanation

Latency measures time per operation; throughput measures operations per time, and the two interact under load. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

A RAG API targets p95 <4s at 50 RPS with model calls dominating time. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Queueing grows near saturation; p95/p99 reveal tail delays; backpressure and capacity planning protect SLOs.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Latency and throughput** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  R["request"] --> Q["queue wait"] --> PF["prefill: process prompt<br/>(time to first token)"] --> DEC["decode: tokens/sec"] --> DONE["response complete"]
  NOTE["latency = time for one request<br/>throughput = requests or tokens per second overall"] -.-> DEC
```

## Real-World Example

A RAG API targets p95 <4s at 50 RPS with model calls dominating time.

## Worked Example / Reference

```python
arrival_rate=50  # requests/s
avg_latency=2.0  # seconds
print("avg concurrent requests", arrival_rate*avg_latency)
```

Illustrative assumptions; verify with workload measurements.

## Common Mistakes

- Reporting only average latency and ignoring queue wait.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Reporting only average latency and ignoring queue wait.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Latency and throughput?
> level: Basic | type: Definition

Latency measures time per operation; throughput measures operations per time, and the two interact under load.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Queueing grows near saturation; p95/p99 reveal tail delays; backpressure and capacity planning protect SLOs.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

A RAG API targets p95 <4s at 50 RPS with model calls dominating time. **Risk:** Reporting only average latency and ignoring queue wait.

## Check Your Understanding

<details>
<summary>What is a key design failure for latency and throughput?</summary>

**Answer:** Reporting only average latency and ignoring queue wait.

</details>

## Practice

1. Estimate required concurrency from Little's Law L=lambda*W.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- Latency measures time per operation; throughput measures operations per time, and the two interact under load.
- Queueing grows near saturation; p95/p99 reveal tail delays; backpressure and capacity planning protect SLOs.
- **Avoid:** Reporting only average latency and ignoring queue wait.
