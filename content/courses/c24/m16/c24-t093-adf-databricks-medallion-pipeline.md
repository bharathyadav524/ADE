---
id: c24-t093
title: "ADF + Databricks Medallion pipeline"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, adf-databricks-medallion-pipeline]
objectives:
  - "'ADF + Databricks Medallion pipeline' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t092]
related: [c24-t061, c24-t092]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**ADF + Databricks Medallion pipeline**

## Short Interview Definition

Project: ADF ingests sources into Bronze, then orchestrates Databricks notebooks to build Silver and Gold Delta tables (Medallion).

## Technical Definition

ADF: trigger → ingest (Copy to ADLS bronze) → Databricks Notebook activity (job cluster or pool, parameters run_date/table) for Silver (clean, dedupe, MERGE) → Gold notebook (aggregates) → audit + alerts. Auth to Databricks via MI. Pass `@pipeline().parameters.run_date` as baseParameters; read `dbutils.notebook.exit` value via `output.runOutput`.

## Detailed Explanation

ADF orchestrates; Databricks transforms; Delta provides ACID and MERGE.

## Simple Explanation

ADF is the delivery and scheduling team; Databricks is the kitchen; Bronze/Silver/Gold are raw, cleaned and plated food.

## Why It Matters

The most common modern Azure DE architecture.

## How It Works Internally

1. Copy to Bronze.
2. Notebook Silver.
3. Notebook Gold.
4. Audit.
5. Alert on failure.

## Visual Explanation

This diagram shows how **ADF + Databricks Medallion pipeline** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["sources"] --> B[("Bronze<br/>raw, append-only, replayable")]
  B --> S[("Silver<br/>cleaned, deduped, conformed")]
  S --> G[("Gold<br/>business aggregates, star schema")]
  G --> BI["Power BI"]
  G --> ML["ML features"]
```

## Real-World Example

Daily retail pipeline: 30 tables to Bronze, 12 Silver, 5 Gold tables for Power BI by 6 AM.

## Platform Syntax Reference

```json
{ "name": "SilverOrders", "type": "DatabricksNotebook",
  "typeProperties": { "notebookPath": "/medallion/silver_orders",
    "baseParameters": { "run_date": "@pipeline().parameters.run_date" } },
  "linkedServiceName": { "referenceName": "ls_databricks_mi", "type": "LinkedServiceReference" } }
// read notebook exit value: @activity('SilverOrders').output.runOutput
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Doing heavy transforms in ADF instead of Databricks.
- All-purpose clusters for jobs (cost).

## Troubleshooting

Notebook fails → open Databricks run URL from activity output; check parameters and cluster logs.

## Interview Questions

### Q: Explain ADF + Databricks Medallion.
> level: Advanced | type: Scenario-based

ADF lands Bronze and orchestrates notebooks for Silver/Gold Delta with audit and alerts.

### Q: How pass params to notebook?
> level: Intermediate | type: Definition

baseParameters; read via widgets.

### Q: How return values from notebook?
> level: Intermediate | type: Definition

dbutils.notebook.exit → output.runOutput.

## Check Your Understanding

<details>
<summary>Who transforms in this design?</summary>

**Answer:** Databricks; ADF orchestrates.

</details>

## Practice

1. Build Bronze copy + Silver notebook pipeline.

## Summary

- ADF orchestrates.
- Databricks transforms.
- Delta Medallion.
