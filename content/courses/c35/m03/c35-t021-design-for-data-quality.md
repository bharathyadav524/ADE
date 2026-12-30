---
id: c35-t021
title: "Design for data quality"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, design-for-data-quality]
objectives:
  - "Explain Design for data quality in a system design interview."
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

**Design for data quality**

## Short Interview Definition

Data-quality-by-design adds contracts, validation, quarantine, observability and ownership to every pipeline stage.

## Technical Definition

Validate schema/uniqueness/freshness at boundaries, route bad rows, track metrics and alert stewards.

## Detailed Explanation

**Concept:** Data-quality-by-design adds contracts, validation, quarantine, observability and ownership to every pipeline stage.

**Mechanism / architecture:** Validate schema/uniqueness/freshness at boundaries, route bad rows, track metrics and alert stewards.

**Use case:** Reject negative amounts in Silver but preserve raw Bronze for replay.

**Failure/trade-off:** Silently dropping records and hiding data loss.

## Simple Explanation

Data-quality-by-design adds contracts, validation, quarantine, observability and ownership to every pipeline stage. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Reject negative amounts in Silver but preserve raw Bronze for replay. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Validate schema/uniqueness/freshness at boundaries, route bad rows, track metrics and alert stewards.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

Concept map for **Design for data quality**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["AI & Data System Design<br/>module: Data System Design"] --> T(["Design for data quality"])
  T --> D["What it is<br/>Validate<br/>schema/uniqueness/freshness at<br/>boundaries, route bad rows, track<br/>metrics and alert stewards."]
  T --> W["Why it matters<br/>Reject negative amounts in Silver<br/>but preserve raw Bronze for<br/>replay."]
  D --> E["Real example<br/>Reject negative amounts in Silver<br/>but preserve raw Bronze for<br/>replay."]
  D --> M["Watch out<br/>Silently dropping records and<br/>hiding data loss."]
```

## Real-World Example

Reject negative amounts in Silver but preserve raw Bronze for replay.

## Common Mistakes

- Silently dropping records and hiding data loss.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Silently dropping records and hiding data loss.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Design for data quality?
> level: Basic | type: Definition

Data-quality-by-design adds contracts, validation, quarantine, observability and ownership to every pipeline stage.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Validate schema/uniqueness/freshness at boundaries, route bad rows, track metrics and alert stewards.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Reject negative amounts in Silver but preserve raw Bronze for replay. **Risk:** Silently dropping records and hiding data loss.

## Check Your Understanding

<details>
<summary>What is a key design failure for design for data quality?</summary>

**Answer:** Silently dropping records and hiding data loss.

</details>

## Practice

1. Set thresholds and remediation workflow for five checks.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- Data-quality-by-design adds contracts, validation, quarantine, observability and ownership to every pipeline stage.
- Validate schema/uniqueness/freshness at boundaries, route bad rows, track metrics and alert stewards.
- **Avoid:** Silently dropping records and hiding data loss.
