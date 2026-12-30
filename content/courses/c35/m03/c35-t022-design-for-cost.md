---
id: c35-t022
title: "Design for cost"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, design-for-cost]
objectives:
  - "Explain Design for cost in a system design interview."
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

**Design for cost**

## Short Interview Definition

Cost-aware design optimizes total system spend against business SLOs rather than minimizing one resource price.

## Technical Definition

Estimate compute hours, storage tiers, transactions, egress, model tokens and operational labor; autoscale and right-size.

## Detailed Explanation

**Concept:** Cost-aware design optimizes total system spend against business SLOs rather than minimizing one resource price.

**Mechanism / architecture:** Estimate compute hours, storage tiers, transactions, egress, model tokens and operational labor; autoscale and right-size.

**Use case:** Use scheduled Databricks jobs instead of 24x7 interactive clusters for nightly loads.

**Failure/trade-off:** Ignoring idle resources, egress and retry amplification.

## Simple Explanation

Cost-aware design optimizes total system spend against business SLOs rather than minimizing one resource price. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Use scheduled Databricks jobs instead of 24x7 interactive clusters for nightly loads. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Estimate compute hours, storage tiers, transactions, egress, model tokens and operational labor; autoscale and right-size.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

Concept map for **Design for cost**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["AI & Data System Design<br/>module: Data System Design"] --> T(["Design for cost"])
  T --> D["What it is<br/>Estimate compute hours, storage<br/>tiers, transactions, egress, model<br/>tokens and operational labor,<br/>autoscale and ..."]
  T --> W["Why it matters<br/>Use scheduled Databricks jobs<br/>instead of 24x7 interactive<br/>clusters for nightly loads."]
  D --> E["Real example<br/>Use scheduled Databricks jobs<br/>instead of 24x7 interactive<br/>clusters for nightly loads."]
  D --> M["Watch out<br/>Ignoring idle resources, egress<br/>and retry amplification."]
```

## Real-World Example

Use scheduled Databricks jobs instead of 24x7 interactive clusters for nightly loads.

## Common Mistakes

- Ignoring idle resources, egress and retry amplification.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Ignoring idle resources, egress and retry amplification.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Design for cost?
> level: Basic | type: Definition

Cost-aware design optimizes total system spend against business SLOs rather than minimizing one resource price.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Estimate compute hours, storage tiers, transactions, egress, model tokens and operational labor; autoscale and right-size.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Use scheduled Databricks jobs instead of 24x7 interactive clusters for nightly loads. **Risk:** Ignoring idle resources, egress and retry amplification.

## Check Your Understanding

<details>
<summary>What is a key design failure for design for cost?</summary>

**Answer:** Ignoring idle resources, egress and retry amplification.

</details>

## Practice

1. Build a monthly cost model with three traffic scenarios.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- Cost-aware design optimizes total system spend against business SLOs rather than minimizing one resource price.
- Estimate compute hours, storage tiers, transactions, egress, model tokens and operational labor; autoscale and right-size.
- **Avoid:** Ignoring idle resources, egress and retry amplification.
