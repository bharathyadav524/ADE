---
id: c24-t003
title: "ADF architecture"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, adf-architecture]
objectives:
  - "'ADF architecture' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t002]
related: [c24-t001, c24-t010, c24-t012]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**ADF architecture**

## Short Interview Definition

ADF architecture has a control plane (the factory: definitions, scheduling, monitoring) and a data plane (integration runtimes that run activities and move data).

## Technical Definition

The factory lives in an Azure region and stores JSON definitions of pipelines, datasets, linked services, triggers and data flows. The orchestrator schedules runs and dispatches activities. Data movement and transformation execute on integration runtimes: Azure IR (managed, region-selectable or auto-resolve), self-hosted IR (customer machines), Azure-SSIS IR. External activities (Databricks, SQL procedures, Functions) run on those services; ADF only calls and monitors them. Metadata and run history are stored by ADF (run data retained 45 days; longer via diagnostic settings to Log Analytics).

## Detailed Explanation

Key idea: **ADF itself does not store your data.** Data flows from source to sink through an IR. The factory only holds definitions and run metadata.

This matters for security (data residency depends on IR location) and for troubleshooting (connectivity problems are IR problems).

**Practical situation:** Factory in Central India, self-hosted IR on a Hyderabad data-center VM reading SQL Server, Azure IR in Central India writing to ADLS.

## Simple Explanation

The factory is the control room at a railway station that plans and tracks trains. The IRs are the actual trains carrying passengers (data).

## Why It Matters

Architecture questions test whether you understand where data actually flows and where compute runs.

## How It Works Internally

1. You author JSON definitions in ADF Studio (stored in Git or the live service).
2. A trigger or manual run asks the orchestrator to start a pipeline.
3. The orchestrator dispatches each activity to the right IR or external service.
4. The IR connects to source and sink using linked services and moves data.
5. Status and outputs flow back to ADF for monitoring.

## Visual Explanation

```mermaid
flowchart LR
  subgraph CP["Control plane: Data Factory"]
    A["Definitions<br/>pipelines, datasets, linked services"]
    O["Orchestrator + triggers"]
    MON["Monitoring<br/>45-day run history"]
  end
  subgraph DP["Data plane: Integration runtimes"]
    AIR["Azure IR"]
    SHIR["Self-hosted IR"]
    SSIS["Azure-SSIS IR"]
  end
  O --> AIR
  O --> SHIR
  O --> SSIS
  AIR --> S1["Cloud stores"]
  SHIR --> S2["On-prem stores"]
  O --> EXT["External compute<br/>Databricks, SQL, Functions"]
  DP --> MON
```

## Real-World Example

During an audit, a company proved Indian data never left India by placing the factory and Azure IR in Central India and the self-hosted IR in its own data center.

## Common Mistakes

- Thinking ADF stores the copied data.
- Using auto-resolve Azure IR when data residency requires a fixed region.
- Debugging connection errors on the factory instead of the IR.

## Troubleshooting

For 'cannot connect to source' errors, identify which IR ran the activity (activity output shows it), then test network/firewall from that IR's location.

## Interview Questions

### Q: Explain ADF architecture.
> level: Intermediate | type: Definition

A control plane (factory with definitions, orchestration, monitoring) and a data plane (integration runtimes and external compute that actually move/transform data).

### Q: Does ADF store the data it copies?
> level: Basic | type: Definition

No. Data goes from source to sink via the IR; ADF stores only metadata and run history.

### Q: How do you meet a data residency requirement?
> level: Advanced | type: Scenario-based

Pin Azure IR to the required region instead of auto-resolve, keep self-hosted IR on-prem, and keep sinks in-region.

## Check Your Understanding

<details>
<summary>Where does the actual data copy happen?</summary>

**Answer:** On an integration runtime (or the external service being called).

</details>

## Practice

1. Draw your project's control plane and data plane.
2. Find which IR ran a past Copy activity in Monitor.

## Summary

- Control plane = definitions, orchestration, monitoring.
- Data plane = integration runtimes.
- ADF does not store your data.
