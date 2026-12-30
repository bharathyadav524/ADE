---
id: c35-t031
title: "Build vs buy"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, build-vs-buy]
objectives:
  - "Explain Build vs buy in a system design interview."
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

**Build vs buy**

## Short Interview Definition

Build-vs-buy weighs control and differentiation against licensing, operations and time-to-market.

## Technical Definition

Evaluate feature fit, total cost, compliance, portability, SLO, vendor lock-in and team skills.

## Detailed Explanation

**Concept:** Build-vs-buy weighs control and differentiation against licensing, operations and time-to-market.

**Mechanism / architecture:** Evaluate feature fit, total cost, compliance, portability, SLO, vendor lock-in and team skills.

**Use case:** Use Azure AI Search instead of building ANN infrastructure unless custom algorithms justify it.

**Failure/trade-off:** Ignoring ongoing maintenance and support costs of a custom platform.

## Simple Explanation

Build-vs-buy weighs control and differentiation against licensing, operations and time-to-market. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Use Azure AI Search instead of building ANN infrastructure unless custom algorithms justify it. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Evaluate feature fit, total cost, compliance, portability, SLO, vendor lock-in and team skills.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Build vs buy** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TD
  N["need"] --> Q1{"core differentiator?"}
  Q1 -->|"yes"| BUILD["build"]
  Q1 -->|"no"| Q2{"good managed option exists?"}
  Q2 -->|"yes"| BUY["buy / managed service"]
  Q2 -->|"no"| BUILD
  BUILD & BUY --> ADR["record decision (ADR): cost, risk, skills"]
```

## Real-World Example

Use Azure AI Search instead of building ANN infrastructure unless custom algorithms justify it.

## Common Mistakes

- Ignoring ongoing maintenance and support costs of a custom platform.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Ignoring ongoing maintenance and support costs of a custom platform.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Build vs buy?
> level: Basic | type: Definition

Build-vs-buy weighs control and differentiation against licensing, operations and time-to-market.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Evaluate feature fit, total cost, compliance, portability, SLO, vendor lock-in and team skills.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Use Azure AI Search instead of building ANN infrastructure unless custom algorithms justify it. **Risk:** Ignoring ongoing maintenance and support costs of a custom platform.

## Check Your Understanding

<details>
<summary>What is a key design failure for build vs buy?</summary>

**Answer:** Ignoring ongoing maintenance and support costs of a custom platform.

</details>

## Practice

1. Score managed and self-hosted options on six criteria.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- Build-vs-buy weighs control and differentiation against licensing, operations and time-to-market.
- Evaluate feature fit, total cost, compliance, portability, SLO, vendor lock-in and team skills.
- **Avoid:** Ignoring ongoing maintenance and support costs of a custom platform.
