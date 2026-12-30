---
id: c35-t008
title: "Consistency models"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, consistency-models]
objectives:
  - "Explain Consistency models in a system design interview."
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

**Consistency models**

## Short Interview Definition

Consistency models specify what readers observe after writes, from strong/linearizable to eventual and session guarantees.

## Technical Definition

Strong reads reflect latest committed state; eventual replicas converge; session consistency can give read-your-writes within a session.

## Detailed Explanation

**Concept:** Consistency models specify what readers observe after writes, from strong/linearizable to eventual and session guarantees.

**Mechanism / architecture:** Strong reads reflect latest committed state; eventual replicas converge; session consistency can give read-your-writes within a session.

**Use case:** Use session consistency for shopping carts and strong transactional guarantees for inventory reservations.

**Failure/trade-off:** Assuming eventual replicas immediately reflect all writes.

## Simple Explanation

Consistency models specify what readers observe after writes, from strong/linearizable to eventual and session guarantees. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Use session consistency for shopping carts and strong transactional guarantees for inventory reservations. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Strong reads reflect latest committed state; eventual replicas converge; session consistency can give read-your-writes within a session.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Consistency models** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  W["write x = 5 to leader"] --> L["leader"]
  L -->|"sync"| F1["follower 1"]
  L -.->|"async lag"| F2["follower 2"]
  R1["read from follower 1: 5 (strong)"] --> F1
  R2["read from follower 2: old value (eventual)"] --> F2
```

## Real-World Example

Use session consistency for shopping carts and strong transactional guarantees for inventory reservations.

## Common Mistakes

- Assuming eventual replicas immediately reflect all writes.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Assuming eventual replicas immediately reflect all writes.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Consistency models?
> level: Basic | type: Definition

Consistency models specify what readers observe after writes, from strong/linearizable to eventual and session guarantees.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Strong reads reflect latest committed state; eventual replicas converge; session consistency can give read-your-writes within a session.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Use session consistency for shopping carts and strong transactional guarantees for inventory reservations. **Risk:** Assuming eventual replicas immediately reflect all writes.

## Check Your Understanding

<details>
<summary>What is a key design failure for consistency models?</summary>

**Answer:** Assuming eventual replicas immediately reflect all writes.

</details>

## Practice

1. Describe stale-read handling and conflict resolution.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- Consistency models specify what readers observe after writes, from strong/linearizable to eventual and session guarantees.
- Strong reads reflect latest committed state; eventual replicas converge; session consistency can give read-your-writes within a session.
- **Avoid:** Assuming eventual replicas immediately reflect all writes.
