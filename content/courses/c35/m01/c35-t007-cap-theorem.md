---
id: c35-t007
title: "CAP theorem"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, cap-theorem]
objectives:
  - "Explain CAP theorem in a system design interview."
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

**CAP theorem**

## Short Interview Definition

CAP theorem says a distributed data system facing a network partition must trade immediate consistency against availability for affected operations.

## Technical Definition

Under partition, a system may reject requests to preserve strong consistency or accept divergent updates for availability; CAP does not mean choosing only two properties at all times.

## Detailed Explanation

**Concept:** CAP theorem says a distributed data system facing a network partition must trade immediate consistency against availability for affected operations.

**Mechanism / architecture:** Under partition, a system may reject requests to preserve strong consistency or accept divergent updates for availability; CAP does not mean choosing only two properties at all times.

**Use case:** Choose stronger consistency for account balances and availability with reconciliation for likes counters.

**Failure/trade-off:** Using CAP as a generic excuse not to discuss latency or normal-operation consistency.

## Simple Explanation

CAP theorem says a distributed data system facing a network partition must trade immediate consistency against availability for affected operations. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Choose stronger consistency for account balances and availability with reconciliation for likes counters. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Under partition, a system may reject requests to preserve strong consistency or accept divergent updates for availability; CAP does not mean choosing only two properties at all times.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **CAP theorem** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  P["network partition happens"] --> CH{"choose"}
  CH -->|"Consistency"| CP["CP: reject some requests<br/>(bank balance)"]
  CH -->|"Availability"| AP["AP: answer, maybe stale<br/>(social feed likes)"]
```

## Real-World Example

Choose stronger consistency for account balances and availability with reconciliation for likes counters.

## Worked Example / Reference

```text
Network partition: choose to reject conflicting writes (consistency) or accept them with reconciliation (availability).
```

Illustrative assumptions; verify with workload measurements.

## Common Mistakes

- Using CAP as a generic excuse not to discuss latency or normal-operation consistency.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Using CAP as a generic excuse not to discuss latency or normal-operation consistency.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: CAP theorem?
> level: Basic | type: Definition

CAP theorem says a distributed data system facing a network partition must trade immediate consistency against availability for affected operations.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Under partition, a system may reject requests to preserve strong consistency or accept divergent updates for availability; CAP does not mean choosing only two properties at all times.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Choose stronger consistency for account balances and availability with reconciliation for likes counters. **Risk:** Using CAP as a generic excuse not to discuss latency or normal-operation consistency.

## Check Your Understanding

<details>
<summary>What is a key design failure for cap theorem?</summary>

**Answer:** Using CAP as a generic excuse not to discuss latency or normal-operation consistency.

</details>

## Practice

1. Explain a two-region partition scenario and expected writes.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- CAP theorem says a distributed data system facing a network partition must trade immediate consistency against availability for affected operations.
- Under partition, a system may reject requests to preserve strong consistency or accept divergent updates for availability; CAP does not mean choosing only two properties at all times.
- **Avoid:** Using CAP as a generic excuse not to discuss latency or normal-operation consistency.
