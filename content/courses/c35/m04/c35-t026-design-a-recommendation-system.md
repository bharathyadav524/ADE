---
id: c35-t026
title: "Design a recommendation system"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, design-a-recommendation-system]
objectives:
  - "Explain Design a recommendation system in a system design interview."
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

**Design a recommendation system**

## Short Interview Definition

A recommendation system ranks candidate items for a user using signals and business constraints.

## Technical Definition

Candidate generation (collaborative/content/vector) -> feature lookup -> ranking model -> filtering/diversity -> feedback logging.

## Detailed Explanation

**Concept:** A recommendation system ranks candidate items for a user using signals and business constraints.

**Mechanism / architecture:** Candidate generation (collaborative/content/vector) -> feature lookup -> ranking model -> filtering/diversity -> feedback logging.

**Use case:** Recommend products based on browsing history with inventory filtering.

**Failure/trade-off:** Cold-start users or popularity feedback loops reducing diversity.

## Simple Explanation

A recommendation system ranks candidate items for a user using signals and business constraints. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Recommend products based on browsing history with inventory filtering. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Candidate generation (collaborative/content/vector) -> feature lookup -> ranking model -> filtering/diversity -> feedback logging.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Design a recommendation system** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  EVT["user events"] --> CG["candidate generation (1,000 items)"]
  CG --> RK["ranking model (top 50)"]
  RK --> RR["business rules, diversity"]
  RR --> UI["top 10 shown"]
  UI --> EVT
```

## Real-World Example

Recommend products based on browsing history with inventory filtering.

## Common Mistakes

- Cold-start users or popularity feedback loops reducing diversity.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Cold-start users or popularity feedback loops reducing diversity.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Design a recommendation system?
> level: Basic | type: Definition

A recommendation system ranks candidate items for a user using signals and business constraints.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Candidate generation (collaborative/content/vector) -> feature lookup -> ranking model -> filtering/diversity -> feedback logging.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Recommend products based on browsing history with inventory filtering. **Risk:** Cold-start users or popularity feedback loops reducing diversity.

## Check Your Understanding

<details>
<summary>What is a key design failure for design a recommendation system?</summary>

**Answer:** Cold-start users or popularity feedback loops reducing diversity.

</details>

## Practice

1. Define offline ranking metrics and A/B guardrails.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- A recommendation system ranks candidate items for a user using signals and business constraints.
- Candidate generation (collaborative/content/vector) -> feature lookup -> ranking model -> filtering/diversity -> feedback logging.
- **Avoid:** Cold-start users or popularity feedback loops reducing diversity.
