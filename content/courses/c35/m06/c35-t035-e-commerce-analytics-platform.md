---
id: c35-t035
title: "E-commerce analytics platform"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, e-commerce-analytics-platform]
objectives:
  - "Explain E-commerce analytics platform in a system design interview."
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

**E-commerce analytics platform**

## Short Interview Definition

An e-commerce analytics platform combines clickstream, orders, inventory and customer data into batch/streaming analytics.

## Technical Definition

Kafka/Event Hubs for events, CDC for orders, lakehouse Bronze/Silver/Gold, warehouse/BI, data-quality checks.

## Detailed Explanation

**Concept:** An e-commerce analytics platform combines clickstream, orders, inventory and customer data into batch/streaming analytics.

**Mechanism / architecture:** Kafka/Event Hubs for events, CDC for orders, lakehouse Bronze/Silver/Gold, warehouse/BI, data-quality checks.

**Use case:** Track conversion funnels and daily revenue for 1M orders/day.

**Failure/trade-off:** Joining clickstream to orders without deduplication or event-time policy.

## Simple Explanation

An e-commerce analytics platform combines clickstream, orders, inventory and customer data into batch/streaming analytics. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Track conversion funnels and daily revenue for 1M orders/day. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Kafka/Event Hubs for events, CDC for orders, lakehouse Bronze/Silver/Gold, warehouse/BI, data-quality checks.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

Concept map for **E-commerce analytics platform**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["AI & Data System Design<br/>module: Design Case Studies"] --> T(["E-commerce analytics<br/>platform"])
  T --> D["What it is<br/>Kafka/Event Hubs for events, CDC<br/>for orders, lakehouse<br/>Bronze/Silver/Gold, warehouse/BI,<br/>data-quality checks."]
  T --> W["Why it matters<br/>Track conversion funnels and daily<br/>revenue for 1M orders/day."]
  D --> E["Real example<br/>Track conversion funnels and daily<br/>revenue for 1M orders/day."]
  D --> M["Watch out<br/>Joining clickstream to orders<br/>without deduplication or<br/>event-time policy."]
```

## Real-World Example

Track conversion funnels and daily revenue for 1M orders/day.

## Common Mistakes

- Joining clickstream to orders without deduplication or event-time policy.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Joining clickstream to orders without deduplication or event-time policy.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: E-commerce analytics platform?
> level: Basic | type: Definition

An e-commerce analytics platform combines clickstream, orders, inventory and customer data into batch/streaming analytics.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Kafka/Event Hubs for events, CDC for orders, lakehouse Bronze/Silver/Gold, warehouse/BI, data-quality checks.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Track conversion funnels and daily revenue for 1M orders/day. **Risk:** Joining clickstream to orders without deduplication or event-time policy.

## Check Your Understanding

<details>
<summary>What is a key design failure for e-commerce analytics platform?</summary>

**Answer:** Joining clickstream to orders without deduplication or event-time policy.

</details>

## Practice

1. Estimate storage and throughput for 10k events/sec.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- An e-commerce analytics platform combines clickstream, orders, inventory and customer data into batch/streaming analytics.
- Kafka/Event Hubs for events, CDC for orders, lakehouse Bronze/Silver/Gold, warehouse/BI, data-quality checks.
- **Avoid:** Joining clickstream to orders without deduplication or event-time policy.
