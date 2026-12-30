---
id: c35-t004
title: "Availability"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, availability]
objectives:
  - "Explain Availability in a system design interview."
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

**Availability**

## Short Interview Definition

Availability is the fraction of time a service can successfully serve its intended requests.

## Technical Definition

Use redundant zones, health checks, failover, graceful degradation and measured uptime SLOs; 99.9% allows about 43.2 minutes downtime in 30 days.

## Detailed Explanation

**Concept:** Availability is the fraction of time a service can successfully serve its intended requests.

**Mechanism / architecture:** Use redundant zones, health checks, failover, graceful degradation and measured uptime SLOs; 99.9% allows about 43.2 minutes downtime in 30 days.

**Use case:** Use zone-redundant API replicas and failover storage for a critical portal.

**Failure/trade-off:** Claiming 100% availability without defining dependency failures.

## Simple Explanation

Availability is the fraction of time a service can successfully serve its intended requests. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Use zone-redundant API replicas and failover storage for a critical portal. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Use redundant zones, health checks, failover, graceful degradation and measured uptime SLOs; 99.9% allows about 43.2 minutes downtime in 30 days.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Availability** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SLI["SLI: % successful requests < 300 ms"] --> SLO["SLO: 99.9% per 30 days"]
  SLO --> EB["error budget: 43 min downtime/month"]
  SLO --> SLA["SLA: contract with penalties (looser than SLO)"]
```

## Real-World Example

Use zone-redundant API replicas and failover storage for a critical portal.

## Worked Example / Reference

```text
30-day downtime at 99.9% = 30*24*60*(1-0.999) = 43.2 minutes
```

Illustrative assumptions; verify with workload measurements.

## Common Mistakes

- Claiming 100% availability without defining dependency failures.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Claiming 100% availability without defining dependency failures.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Availability?
> level: Basic | type: Definition

Availability is the fraction of time a service can successfully serve its intended requests.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Use redundant zones, health checks, failover, graceful degradation and measured uptime SLOs; 99.9% allows about 43.2 minutes downtime in 30 days.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Use zone-redundant API replicas and failover storage for a critical portal. **Risk:** Claiming 100% availability without defining dependency failures.

## Check Your Understanding

<details>
<summary>What is a key design failure for availability?</summary>

**Answer:** Claiming 100% availability without defining dependency failures.

</details>

## Practice

1. Compute downtime budgets for 99.9% and 99.95%.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- Availability is the fraction of time a service can successfully serve its intended requests.
- Use redundant zones, health checks, failover, graceful degradation and measured uptime SLOs; 99.9% allows about 43.2 minutes downtime in 30 days.
- **Avoid:** Claiming 100% availability without defining dependency failures.
