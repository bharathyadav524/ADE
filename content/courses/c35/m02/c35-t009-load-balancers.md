---
id: c35-t009
title: "Load balancers"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, load-balancers]
objectives:
  - "Explain Load balancers in a system design interview."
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

**Load balancers**

## Short Interview Definition

A load balancer distributes requests across healthy service instances for capacity and resilience.

## Technical Definition

Layer 4 routes TCP/UDP; Layer 7 routes HTTP by host/path, with health probes and optional TLS termination.

## Detailed Explanation

**Concept:** A load balancer distributes requests across healthy service instances for capacity and resilience.

**Mechanism / architecture:** Layer 4 routes TCP/UDP; Layer 7 routes HTTP by host/path, with health probes and optional TLS termination.

**Use case:** Route API traffic to three FastAPI replicas across zones.

**Failure/trade-off:** No readiness probe, so traffic reaches a starting model server.

## Simple Explanation

A load balancer distributes requests across healthy service instances for capacity and resilience. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Route API traffic to three FastAPI replicas across zones. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Layer 4 routes TCP/UDP; Layer 7 routes HTTP by host/path, with health probes and optional TLS termination.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Load balancers** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  U["users"] --> AG["Application Gateway (L7)<br/>path routing, WAF"]
  AG --> VM1["web 1"]
  AG --> VM2["web 2"]
  LB["Load Balancer (L4) TCP/UDP"] -.-> VM1
```

## Real-World Example

Route API traffic to three FastAPI replicas across zones.

## Common Mistakes

- No readiness probe, so traffic reaches a starting model server.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** No readiness probe, so traffic reaches a starting model server.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Load balancers?
> level: Basic | type: Definition

A load balancer distributes requests across healthy service instances for capacity and resilience.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Layer 4 routes TCP/UDP; Layer 7 routes HTTP by host/path, with health probes and optional TLS termination.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Route API traffic to three FastAPI replicas across zones. **Risk:** No readiness probe, so traffic reaches a starting model server.

## Check Your Understanding

<details>
<summary>What is a key design failure for load balancers?</summary>

**Answer:** No readiness probe, so traffic reaches a starting model server.

</details>

## Practice

1. Compare L4/L7 and failure behavior.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- A load balancer distributes requests across healthy service instances for capacity and resilience.
- Layer 4 routes TCP/UDP; Layer 7 routes HTTP by host/path, with health probes and optional TLS termination.
- **Avoid:** No readiness probe, so traffic reaches a starting model server.
