---
id: c24-t010
title: "What is an integration runtime?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-an-integration-runtime]
objectives:
  - "'What is an integration runtime?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t009]
related: [c24-t013, c24-t014, c24-t015, c24-t016]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is an integration runtime?**

## Short Interview Definition

An integration runtime (IR) is the compute infrastructure ADF uses to move data, run data flows, dispatch activities and run SSIS packages. It decides where the work runs and which networks it can reach.

## Technical Definition

Three types: **Azure IR** (fully managed, public or managed VNet, runs Copy between cloud stores, data flows and dispatches external activities), **Self-hosted IR** (software installed on your Windows machines, reaches private/on-prem networks), **Azure-SSIS IR** (managed cluster of VMs running SSIS packages). Every linked service resolves to one IR through `connectVia`; default is `AutoResolveIntegrationRuntime`.

## Detailed Explanation

Ask two questions: **Where is the data?** and **What work is needed?**
- Cloud-to-cloud copy, data flows → Azure IR.
- On-prem or private network data → Self-hosted IR.
- Existing SSIS packages → Azure-SSIS IR.

**Practical situation:** A factory uses AutoResolve IR for ADLS→Azure SQL, `shir-hyd` for on-prem Oracle, and an Azure IR in managed VNet for private-endpoint storage.

## Simple Explanation

IRs are the vehicles: Azure IR is a public taxi service, self-hosted IR is your own company van that can enter your private campus, SSIS IR is a special truck for old SSIS cargo.

## Why It Matters

IR choice is a top ADF interview topic and the root cause of most connectivity issues.

## How It Works Internally

1. Linked service references an IR.
2. When an activity runs, ADF sends the task to that IR.
3. The IR connects to source/sink and executes the work.
4. Status and metrics return to ADF Monitor.

## Visual Explanation

Concept map for **What is an integration runtime?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Core Components"] --> T(["What is an integration<br/>runtime?"])
  T --> D["What it is<br/>Three types: Azure IR (fully<br/>managed, public or managed VNet,<br/>runs Copy between cloud stores,<br/>data flows and dispatches ..."]
  T --> W["Why it matters<br/>IR choice is a top ADF interview<br/>topic and the root cause of most<br/>connectivity issues."]
  D --> E["Real example<br/>A copy from on-prem SQL to ADLS<br/>runs fully on the self-hosted IR,<br/>which reads SQL locally and writes<br/>to ADLS ..."]
  D --> M["Watch out<br/>Using Azure IR for on-prem<br/>sources."]
```

## Comparison Table

| IR | Managed by | Reaches |
| --- | --- | --- |
| Azure IR | Microsoft | Public endpoints / managed VNet private endpoints |
| Self-hosted IR | You | Anything your machine can reach |
| Azure-SSIS IR | Microsoft (VMs you size) | Like Azure IR, optional VNet join |

## Real-World Example

A copy from on-prem SQL to ADLS runs fully on the self-hosted IR, which reads SQL locally and writes to ADLS over HTTPS.

## Common Mistakes

- Using Azure IR for on-prem sources.
- Forgetting firewall rules for the IR's outbound traffic.
- Assuming AutoResolve IR stays in one region.

## Troubleshooting

Activity output shows `executionDetails` with the IR used. Test connectivity from that IR (Test connection, or diagnostics on the SHIR machine).

## Interview Questions

### Q: What is an integration runtime?
> level: Basic | type: Definition

The compute that ADF uses to move data, run data flows, dispatch activities and run SSIS.

### Q: Name the IR types.
> level: Basic | type: Definition

Azure IR, Self-hosted IR and Azure-SSIS IR.

### Q: Data is in an on-prem SQL Server behind a firewall. Which IR?
> level: Intermediate | type: Scenario-based

Self-hosted IR installed on a machine that can reach the SQL Server.

## Check Your Understanding

<details>
<summary>Which IR runs Mapping Data Flows?</summary>

**Answer:** Azure IR.

</details>

## Practice

1. Map each linked service in your project to its IR.
2. Find the IR used by a Copy run in Monitor.

## Summary

- IR = where ADF work runs.
- Azure, Self-hosted, Azure-SSIS.
- Chosen via connectVia.
