---
id: c24-t015
title: "What is Azure-SSIS IR?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, what-is-azure-ssis-ir]
objectives:
  - "'What is Azure-SSIS IR?' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t014]
related: [c24-t010, c24-t016]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**What is Azure-SSIS IR?**

## Short Interview Definition

Azure-SSIS IR is a managed cluster of Azure VMs that runs existing SSIS packages in ADF, so you can lift and shift SSIS without rewriting.

## Technical Definition

You choose node size, node count and edition (Standard/Enterprise). Packages can be stored in SSISDB (Azure SQL Database/Managed Instance) or files (Azure Files, package store). It can join a VNet to reach on-prem data, or use a self-hosted IR as a proxy. Run packages with the **Execute SSIS Package** activity. You pay while it runs, so start/stop it around workloads.

## Detailed Explanation

Use it for migration. For new development, prefer native ADF pipelines plus Databricks or Data Flows.

**Practical situation:** A company migrates 300 SSIS packages to Azure-SSIS IR and gradually replaces them with ADF pipelines.

## Simple Explanation

Moving your old machines into a rented factory hall instead of buying new machines immediately.

## Why It Matters

SSIS migration questions are common in companies with SQL Server history.

## How It Works Internally

1. Create Azure-SSIS IR with size and node count.
2. Configure SSISDB or package store.
3. Join VNet or set SHIR proxy for on-prem.
4. Deploy packages.
5. Run with Execute SSIS Package; stop IR when idle.

## Visual Explanation

Concept map for **What is Azure-SSIS IR?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Integration Runtime"] --> T(["What is Azure-SSIS IR?"])
  T --> D["What it is<br/>You choose node size, node count<br/>and edition (Standard/Enterprise)."]
  T --> W["Why it matters<br/>SSIS migration questions are<br/>common in companies with SQL<br/>Server history."]
  D --> E["Real example<br/>Starting the SSIS IR at 01:00 and<br/>stopping it at 05:00 using Web<br/>activities reduced cost compared<br/>with ..."]
  D --> M["Watch out<br/>Leaving it running all day."]
```

## Real-World Example

Starting the SSIS IR at 01:00 and stopping it at 05:00 using Web activities reduced cost compared with running 24x7.

## Common Mistakes

- Leaving it running all day.
- Rebuilding everything immediately instead of lift-and-shift first.

## Troubleshooting

If packages cannot reach on-prem sources, check VNet join/subnet or SHIR proxy configuration and package connection managers.

## Interview Questions

### Q: What is Azure-SSIS IR?
> level: Basic | type: Definition

Managed VMs in ADF that run SSIS packages.

### Q: How do you control its cost?
> level: Intermediate | type: Scenario-based

Start before and stop after the batch window, and size nodes properly.

### Q: SSIS IR vs native ADF?
> level: Intermediate | type: Comparison

SSIS IR for lift-and-shift of existing packages; native ADF for new cloud-native pipelines.

## Check Your Understanding

<details>
<summary>Which activity runs SSIS packages?</summary>

**Answer:** Execute SSIS Package.

</details>

## Practice

1. Plan a migration of 10 SSIS packages: lift first, modernize later.

## Summary

- Runs SSIS packages in Azure.
- Pay while running; stop when idle.
- Good for migration.
