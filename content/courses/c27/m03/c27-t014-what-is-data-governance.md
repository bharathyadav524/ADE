---
id: c27-t014
title: "What is data governance?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, what-is-data-governance]
objectives:
  - "Explain What is data governance? in an interview."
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

**What is data governance?**

## Short Interview Definition

Data governance is the accountability framework for data ownership, policies, definitions, access and lifecycle.

## Technical Definition

Establish owners, stewards, classification, catalog, quality SLAs, access approval and audit processes.

## Detailed Explanation

Data governance is the accountability framework for data ownership, policies, definitions, access and lifecycle.

**How it works:** Establish owners, stewards, classification, catalog, quality SLAs, access approval and audit processes.

**Example:** Define who owns the customer master and approves sharing with analysts.

## Simple Explanation

The core idea of what is data governance? is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Define who owns the customer master and approves sharing with analysts.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Establish owners, stewards, classification, catalog, quality SLAs, access approval and audit processes.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

This diagram shows how **What is data governance?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC[("SQL / ADLS / Databricks")] --> SCAN["scan + classify (PII)"]
  SCAN --> CAT["data catalog<br/>owners, glossary, sensitivity"]
  CAT --> LIN["lineage: source -> pipeline -> report"]
  CAT --> ACC["access requests + policies"]
```

## Real-World Example

Define who owns the customer master and approves sharing with analysts.

## Common Mistakes

- Buying a catalog tool without assigning decision-makers.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Buying a catalog tool without assigning decision-makers. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: What is data governance??
> level: Basic | type: Definition

Data governance is the accountability framework for data ownership, policies, definitions, access and lifecycle.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Establish owners, stewards, classification, catalog, quality SLAs, access approval and audit processes.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Define who owns the customer master and approves sharing with analysts. Watch for: Buying a catalog tool without assigning decision-makers.

## Check Your Understanding

<details>
<summary>What is a key risk in what is data governance??</summary>

**Answer:** Buying a catalog tool without assigning decision-makers.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for what is data governance?.
2. Design a validation or access test for: Define who owns the customer master and approves sharing with analysts.

## Summary

- Data governance is the accountability framework for data ownership, policies, definitions, access and lifecycle.
- Establish owners, stewards, classification, catalog, quality SLAs, access approval and audit processes.
- **Avoid:** Buying a catalog tool without assigning decision-makers.
