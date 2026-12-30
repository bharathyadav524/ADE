---
id: c27-t018
title: "Data lineage"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, data-lineage]
objectives:
  - "Explain Data lineage in an interview."
  - "Apply it in a governed production data platform."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 27 review draft.
---
## Interview Question

**Data lineage**

## Short Interview Definition

Data lineage tracks where data originates, how it transforms and which downstream assets depend on it.

## Technical Definition

Capture table- and column-level reads/writes from supported engines, link transformations and expose upstream/downstream graphs.

## Detailed Explanation

Data lineage tracks where data originates, how it transforms and which downstream assets depend on it.

**How it works:** Capture table- and column-level reads/writes from supported engines, link transformations and expose upstream/downstream graphs.

**Example:** Before changing customer_id, identify dashboards and models affected.

## Simple Explanation

The core idea of data lineage is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Before changing customer_id, identify dashboards and models affected.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Capture table- and column-level reads/writes from supported engines, link transformations and expose upstream/downstream graphs.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

This diagram shows how **Data lineage** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC[("SQL / ADLS / Databricks")] --> SCAN["scan + classify (PII)"]
  SCAN --> CAT["data catalog<br/>owners, glossary, sensitivity"]
  CAT --> LIN["lineage: source -> pipeline -> report"]
  CAT --> ACC["access requests + policies"]
```

## Real-World Example

Before changing customer_id, identify dashboards and models affected.

## Platform Syntax Reference

```text
ERP.Orders -> Bronze.Orders -> Silver.Orders -> Gold.DailySales -> Power BI revenue
```

**Not executed:** Reference only; adapt to your environment and permissions.

## Common Mistakes

- Assuming automatic lineage covers every external script.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Assuming automatic lineage covers every external script. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Data lineage?
> level: Basic | type: Definition

Data lineage tracks where data originates, how it transforms and which downstream assets depend on it.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Capture table- and column-level reads/writes from supported engines, link transformations and expose upstream/downstream graphs.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Before changing customer_id, identify dashboards and models affected. Watch for: Assuming automatic lineage covers every external script.

## Check Your Understanding

<details>
<summary>What is a key risk in data lineage?</summary>

**Answer:** Assuming automatic lineage covers every external script.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for data lineage.
2. Design a validation or access test for: Before changing customer_id, identify dashboards and models affected.

## Summary

- Data lineage tracks where data originates, how it transforms and which downstream assets depend on it.
- Capture table- and column-level reads/writes from supported engines, link transformations and expose upstream/downstream graphs.
- **Avoid:** Assuming automatic lineage covers every external script.
