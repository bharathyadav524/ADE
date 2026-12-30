---
id: c24-t001
title: "What is Azure Data Factory?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-azure-data-factory]
objectives:
  - "'What is Azure Data Factory?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: []
related: [c24-t002, c24-t003, c24-t006]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is Azure Data Factory?**

## Short Interview Definition

Azure Data Factory (ADF) is Azure's managed, serverless data integration service. It moves and transforms data between 90+ sources and destinations using pipelines that you build visually or as JSON.

## Technical Definition

ADF is a PaaS orchestration and ETL/ELT service. Pipelines contain activities (Copy, Data Flow, Lookup, Databricks Notebook, Stored Procedure, Web ...). Linked services hold connection details, datasets describe data shapes, integration runtimes (IR) provide compute, and triggers start runs. Mapping Data Flows run on ADF-managed Spark. You pay per activity run, data movement (DIU-hours) and data flow vCore-hours.

## Detailed Explanation

ADF does two main jobs:

1. **Move data:** Copy activity copies data from SQL Server, Oracle, SAP, REST APIs, files, Blob, ADLS and many more into Azure.
2. **Orchestrate work:** it calls other services in order, for example Databricks notebooks, stored procedures, Azure Functions, and handles schedules, retries, branching and alerts.

It can also transform data itself with Mapping Data Flows, but in most modern Azure projects ADF orchestrates and Databricks or SQL does heavy transformation.

**Practical situation:** Every night ADF copies 40 tables from an on-premises SQL Server to ADLS Gen2, then runs a Databricks notebook that builds Silver and Gold Delta tables.

## Simple Explanation

ADF is like a logistics company: it picks up goods (data) from many places, carries them in trucks (integration runtimes) on a fixed timetable (triggers), and tells other factories (Databricks, SQL) when to start work.

## Why It Matters

ADF is the most common orchestration tool in Azure data engineering jobs. Almost every Azure DE interview starts with ADF basics.

## How It Works Internally

1. Create linked services (connections) to source and sink.
2. Create datasets that point to tables or files.
3. Build a pipeline with activities, for example Copy then Notebook.
4. Choose an integration runtime that can reach the data.
5. Debug, publish, and attach a trigger.
6. Monitor runs in the Monitor tab or Azure Monitor.

## Visual Explanation

```mermaid
flowchart LR
  T["Trigger<br/>schedule / event"] --> P["Pipeline"]
  P --> C["Copy activity"]
  P --> N["Databricks notebook"]
  C --> IR["Integration runtime<br/>compute"]
  IR --> SRC["Source<br/>SQL Server / API / files"]
  IR --> SNK["Sink<br/>ADLS Gen2 / Azure SQL"]
  LS["Linked services + datasets"] -.-> C
```

## Comparison Table

| Need | ADF feature |
| --- | --- |
| Copy data between stores | Copy activity |
| Run in order with conditions | Control flow activities |
| Transform without code | Mapping Data Flows |
| Start automatically | Triggers |
| Reach on-prem data | Self-hosted IR |

## Real-World Example

A retail chain uses ADF to pull POS data from 300 store SQL databases every hour through a self-hosted IR and land it in ADLS for analytics.

## Common Mistakes

- Doing heavy transformation logic in many chained ADF activities instead of Databricks/SQL.
- Hard-coding server names and passwords instead of parameters and Key Vault.
- Editing directly in live mode in production instead of using Git.

## Troubleshooting

If a pipeline run fails, open Monitor → pipeline run → activity runs, read the error message and the activity input/output JSON. Most first-time failures are connectivity (IR cannot reach source), permissions or wrong dataset paths.

## Interview Questions

### Q: What is Azure Data Factory?
> level: Basic | type: Definition

A managed, serverless Azure service for data integration and orchestration: it copies data between stores and coordinates transformation activities through pipelines.

### Q: Is ADF an ETL or ELT tool?
> level: Intermediate | type: Comparison

Both. Copy activity supports ELT (load then transform in Databricks/SQL), and Mapping Data Flows support ETL inside ADF.

### Q: What are the main ADF components?
> level: Basic | type: Definition

Pipelines, activities, datasets, linked services, integration runtimes and triggers.

### Q: Your company has data on-premises and in Azure. How would ADF reach both?
> level: Intermediate | type: Scenario-based

Azure IR for cloud sources, and a self-hosted IR installed on an on-prem machine for on-prem sources.

## Check Your Understanding

<details>
<summary>Which ADF component provides the compute that actually moves data?</summary>

**Answer:** The integration runtime.

</details>

## Practice

1. List the sources and sinks in your current project and which IR each needs.
2. Draw a pipeline for SQL → ADLS → Databricks.

## Summary

- ADF = managed data movement + orchestration in Azure.
- Six components: pipeline, activity, dataset, linked service, IR, trigger.
- Commonly orchestrates Databricks for heavy transformation.
