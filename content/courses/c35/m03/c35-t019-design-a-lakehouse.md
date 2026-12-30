---
id: c35-t019
title: "Design a lakehouse"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [system-design, ai-data, design-a-lakehouse]
objectives:
  - "Explain Design a lakehouse in a system design interview."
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

**Design a lakehouse**

## Short Interview Definition

A lakehouse stores open files with a transactional table format so batch and streaming share governed tables.

## Technical Definition

ADLS + Delta log, Bronze/Silver/Gold, Spark/Databricks compute, Unity Catalog, optimize/vacuum and DR policies.

## Detailed Explanation

**Concept:** A lakehouse stores open files with a transactional table format so batch and streaming share governed tables.

**Mechanism / architecture:** ADLS + Delta log, Bronze/Silver/Gold, Spark/Databricks compute, Unity Catalog, optimize/vacuum and DR policies.

**Use case:** Support BI and ML on the same sales Delta tables.

**Failure/trade-off:** Running VACUUM without retention planning and breaking time travel.

## Simple Explanation

A lakehouse stores open files with a transactional table format so batch and streaming share governed tables. In a design interview, explain the problem and measurable constraints first, then justify the components rather than just naming services.

## Why It Matters

Support BI and ML on the same sales Delta tables. Architecture decisions must satisfy performance, correctness, security and cost simultaneously.

## How It Works Internally

1. Clarify functional requirements and non-functional SLOs.
2. ADLS + Delta log, Bronze/Silver/Gold, Spark/Databricks compute, Unity Catalog, optimize/vacuum and DR policies.
3. Estimate scale, identify bottlenecks and choose a recovery strategy.
4. Validate correctness, security, cost and failure behavior.

## Visual Explanation

This diagram shows how **Design a lakehouse** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Support BI and ML on the same sales Delta tables.

## Common Mistakes

- Running VACUUM without retention planning and breaking time travel.
- Ignoring requirements, cost estimates or disaster recovery.

## Troubleshooting

**Design risk:** Running VACUUM without retention planning and breaking time travel.

Test the system with a controlled failure or load spike; inspect latency, error rate, data correctness and queue lag. Compare against the stated SLO and define a rollback/degraded mode.

## Interview Questions

### Q: Design a lakehouse?
> level: Basic | type: Definition

A lakehouse stores open files with a transactional table format so batch and streaming share governed tables.

### Q: Explain the architecture and trade-offs.
> level: Intermediate | type: Comparison

ADLS + Delta log, Bronze/Silver/Gold, Spark/Databricks compute, Unity Catalog, optimize/vacuum and DR policies.

### Q: Design it for production and discuss failure handling.
> level: Advanced | type: Scenario-based

Support BI and ML on the same sales Delta tables. **Risk:** Running VACUUM without retention planning and breaking time travel.

## Check Your Understanding

<details>
<summary>What is a key design failure for design a lakehouse?</summary>

**Answer:** Running VACUUM without retention planning and breaking time travel.

</details>

## Practice

1. Design schema, MERGE keys and retention for a sales lakehouse.
2. Add one quantitative SLO, a bottleneck estimate and a recovery test.

## Summary

- A lakehouse stores open files with a transactional table format so batch and streaming share governed tables.
- ADLS + Delta log, Bronze/Silver/Gold, Spark/Databricks compute, Unity Catalog, optimize/vacuum and DR policies.
- **Avoid:** Running VACUUM without retention planning and breaking time travel.
