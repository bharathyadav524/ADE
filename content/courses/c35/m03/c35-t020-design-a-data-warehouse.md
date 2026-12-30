---
id: c35-t020
title: "Design a data warehouse"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, design-a-data-warehouse]
objectives:
  - "Explain Design a data warehouse in a system design interview."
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

**Design a data warehouse**

## Short Interview Definition

A data warehouse organizes curated data for fast, consistent analytical SQL with controlled business definitions.

## Technical Definition

Dimensional/star models define fact grain and dimensions; ingestion builds conformed tables; compute serves BI concurrency.

## Detailed Explanation

**Concept:** A data warehouse organizes curated data for fast, consistent analytical SQL with controlled business definitions.

**Mechanism / architecture:** Dimensional/star models define fact grain and dimensions; ingestion builds conformed tables; compute serves BI concurrency.

**Use case:** Create fact_sales at one row per order line with date/product/customer dimensions.

**Failure/trade-off:** Mixing grains and double-counting revenue.

## Simple Explanation

A data warehouse organizes curated data for fast, consistent analytical SQL with controlled business definitions. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Create fact_sales at one row per order line with date/product/customer dimensions. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Dimensional/star models define fact grain and dimensions; ingestion builds conformed tables; compute serves BI concurrency.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Design a data warehouse** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  S1[("ERP")] --> STG["staging"]
  S2[("CRM")] --> STG
  S3[("files")] --> STG
  STG --> CORE["integrated, modeled tables<br/>facts + dimensions"]
  CORE --> MART["data marts"] --> BI["reports / Power BI"]
```

## Real-World Example

Create fact_sales at one row per order line with date/product/customer dimensions.

## Worked Example / Reference

```sql
SELECT date_key, product_key, SUM(net_amount) FROM fact_sales GROUP BY date_key, product_key;
```

Illustrative assumptions; verify with workload measurements.

## Common Mistakes

- Mixing grains and double-counting revenue.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Mixing grains and double-counting revenue.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Design a data warehouse?
> level: Basic | type: Definition

A data warehouse organizes curated data for fast, consistent analytical SQL with controlled business definitions.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Dimensional/star models define fact grain and dimensions; ingestion builds conformed tables; compute serves BI concurrency.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Create fact_sales at one row per order line with date/product/customer dimensions. **Risk:** Mixing grains and double-counting revenue.

## Check Your Understanding

<details>
<summary>What is a key design failure for design a data warehouse?</summary>

**Answer:** Mixing grains and double-counting revenue.

</details>

## Practice

1. Define grain, surrogate keys and incremental refresh.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- A data warehouse organizes curated data for fast, consistent analytical SQL with controlled business definitions.
- Dimensional/star models define fact grain and dimensions; ingestion builds conformed tables; compute serves BI concurrency.
- **Avoid:** Mixing grains and double-counting revenue.
