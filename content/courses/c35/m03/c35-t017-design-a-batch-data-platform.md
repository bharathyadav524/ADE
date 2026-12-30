---
id: c35-t017
title: "Design a batch data platform"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, design-a-batch-data-platform]
objectives:
  - "Explain Design a batch data platform in a system design interview."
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

**Design a batch data platform**

## Short Interview Definition

A batch data platform ingests bounded data on schedules and transforms it into governed analytics tables.

## Technical Definition

Sources -> ADF/ingestion -> ADLS Bronze -> Spark/SQL Silver -> Gold warehouse -> BI; audit, retry and quality checks surround stages.

## Detailed Explanation

**Concept:** A batch data platform ingests bounded data on schedules and transforms it into governed analytics tables.

**Mechanism / architecture:** Sources -> ADF/ingestion -> ADLS Bronze -> Spark/SQL Silver -> Gold warehouse -> BI; audit, retry and quality checks surround stages.

**Use case:** Load 200 ERP tables nightly by 6 AM with idempotent reruns.

**Failure/trade-off:** No watermark/CDC plan and reruns duplicate data.

## Simple Explanation

A batch data platform ingests bounded data on schedules and transforms it into governed analytics tables. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Load 200 ERP tables nightly by 6 AM with idempotent reruns. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. Sources -> ADF/ingestion -> ADLS Bronze -> Spark/SQL Silver -> Gold warehouse -> BI; audit, retry and quality checks surround stages.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Design a batch data platform** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["ERP, CRM, files, APIs"] --> ADF["Azure Data Factory<br/>ingest + orchestrate"]
  ADF --> BR[("ADLS Bronze")]
  BR --> DBX["Databricks (PySpark)"]
  DBX --> SL[("Silver Delta")]
  SL --> GD[("Gold Delta")]
  GD --> PBI["Power BI"]
  UC["Unity Catalog: governance"] -.-> SL
  MON["Azure Monitor alerts"] -.-> ADF
```

## Real-World Example

Load 200 ERP tables nightly by 6 AM with idempotent reruns.

## Worked Example / Reference

```text
200 tables * 2 GB/day = 400 GB/day; 4h window -> 100 GB/hour minimum before overhead
```

Illustrative assumptions; verify with workload measurements.

## Common Mistakes

- No watermark/CDC plan and reruns duplicate data.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** No watermark/CDC plan and reruns duplicate data.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Design a batch data platform?
> level: Basic | type: Definition

A batch data platform ingests bounded data on schedules and transforms it into governed analytics tables.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

Sources -> ADF/ingestion -> ADLS Bronze -> Spark/SQL Silver -> Gold warehouse -> BI; audit, retry and quality checks surround stages.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Load 200 ERP tables nightly by 6 AM with idempotent reruns. **Risk:** No watermark/CDC plan and reruns duplicate data.

## Check Your Understanding

<details>
<summary>What is a key design failure for design a batch data platform?</summary>

**Answer:** No watermark/CDC plan and reruns duplicate data.

</details>

## Practice

1. Estimate daily GB, runtime window and cluster capacity.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- A batch data platform ingests bounded data on schedules and transforms it into governed analytics tables.
- Sources -> ADF/ingestion -> ADLS Bronze -> Spark/SQL Silver -> Gold warehouse -> BI; audit, retry and quality checks surround stages.
- **Avoid:** No watermark/CDC plan and reruns duplicate data.
