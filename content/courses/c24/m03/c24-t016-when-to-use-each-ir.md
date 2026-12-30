---
id: c24-t016
title: "When to use each IR"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, when-to-use-each-ir]
objectives:
  - "'When to use each IR' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t015]
related: [c24-t013, c24-t014, c24-t015]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**When to use each IR**

## Short Interview Definition

Choose the IR based on where the data is, which network it sits in, and what kind of work runs.

## Technical Definition

Decision rules: public cloud endpoints → Azure IR; private endpoints in Azure → Azure IR in managed VNet or SHIR on a VM in the VNet; on-prem → SHIR; SSIS packages → Azure-SSIS IR; Mapping Data Flows → Azure IR only. For on-prem → cloud copies, the SHIR does the whole copy.

## Detailed Explanation

Common hybrid case: Copy from on-prem to ADLS runs on SHIR; the following data flow runs on Azure IR reading from ADLS.

**Practical situation:** SAP on-prem → SHIR; ADLS → Azure SQL → AutoResolve; private Synapse → managed VNet IR.

## Simple Explanation

Choose the vehicle by road: public road (Azure IR), private campus (SHIR), special old cargo (SSIS IR).

## Why It Matters

Scenario questions often ask you to pick an IR.

## How It Works Internally

1. Where is the source and sink?
2. Is there a private network boundary?
3. Is it Copy, data flow, or SSIS?
4. Any residency requirement?
5. Pick IR and set connectVia.

## Visual Explanation

```mermaid
flowchart TB
  Q1{"SSIS package?"} -->|"Yes"| X["Azure-SSIS IR"]
  Q1 -->|"No"| Q2{"Source on-prem or<br/>private non-Azure network?"}
  Q2 -->|"Yes"| S["Self-hosted IR"]
  Q2 -->|"No"| Q3{"Private endpoint only?"}
  Q3 -->|"Yes"| M["Azure IR + managed VNet"]
  Q3 -->|"No"| A["Azure IR"]
```

## Comparison Table

| Scenario | IR |
| --- | --- |
| Blob → ADLS | Azure IR |
| On-prem SQL → ADLS | Self-hosted IR |
| Data flow | Azure IR |
| SSIS package | Azure-SSIS IR |
| Private-endpoint storage | Managed VNet Azure IR |

## Real-World Example

An architect moved private-endpoint copies from a SHIR VM to managed VNet IR to remove VM patching.

## Common Mistakes

- Trying to run data flows on SHIR.
- Using SHIR for all cloud-to-cloud copies (unnecessary load).

## Troubleshooting

If a hybrid copy is slow, check SHIR CPU/network and consider more nodes or concurrent jobs limit.

## Interview Questions

### Q: Can Mapping Data Flows run on self-hosted IR?
> level: Intermediate | type: Definition

No, only on Azure IR.

### Q: Source on-prem, sink ADLS: which IR does the copy?
> level: Intermediate | type: Scenario-based

The self-hosted IR.

### Q: Storage has public access disabled. Options?
> level: Advanced | type: Scenario-based

Managed VNet Azure IR with managed private endpoint, or SHIR on a VM that can reach the private endpoint.

## Check Your Understanding

<details>
<summary>Which IR do you use for Blob → Azure SQL copy?</summary>

**Answer:** Azure IR.

</details>

## Practice

1. Fill the decision table for your project.

## Summary

- Location + network + work type decide IR.
- Data flows only on Azure IR.
- Hybrid copies run on SHIR.
