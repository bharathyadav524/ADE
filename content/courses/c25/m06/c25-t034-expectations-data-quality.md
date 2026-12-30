---
id: c25-t034
title: "Expectations (data quality)"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-databricks, expectations-data-quality]
objectives:
  - "Explain Expectations (data quality) in an interview."
  - "Describe the implementation and operational risks."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Initial topic-specific review draft.
---

## Interview Question

**Expectations (data quality)**

## Short Interview Definition

Expectations define data quality constraints and actions such as warn, drop or fail on invalid records.

## Technical Definition

Pipeline expectations evaluate predicates; metrics show violations; fail mode blocks bad data from passing silently.

## Detailed Explanation

Expectations define data quality constraints and actions such as warn, drop or fail on invalid records. Pipeline expectations evaluate predicates; metrics show violations; fail mode blocks bad data from passing silently. In an enterprise implementation, define the owner, permissions, configuration and measurable success criteria before production rollout.

## Simple Explanation

Think of this as one part of a data platform workflow: expectations (data quality) leads to configure / authorize, then execute / evaluate, and finally observe / verify. Each step has a separate responsibility.

## Why It Matters

Reject negative transaction amounts in a Silver table. Understanding expectations (data quality) helps you choose the right implementation and avoid avoidable production failures.

## How It Works Internally

1. Establish the required identity, input and configuration for expectations (data quality).
2. Pipeline expectations evaluate predicates; metrics show violations; fail mode blocks bad data from passing silently.
3. Run or query the configured resource and inspect outputs, metrics or permissions.
4. Handle retries, failures and audit evidence before promoting to production.

## Visual Explanation

This diagram shows how **Expectations (data quality)** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  B["@dlt.table bronze"] --> S["@dlt.table silver<br/>@dlt.expect_or_drop('valid_amount', 'amount > 0')"]
  S --> G["gold aggregate"]
  S --> Q["data quality metrics: passed / dropped rows"]
```

## Real-World Example

Reject negative transaction amounts in a Silver table.

## Platform Syntax Reference

```python
@dp.expect_or_drop("valid_amount", "amount >= 0")
```

**Not executed:** Reference syntax for Azure Databricks. Adapt workspace names, privileges, runtime version and resource paths before use.

## Common Mistakes

- Dropping invalid records without monitoring their counts.
- Skipping a representative test with production-like data and permissions.

## Troubleshooting

If expectations (data quality) behaves unexpectedly, check the exact exception and affected run, verify identities and configuration, then compare the observed output with the expected result. Specifically watch for: dropping invalid records without monitoring their counts.

## Interview Questions

### Q: Expectations (data quality)?
> level: Basic | type: Definition

Expectations define data quality constraints and actions such as warn, drop or fail on invalid records.

### Q: What happens internally?
> level: Intermediate | type: Comparison

Pipeline expectations evaluate predicates; metrics show violations; fail mode blocks bad data from passing silently.

### Q: Describe a production use case and a risk.
> level: Advanced | type: Scenario-based

Use case: Reject negative transaction amounts in a Silver table. Risk: Dropping invalid records without monitoring their counts.

## Check Your Understanding

<details>
<summary>What is the key production risk for expectations (data quality)?</summary>

**Answer:** Dropping invalid records without monitoring their counts.

</details>

## Practice

1. Sketch the data or control flow for expectations (data quality).
2. Explain how you would test this scenario: Reject negative transaction amounts in a Silver table.

## Summary

- Expectations define data quality constraints and actions such as warn, drop or fail on invalid records.
- Pipeline expectations evaluate predicates; metrics show violations; fail mode blocks bad data from passing silently.
- Avoid: Dropping invalid records without monitoring their counts.
