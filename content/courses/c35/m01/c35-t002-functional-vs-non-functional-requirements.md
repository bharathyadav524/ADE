---
id: c35-t002
title: "Functional vs non-functional requirements"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, functional-vs-non-functional-requirements]
objectives:
  - "Explain Functional vs non-functional requirements in a system design interview."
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

**Functional vs non-functional requirements**

## Short Interview Definition

Functional requirements describe what a system does; non-functional requirements describe how well it must do it.

## Technical Definition

Translate business features into APIs/data flows and quality attributes into measurable SLOs such as p95 latency, RPO, availability and cost.

## Detailed Explanation

**Concept:** Functional requirements describe what a system does; non-functional requirements describe how well it must do it.

**Mechanism / architecture:** Translate business features into APIs/data flows and quality attributes into measurable SLOs such as p95 latency, RPO, availability and cost.

**Use case:** A support assistant must answer policy questions (functional) in <5s p95 with ACLs (non-functional).

**Failure/trade-off:** Using vague 'fast' or 'highly available' requirements without numbers.

## Simple Explanation

Functional requirements describe what a system does; non-functional requirements describe how well it must do it. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

A support assistant must answer policy questions (functional) in <5s p95 with ACLs (non-functional). Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Translate business features into APIs/data flows and quality attributes into measurable SLOs such as p95 latency, RPO, availability and cost.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Functional vs non-functional requirements** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  R["requirements<br/>functional + non-functional"] --> E["estimates<br/>users, QPS, data size"]
  E --> HL["high-level design"]
  HL --> DD["deep dive: data model, APIs, bottlenecks"]
  DD --> TO["trade-offs + failure handling"]
```

## Real-World Example

A support assistant must answer policy questions (functional) in <5s p95 with ACLs (non-functional).

## Common Mistakes

- Using vague 'fast' or 'highly available' requirements without numbers.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Using vague 'fast' or 'highly available' requirements without numbers.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Functional vs non-functional requirements?
> level: Basic | type: Definition

Functional requirements describe what a system does; non-functional requirements describe how well it must do it.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Translate business features into APIs/data flows and quality attributes into measurable SLOs such as p95 latency, RPO, availability and cost.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

A support assistant must answer policy questions (functional) in <5s p95 with ACLs (non-functional). **Risk:** Using vague 'fast' or 'highly available' requirements without numbers.

## Check Your Understanding

<details>
<summary>What is a key design failure for functional vs non-functional requirements?</summary>

**Answer:** Using vague 'fast' or 'highly available' requirements without numbers.

</details>

## Practice

1. Define three features and five measurable constraints.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- Functional requirements describe what a system does; non-functional requirements describe how well it must do it.
- Translate business features into APIs/data flows and quality attributes into measurable SLOs such as p95 latency, RPO, availability and cost.
- **Avoid:** Using vague 'fast' or 'highly available' requirements without numbers.
