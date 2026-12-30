---
id: c35-t016
title: "API gateways"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, api-gateways]
objectives:
  - "Explain API gateways in a system design interview."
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

**API gateways**

## Short Interview Definition

An API gateway centralizes entry-point concerns such as authentication, routing, quotas and observability.

## Technical Definition

Gateway validates tokens, rate limits, routes to backends and emits metrics; authorization inside services is still needed.

## Detailed Explanation

**Concept:** An API gateway centralizes entry-point concerns such as authentication, routing, quotas and observability.

**Mechanism / architecture:** Gateway validates tokens, rate limits, routes to backends and emits metrics; authorization inside services is still needed.

**Use case:** Place Azure API Management before a FastAPI model service.

**Failure/trade-off:** Assuming gateway authentication replaces per-resource authorization.

## Simple Explanation

An API gateway centralizes entry-point concerns such as authentication, routing, quotas and observability. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Place Azure API Management before a FastAPI model service. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Gateway validates tokens, rate limits, routes to backends and emits metrics; authorization inside services is still needed.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **API gateways** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  C["clients"] --> GW["API gateway<br/>auth, rate limit, routing, logging"]
  GW --> S1["orders service"]
  GW --> S2["search service"]
  GW --> S3["LLM service"]
```

## Real-World Example

Place Azure API Management before a FastAPI model service.

## Common Mistakes

- Assuming gateway authentication replaces per-resource authorization.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Assuming gateway authentication replaces per-resource authorization.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: API gateways?
> level: Basic | type: Definition

An API gateway centralizes entry-point concerns such as authentication, routing, quotas and observability.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Gateway validates tokens, rate limits, routes to backends and emits metrics; authorization inside services is still needed.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Place Azure API Management before a FastAPI model service. **Risk:** Assuming gateway authentication replaces per-resource authorization.

## Check Your Understanding

<details>
<summary>What is a key design failure for api gateways?</summary>

**Answer:** Assuming gateway authentication replaces per-resource authorization.

</details>

## Practice

1. Design gateway policy and backend permission checks.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- An API gateway centralizes entry-point concerns such as authentication, routing, quotas and observability.
- Gateway validates tokens, rate limits, routes to backends and emits metrics; authorization inside services is still needed.
- **Avoid:** Assuming gateway authentication replaces per-resource authorization.
