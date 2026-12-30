---
id: c25-t017
title: "Widgets and parameters"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-databricks, widgets-and-parameters]
objectives:
  - "Explain Widgets and parameters in an interview."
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

**Widgets and parameters**

## Short Interview Definition

Widgets expose notebook input parameters, commonly passed from jobs or Azure Data Factory.

## Technical Definition

Create text/dropdown widgets and read strings with dbutils.widgets.get; validate and convert types explicitly.

## Detailed Explanation

Widgets expose notebook input parameters, commonly passed from jobs or Azure Data Factory. Create text/dropdown widgets and read strings with dbutils.widgets.get; validate and convert types explicitly. In an enterprise implementation, define the owner, permissions, configuration and measurable success criteria before production rollout.

## Simple Explanation

Think of this as one part of a data platform workflow: widgets and parameters leads to configure / authorize, then execute / evaluate, and finally observe / verify. Each step has a separate responsibility.

## Why It Matters

ADF passes load_date=2026-12-08 to a Silver processing notebook. Understanding widgets and parameters helps you choose the right implementation and avoid avoidable production failures.

## How It Works Internally

1. Establish the required identity, input and configuration for widgets and parameters.
2. Create text/dropdown widgets and read strings with dbutils.widgets.get; validate and convert types explicitly.
3. Run or query the configured resource and inspect outputs, metrics or permissions.
4. Handle retries, failures and audit evidence before promoting to production.

## Visual Explanation

This diagram shows how **Widgets and parameters** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  JOB["job parameter run_date"] --> W["dbutils.widgets.get('run_date')"]
  KV[("Azure Key Vault")] --> SS["secret scope"]
  SS --> SG["dbutils.secrets.get(scope, key) (redacted in output)"]
```

## Real-World Example

ADF passes load_date=2026-12-08 to a Silver processing notebook.

## Platform Syntax Reference

```python
dbutils.widgets.text("load_date", "2026-12-08")
load_date = dbutils.widgets.get("load_date")
```

**Not executed:** Reference syntax for Azure Databricks. Adapt workspace names, privileges, runtime version and resource paths before use.

## Common Mistakes

- Trusting arbitrary widget input as safe SQL identifiers.
- Skipping a representative test with production-like data and permissions.

## Troubleshooting

If widgets and parameters behaves unexpectedly, check the exact exception and affected run, verify identities and configuration, then compare the observed output with the expected result. Specifically watch for: trusting arbitrary widget input as safe sql identifiers.

## Interview Questions

### Q: Widgets and parameters?
> level: Basic | type: Definition

Widgets expose notebook input parameters, commonly passed from jobs or Azure Data Factory.

### Q: What happens internally?
> level: Intermediate | type: Scenario-based

Create text/dropdown widgets and read strings with dbutils.widgets.get; validate and convert types explicitly.

### Q: Describe a production use case and a risk.
> level: Advanced | type: Scenario-based

Use case: ADF passes load_date=2026-12-08 to a Silver processing notebook. Risk: Trusting arbitrary widget input as safe SQL identifiers.

## Check Your Understanding

<details>
<summary>What is the key production risk for widgets and parameters?</summary>

**Answer:** Trusting arbitrary widget input as safe SQL identifiers.

</details>

## Practice

1. Sketch the data or control flow for widgets and parameters.
2. Explain how you would test this scenario: ADF passes load_date=2026-12-08 to a Silver processing notebook.

## Summary

- Widgets expose notebook input parameters, commonly passed from jobs or Azure Data Factory.
- Create text/dropdown widgets and read strings with dbutils.widgets.get; validate and convert types explicitly.
- Avoid: Trusting arbitrary widget input as safe SQL identifiers.
