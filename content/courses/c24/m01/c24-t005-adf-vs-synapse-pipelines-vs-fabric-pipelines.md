---
id: c24-t005
title: "ADF vs Synapse pipelines vs Fabric pipelines"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, adf-vs-synapse-pipelines-vs-fabric-pipelines]
objectives:
  - "'ADF vs Synapse pipelines vs Fabric pipelines' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t004]
related: [c24-t001, c24-t002]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**ADF vs Synapse pipelines vs Fabric pipelines**

## Short Interview Definition

ADF, Synapse pipelines and Fabric Data Factory pipelines share the same pipeline concepts. ADF is the standalone service, Synapse pipelines live inside a Synapse workspace, and Fabric pipelines live in Microsoft Fabric with OneLake.

## Technical Definition

Synapse pipelines are built on the same engine as ADF, with near-identical activities, but some ADF features are missing or different (for example SSIS IR is ADF-only and Git/publish works at workspace level). Fabric Data Factory includes data pipelines and Dataflow Gen2 (Power Query), uses Fabric capacity billing, connections instead of linked services, and integrates with Lakehouses/Warehouses in OneLake. Feature parity changes over time, so check current docs for specific gaps.

## Detailed Explanation

Choosing:

- **ADF:** existing Azure landing zones, hybrid sources, SSIS lift-and-shift, mature CI/CD.
- **Synapse pipelines:** if the team already works in a Synapse workspace with dedicated/serverless SQL and Spark.
- **Fabric pipelines:** if the analytics platform is Microsoft Fabric (OneLake, Power BI Direct Lake), with capacity-based billing.

Skills transfer: pipelines, activities, expressions and parameters are largely the same.

**Practical situation:** A company moving analytics to Microsoft Fabric rebuilds ADF pipelines as Fabric pipelines that load OneLake Lakehouse tables directly.

## Simple Explanation

Same car engine, three different car bodies: standalone (ADF), inside a Synapse bus, or inside a Fabric bus. Driving skills are the same.

## Why It Matters

Many companies are moving to Fabric. Interviewers check whether your ADF skills transfer and what changes.

## How It Works Internally

1. Identify where the target analytics platform lives.
2. Check required connectors and features (SSIS, self-hosted IR, CI/CD).
3. Check billing model (pay-per-use vs Fabric capacity).
4. Pick the product; reuse pipeline design patterns.

## Visual Explanation

This diagram shows how **ADF vs Synapse pipelines vs Fabric pipelines** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["sources"] --> PIPE["Data Factory pipelines"]
  PIPE --> OL[("OneLake / lake storage<br/>Delta tables")]
  OL --> LH["Lakehouse (Spark)"]
  OL --> WH["Warehouse (SQL)"]
  OL --> PBI["Power BI Direct Lake"]
```

## Comparison Table

| Aspect | ADF | Synapse pipelines | Fabric pipelines |
| --- | --- | --- | --- |
| Lives in | Data factory resource | Synapse workspace | Fabric workspace |
| Billing | Pay per use | Pay per use | Fabric capacity |
| SSIS IR | Yes | No | No |
| Connections | Linked services | Linked services | Connections |
| Best with | Any Azure stack | Synapse SQL/Spark | OneLake, Power BI |

## Real-World Example

A firm kept ADF for its SSIS packages and on-prem SAP loads, while new Power BI-focused projects use Fabric pipelines.

## Common Mistakes

- Assuming 100% feature parity between the three.
- Choosing Fabric without considering capacity sizing and cost.
- Rewriting everything instead of reusing patterns.

## Troubleshooting

If a pipeline moved from ADF to Synapse/Fabric fails to import, check unsupported activities or IR types and connection differences, and rebuild those parts.

## Interview Questions

### Q: ADF vs Synapse pipelines?
> level: Intermediate | type: Comparison

Same engine and concepts; Synapse pipelines live in a Synapse workspace and lack some ADF features such as SSIS IR.

### Q: What does Fabric Data Factory add?
> level: Intermediate | type: Definition

Pipelines plus Dataflow Gen2 inside Microsoft Fabric with OneLake integration and capacity-based billing.

### Q: Your company uses Fabric and Power BI heavily. Which do you choose for new pipelines?
> level: Advanced | type: Scenario-based

Fabric Data Factory pipelines, unless a needed feature (such as SSIS IR or specific hybrid setup) exists only in ADF.

## Check Your Understanding

<details>
<summary>Which product supports Azure-SSIS IR?</summary>

**Answer:** Azure Data Factory.

</details>

## Practice

1. List features your project needs and check them for each product.
2. Explain to a manager why ADF skills transfer to Fabric.

## Summary

- Same core pipeline concepts across all three.
- ADF standalone; Synapse inside workspace; Fabric with OneLake and capacity billing.
- Check feature parity before choosing.
