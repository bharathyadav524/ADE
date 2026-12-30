---
id: c24-t025
title: "Copy performance (DIUs, parallel copy)"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, copy-performance-dius-parallel-copy]
objectives:
  - "'Copy performance (DIUs, parallel copy)' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t024]
related: [c24-t018, c24-t019, c24-t070]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Copy performance (DIUs, parallel copy)**

## Short Interview Definition

Copy performance depends on DIUs (cloud compute power), parallel copies, source/sink speed, partitioning, staging and IR capacity.

## Technical Definition

**DIU (Data Integration Unit)**: unit of CPU/memory/network on Azure IR, from 2 up to 256 per Copy (Auto by default). **parallelCopies**: max parallel threads reading/writing (partitions/files). SHIR copies use node resources instead of DIUs. Partitioned SQL reads (physical/dynamic range), many files, staged copy (e.g., to Synapse with COPY/PolyBase) and compression choices affect speed. Monitoring shows per-stage duration (queue, pre-copy, transfer: reading/writing) and bottleneck hints.

## Detailed Explanation

Tuning order:
1. Check the bottleneck in Copy details.
2. Improve source (indexes, partition option).
3. Increase DIU/parallelCopies.
4. Scale sink (SQL DTU/vCores, Synapse DWU).
5. For SHIR, scale nodes/concurrent jobs.

**Practical situation:** 200 GB table: dynamic range on OrderId, parallelCopies 16, DIU 32 → time dropped heavily.

## Simple Explanation

More lorries (DIUs) and more lanes (parallel copies) only help if the loading dock (source/sink) can keep up.

## Why It Matters

Performance tuning is an advanced interview favorite.

## How It Works Internally

1. Run once with Auto.
2. Read bottleneck and DIU used.
3. Partition source reads.
4. Raise DIU/parallelCopies stepwise.
5. Scale sink if writes are slow.

## Visual Explanation

Concept map for **Copy performance (DIUs, parallel copy)**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Data Factory<br/>module: Copy Activity"] --> T(["Copy performance (DIUs,<br/>parallel copy)"])
  T --> D["What it is<br/>DIU (Data Integration Unit): unit<br/>of CPU/memory/network on Azure IR,<br/>from 2 up to 256 per Copy (Auto by<br/>default)."]
  T --> W["Why it matters<br/>Performance tuning is an advanced<br/>interview favorite."]
  D --> E["Real example<br/>Increasing DIUs did nothing<br/>because the Azure SQL sink was at<br/>100% log IO, scaling the database<br/>fixed it."]
  D --> M["Watch out<br/>Raising DIUs when the source/sink<br/>is the bottleneck."]
```

## Comparison Table

| Lever | Applies to |
| --- | --- |
| DIU 2–256 | Azure IR copies |
| parallelCopies | Partitions/files in parallel |
| Partition option | SQL sources |
| Staged copy | Synapse/Snowflake sinks |
| Nodes/concurrent jobs | SHIR |

## Real-World Example

Increasing DIUs did nothing because the Azure SQL sink was at 100% log IO; scaling the database fixed it.

## Platform Syntax Reference

```json
"dataIntegrationUnits": 32,
"parallelCopies": 16,
"source": { "type": "AzureSqlSource", "partitionOption": "DynamicRange",
            "partitionSettings": { "partitionColumnName": "OrderId" } }
```

**Not executed:** Requires an Azure Data Factory instance; adapt names to your factory.

## Common Mistakes

- Raising DIUs when the source/sink is the bottleneck.
- Single huge file, which limits parallelism.
- Expecting DIUs to apply to SHIR.

## Troubleshooting

Copy details show 'Transfer – reading from source' long → tune source; 'writing to sink' long → scale sink; long 'queue' → IR capacity.

## Interview Questions

### Q: What is a DIU?
> level: Intermediate | type: Definition

A measure of compute power for Copy on Azure IR, 2–256 per copy.

### Q: DIU vs parallelCopies?
> level: Advanced | type: Comparison

DIU = compute power; parallelCopies = number of parallel read/write threads.

### Q: Copy is slow. How do you troubleshoot?
> level: Advanced | type: Troubleshooting

Check stage durations in monitoring; tune the slow side (source partitioning, sink scale) before adding DIUs.

## Check Your Understanding

<details>
<summary>Do DIUs apply to self-hosted IR copies?</summary>

**Answer:** No; SHIR uses node resources.

</details>

## Practice

1. Run a copy at DIU Auto, 8, 32 and compare.

## Summary

- DIU = power, parallelCopies = threads.
- Find bottleneck first.
- Partition sources; scale sinks.
