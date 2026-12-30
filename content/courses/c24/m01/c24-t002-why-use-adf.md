---
id: c24-t002
title: "Why use ADF?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, why-use-adf]
objectives:
  - "'Why use ADF?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t001]
related: [c24-t001, c24-t005]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Why use ADF?**

## Short Interview Definition

Teams use ADF because it is serverless, has 90+ built-in connectors, connects cloud and on-premises data securely, and gives visual orchestration with scheduling, retries and monitoring without managing servers.

## Technical Definition

Benefits: managed scaling (DIUs, Azure IR), pay-per-use pricing, connector library, hybrid connectivity via self-hosted IR, native integration with Azure services (Key Vault, Databricks, Synapse, Azure Monitor, Purview), Git and ARM-based CI/CD, and low-code Mapping Data Flows. Limitations: not a general compute engine, limited complex logic in expressions, some latency in starting runs (not real-time streaming).

## Detailed Explanation

**Choose ADF when** you need scheduled or event-driven batch movement and orchestration across many systems in Azure.

**Look elsewhere when** you need sub-second streaming (use Event Hubs + Stream Analytics/Spark Structured Streaming), very complex code-heavy transformations (Databricks), or cross-cloud orchestration with Python DAGs (Airflow).

**Practical situation:** A hospital group replaced 120 SSIS packages on VMs with ADF pipelines, removing server patching and gaining central monitoring.

## Simple Explanation

Instead of buying and maintaining your own lorry, you book a transport service that already has drivers, routes and tracking. ADF is that service for data.

## Why It Matters

Interviewers want you to justify a tool choice, including its limits.

## How It Works Internally

1. Identify sources, frequency and volume.
2. Check connectors and network access (cloud or on-prem).
3. Decide where transformation happens.
4. Estimate cost: activity runs, DIU-hours, data flow hours.
5. Decide ADF vs alternatives based on latency and complexity.

## Visual Explanation

```mermaid
flowchart TB
  Q{"Batch or event-driven<br/>movement across systems?"} -->|"Yes"| ADF["Use ADF"]
  Q -->|"Real-time streaming"| ST["Event Hubs + Spark / Stream Analytics"]
  ADF --> X{"Heavy transformation?"}
  X -->|"Yes"| DB["ADF orchestrates Databricks"]
  X -->|"No / light"| DF["Copy + Mapping Data Flows"]
```

## Comparison Table

| Option | Best for |
| --- | --- |
| ADF | Azure batch integration and orchestration |
| Databricks Workflows | Spark-centric pipelines |
| Apache Airflow | Code-first, multi-cloud DAGs |
| Fabric Data Factory | Fabric/OneLake-centric analytics |

## Real-World Example

A bank chose ADF for nightly loads from Oracle and SAP into ADLS (connectors + self-hosted IR) but used Event Hubs and Databricks streaming for card fraud events.

## Common Mistakes

- Using ADF for real-time streaming.
- Choosing ADF without checking connector support for a niche source.
- Ignoring cost of many small activity runs inside large ForEach loops.

## Troubleshooting

If ADF cost rises unexpectedly, check activity run counts (big ForEach loops), DIU settings on Copy, and data flow cluster time-to-live in the Azure cost analysis and ADF monitor.

## Interview Questions

### Q: Why use ADF?
> level: Basic | type: Definition

Serverless, many connectors, hybrid connectivity, visual orchestration, monitoring, Azure integration, Git/CI-CD, pay per use.

### Q: When would you not use ADF?
> level: Intermediate | type: Scenario-based

For real-time streaming or very complex code-heavy transformations; use Event Hubs/Spark streaming or Databricks instead, possibly orchestrated by ADF.

### Q: ADF vs Airflow?
> level: Intermediate | type: Comparison

ADF is managed, low-code and Azure-native; Airflow is code-first Python DAGs, more flexible and multi-cloud but needs operating (or managed Airflow).

## Check Your Understanding

<details>
<summary>You need to process card swipes within 1 second. Is ADF the right tool?</summary>

**Answer:** No. Use a streaming service; ADF is for batch and event-triggered orchestration.

</details>

## Practice

1. Write three reasons to use ADF in your project and one limitation.
2. Estimate monthly activity runs for one pipeline.

## Summary

- ADF = serverless, connectors, hybrid, orchestration, monitoring.
- Not for real-time streaming or heavy custom compute.
- Often paired with Databricks.
