---
id: c25-t054
title: "DLT pipeline with expectations"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-databricks, dlt-pipeline-with-expectations]
objectives:
  - "Explain DLT pipeline with expectations in an interview."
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

**DLT pipeline with expectations**

## Short Interview Definition

A declarative pipeline project creates Bronze/Silver tables with expectations and automatic dependency management.

## Technical Definition

Define streaming table from cloud files, cleaned table with quality rules, and materialized Gold views/tables as supported.

## Detailed Explanation

A declarative pipeline project creates Bronze/Silver tables with expectations and automatic dependency management. Define streaming table from cloud files, cleaned table with quality rules, and materialized Gold views/tables as supported. In an enterprise implementation, define the owner, permissions, configuration and measurable success criteria before production rollout.

## Simple Explanation

Think of this as one part of a data platform workflow: raw records leads to declarative bronze, then expectation gate, and finally silver / gold. Each step has a separate responsibility.

## Why It Matters

Quarantine or drop invalid transactions while tracking quality metrics. Understanding dlt pipeline with expectations helps you choose the right implementation and avoid avoidable production failures.

## How It Works Internally

1. Establish the required identity, input and configuration for dlt pipeline with expectations.
2. Define streaming table from cloud files, cleaned table with quality rules, and materialized Gold views/tables as supported.
3. Run or query the configured resource and inspect outputs, metrics or permissions.
4. Handle retries, failures and audit evidence before promoting to production.

## Visual Explanation

This diagram shows how **DLT pipeline with expectations** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  B["@dlt.table bronze"] --> S["@dlt.table silver<br/>@dlt.expect_or_drop('valid_amount', 'amount > 0')"]
  S --> G["gold aggregate"]
  S --> Q["data quality metrics: passed / dropped rows"]
```

## Real-World Example

Quarantine or drop invalid transactions while tracking quality metrics.

## Platform Syntax Reference

```python
from pyspark import pipelines as dp
@dp.table(name="bronze_orders")
def bronze_orders():
    return spark.readStream.table("prod.bronze.raw_orders")
@dp.table(name="silver_orders")
@dp.expect_or_drop("valid_id", "order_id IS NOT NULL")
def silver_orders():
    return spark.readStream.table("bronze_orders")
```

**Not executed:** Reference syntax for Azure Databricks. Adapt workspace names, privileges, runtime version and resource paths before use.

## Common Mistakes

- Deploying quality rules without measuring rejected rows.
- Skipping a representative test with production-like data and permissions.

## Troubleshooting

If dlt pipeline with expectations behaves unexpectedly, check the exact exception and affected run, verify identities and configuration, then compare the observed output with the expected result. Specifically watch for: deploying quality rules without measuring rejected rows.

## Interview Questions

### Q: DLT pipeline with expectations?
> level: Basic | type: Definition

A declarative pipeline project creates Bronze/Silver tables with expectations and automatic dependency management.

### Q: What happens internally?
> level: Intermediate | type: Definition

Define streaming table from cloud files, cleaned table with quality rules, and materialized Gold views/tables as supported.

### Q: Describe a production use case and a risk.
> level: Advanced | type: Scenario-based

Use case: Quarantine or drop invalid transactions while tracking quality metrics. Risk: Deploying quality rules without measuring rejected rows.

## Check Your Understanding

<details>
<summary>What is the key production risk for dlt pipeline with expectations?</summary>

**Answer:** Deploying quality rules without measuring rejected rows.

</details>

## Practice

1. Sketch the data or control flow for dlt pipeline with expectations.
2. Explain how you would test this scenario: Quarantine or drop invalid transactions while tracking quality metrics.

## Summary

- A declarative pipeline project creates Bronze/Silver tables with expectations and automatic dependency management.
- Define streaming table from cloud files, cleaned table with quality rules, and materialized Gold views/tables as supported.
- Avoid: Deploying quality rules without measuring rejected rows.
