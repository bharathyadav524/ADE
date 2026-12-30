---
id: c27-t007
title: "DLT expectations"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, dlt-expectations]
objectives:
  - "Explain DLT expectations in an interview."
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

**DLT expectations**

## Short Interview Definition

Lakeflow/DLT expectations attach quality predicates to declarative pipelines with warn, drop or fail behavior.

## Technical Definition

Decorators or SQL constraints evaluate rows during pipeline processing and expose quality metrics.

## Detailed Explanation

Lakeflow/DLT expectations attach quality predicates to declarative pipelines with warn, drop or fail behavior.

**How it works:** Decorators or SQL constraints evaluate rows during pipeline processing and expose quality metrics.

**Example:** Drop records with null order_id from Silver while counting violations.

## Simple Explanation

The core idea of dlt expectations is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Drop records with null order_id from Silver while counting violations.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Decorators or SQL constraints evaluate rows during pipeline processing and expose quality metrics.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

This diagram shows how **DLT expectations** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  B["@dlt.table bronze"] --> S["@dlt.table silver<br/>@dlt.expect_or_drop('valid_amount', 'amount > 0')"]
  S --> G["gold aggregate"]
  S --> Q["data quality metrics: passed / dropped rows"]
```

## Real-World Example

Drop records with null order_id from Silver while counting violations.

## Platform Syntax Reference

```python
@dp.expect_or_drop("valid_order", "order_id IS NOT NULL AND amount >= 0")
```

**Not executed:** Reference only; adapt to your environment and permissions.

## Common Mistakes

- Dropping records without keeping a recoverable Bronze copy.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Dropping records without keeping a recoverable Bronze copy. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: DLT expectations?
> level: Basic | type: Definition

Lakeflow/DLT expectations attach quality predicates to declarative pipelines with warn, drop or fail behavior.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Decorators or SQL constraints evaluate rows during pipeline processing and expose quality metrics.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Drop records with null order_id from Silver while counting violations. Watch for: Dropping records without keeping a recoverable Bronze copy.

## Check Your Understanding

<details>
<summary>What is a key risk in dlt expectations?</summary>

**Answer:** Dropping records without keeping a recoverable Bronze copy.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for dlt expectations.
2. Design a validation or access test for: Drop records with null order_id from Silver while counting violations.

## Summary

- Lakeflow/DLT expectations attach quality predicates to declarative pipelines with warn, drop or fail behavior.
- Decorators or SQL constraints evaluate rows during pipeline processing and expose quality metrics.
- **Avoid:** Dropping records without keeping a recoverable Bronze copy.
