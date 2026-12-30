---
id: c24-t012
title: "How components connect"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, how-components-connect]
objectives:
  - "'How components connect' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t011]
related: [c24-t006, c24-t008, c24-t009, c24-t010, c24-t011]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**How components connect**

## Short Interview Definition

Trigger starts a pipeline; the pipeline runs activities; activities use datasets; datasets use linked services; linked services connect through integration runtimes.

## Technical Definition

Reference chain: `Trigger → Pipeline → Activity → Dataset → LinkedService → IntegrationRuntime`. Parameters flow down the chain: trigger values → pipeline parameters → dataset parameters → linked service parameters. External activities skip datasets and reference a compute linked service directly (for example Databricks).

## Detailed Explanation

Remember this chain; it is how you read any ADF solution and how you debug: check from the top (did the trigger fire?) to the bottom (can the IR reach the store?).

**Practical situation:** Trigger passes `windowStart` → pipeline `load_date` → dataset folder `sales/2026/12/08` → linked service `ls_adls` → AutoResolve IR.

## Simple Explanation

Doorbell (trigger) → task list (pipeline) → worker step (activity) → exact item (dataset) → address and key (linked service) → vehicle (IR).

## Why It Matters

Explaining this chain clearly answers many 'explain ADF' interview questions.

## How It Works Internally

1. Trigger fires with values.
2. Pipeline receives parameters.
3. Activity evaluates expressions.
4. Dataset resolves paths.
5. Linked service resolves connection and IR.
6. IR performs the work.

## Visual Explanation

```mermaid
flowchart LR
  T["Trigger"] --> P["Pipeline"]
  P --> A["Activity"]
  A --> D["Dataset"]
  D --> L["Linked service"]
  L --> I["Integration runtime"]
  I --> S[("Data store")]
  A -.->|"external compute"| L2["Databricks linked service"]
```

## Real-World Example

During an incident, an engineer followed the chain: trigger fired, pipeline ran, Copy failed, dataset path fine, linked service used SHIR whose node was offline — root cause found in 5 minutes.

## Common Mistakes

- Mixing up dataset and linked service roles.
- Not passing parameters down the chain, leading to hard-coded values.

## Troubleshooting

Debug top-down: trigger run → pipeline run → activity run input/output → dataset values → linked service test → IR status.

## Interview Questions

### Q: How do ADF components connect?
> level: Basic | type: Definition

Trigger → pipeline → activity → dataset → linked service → integration runtime → data store.

### Q: How do parameters flow?
> level: Intermediate | type: Definition

From trigger to pipeline parameters, then into dataset and linked service parameters through expressions.

### Q: Copy fails with a timeout to on-prem SQL. Where do you look?
> level: Intermediate | type: Troubleshooting

Check the linked service's IR, SHIR node status and network/firewall from that node to the SQL Server.

## Check Your Understanding

<details>
<summary>Which component does a Databricks Notebook activity reference directly?</summary>

**Answer:** A compute linked service (Azure Databricks).

</details>

## Practice

1. Draw the chain for one of your pipelines.
2. Trace one parameter from trigger to dataset.

## Summary

- Trigger → Pipeline → Activity → Dataset → Linked service → IR.
- Parameters flow down the chain.
- Debug top-down.
