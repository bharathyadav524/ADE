---
id: c25-t040
title: "Triggering Databricks from ADF"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [azure-databricks, triggering-databricks-from-adf]
objectives:
  - "Explain Triggering Databricks from ADF in an interview."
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

**Triggering Databricks from ADF**

## Short Interview Definition

ADF can launch a Databricks notebook or job through linked services and activities.

## Technical Definition

ADF passes baseParameters, waits for execution and receives status/output; managed identity or service principal provides access.

## Detailed Explanation

ADF can launch a Databricks notebook or job through linked services and activities. ADF passes baseParameters, waits for execution and receives status/output; managed identity or service principal provides access. In an enterprise implementation, define the owner, permissions, configuration and measurable success criteria before production rollout.

## Simple Explanation

Think of this as one part of a data platform workflow: adf pipeline leads to databricks activity, then notebook + widgets, and finally delta tables. Each step has a separate responsibility.

## Why It Matters

ADF Copy lands Bronze, then invokes Databricks Silver and Gold notebooks. Understanding triggering databricks from adf helps you choose the right implementation and avoid avoidable production failures.

## How It Works Internally

1. Establish the required identity, input and configuration for triggering databricks from adf.
2. ADF passes baseParameters, waits for execution and receives status/output; managed identity or service principal provides access.
3. Run or query the configured resource and inspect outputs, metrics or permissions.
4. Handle retries, failures and audit evidence before promoting to production.

## Visual Explanation

This diagram shows how **Triggering Databricks from ADF** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["Kafka / Event Hubs / files"] --> RS["readStream"] --> TR["transform"] --> WS["writeStream"]
  WS --> SINK[("Delta table")]
  WS --> CP[("checkpoint<br/>offsets + state")]
  T["trigger: every 1 min / availableNow"] -.-> WS
```

## Real-World Example

ADF Copy lands Bronze, then invokes Databricks Silver and Gold notebooks.

## Platform Syntax Reference

```python
dbutils.widgets.text("load_date", "")
load_date = dbutils.widgets.get("load_date")
dbutils.notebook.exit("done")
```

**Not executed:** Reference syntax for Azure Databricks. Adapt workspace names, privileges, runtime version and resource paths before use.

## Common Mistakes

- Passing secrets as plain notebook parameters or leaving cluster running.
- Skipping a representative test with production-like data and permissions.

## Troubleshooting

If triggering databricks from adf behaves unexpectedly, check the exact exception and affected run, verify identities and configuration, then compare the observed output with the expected result. Specifically watch for: passing secrets as plain notebook parameters or leaving cluster running.

## Interview Questions

### Q: Triggering Databricks from ADF?
> level: Basic | type: Definition

ADF can launch a Databricks notebook or job through linked services and activities.

### Q: What happens internally?
> level: Intermediate | type: Comparison

ADF passes baseParameters, waits for execution and receives status/output; managed identity or service principal provides access.

### Q: Describe a production use case and a risk.
> level: Advanced | type: Scenario-based

Use case: ADF Copy lands Bronze, then invokes Databricks Silver and Gold notebooks. Risk: Passing secrets as plain notebook parameters or leaving cluster running.

## Check Your Understanding

<details>
<summary>What is the key production risk for triggering databricks from adf?</summary>

**Answer:** Passing secrets as plain notebook parameters or leaving cluster running.

</details>

## Practice

1. Sketch the data or control flow for triggering databricks from adf.
2. Explain how you would test this scenario: ADF Copy lands Bronze, then invokes Databricks Silver and Gold notebooks.

## Summary

- ADF can launch a Databricks notebook or job through linked services and activities.
- ADF passes baseParameters, waits for execution and receives status/output; managed identity or service principal provides access.
- Avoid: Passing secrets as plain notebook parameters or leaving cluster running.
