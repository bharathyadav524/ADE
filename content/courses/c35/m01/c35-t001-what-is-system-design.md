---
id: c35-t001
title: "What is system design?"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, what-is-system-design]
objectives:
  - "Explain What is system design? in a system design interview."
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

**What is system design?**

## Short Interview Definition

System design is the process of turning requirements and constraints into a component architecture with explicit trade-offs.

## Technical Definition

Clarify users, operations, scale, data model, SLAs, failures, security and costs; sketch components and validate bottlenecks.

## Detailed Explanation

**Concept:** System design is the process of turning requirements and constraints into a component architecture with explicit trade-offs.

**Mechanism / architecture:** Clarify users, operations, scale, data model, SLAs, failures, security and costs; sketch components and validate bottlenecks.

**Use case:** Design an internal RAG service for 5,000 employees with permissions and p95 latency target.

**Failure/trade-off:** Jumping to tools before asking about workload and constraints.

## Simple Explanation

System design is the process of turning requirements and constraints into a component architecture with explicit trade-offs. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Design an internal RAG service for 5,000 employees with permissions and p95 latency target. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Clarify users, operations, scale, data model, SLAs, failures, security and costs; sketch components and validate bottlenecks.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **What is system design?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  R["requirements<br/>functional + non-functional"] --> E["estimates<br/>users, QPS, data size"]
  E --> HL["high-level design"]
  HL --> DD["deep dive: data model, APIs, bottlenecks"]
  DD --> TO["trade-offs + failure handling"]
```

## Real-World Example

Design an internal RAG service for 5,000 employees with permissions and p95 latency target.

## Common Mistakes

- Jumping to tools before asking about workload and constraints.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Jumping to tools before asking about workload and constraints.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: What is system design??
> level: Basic | type: Definition

System design is the process of turning requirements and constraints into a component architecture with explicit trade-offs.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Clarify users, operations, scale, data model, SLAs, failures, security and costs; sketch components and validate bottlenecks.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Design an internal RAG service for 5,000 employees with permissions and p95 latency target. **Risk:** Jumping to tools before asking about workload and constraints.

## Check Your Understanding

<details>
<summary>What is a key design failure for what is system design??</summary>

**Answer:** Jumping to tools before asking about workload and constraints.

</details>

## Practice

1. Write requirements, estimate traffic and explain failure recovery.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- System design is the process of turning requirements and constraints into a component architecture with explicit trade-offs.
- Clarify users, operations, scale, data model, SLAs, failures, security and costs; sketch components and validate bottlenecks.
- **Avoid:** Jumping to tools before asking about workload and constraints.
