---
id: c25-t030
title: "Lineage"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-databricks, lineage]
objectives:
  - "Explain Lineage in an interview."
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

**Lineage**

## Short Interview Definition

Lineage records upstream and downstream dependencies of supported tables and columns.

## Technical Definition

Supported SQL/Spark operations emit lineage metadata that appears in Catalog Explorer and system tables where available.

## Detailed Explanation

Lineage records upstream and downstream dependencies of supported tables and columns. Supported SQL/Spark operations emit lineage metadata that appears in Catalog Explorer and system tables where available. In an enterprise implementation, define the owner, permissions, configuration and measurable success criteria before production rollout.

## Simple Explanation

Think of this as one part of a data platform workflow: lineage leads to configure / authorize, then execute / evaluate, and finally observe / verify. Each step has a separate responsibility.

## Why It Matters

Trace a bad KPI from a dashboard back to Bronze source columns. Understanding lineage helps you choose the right implementation and avoid avoidable production failures.

## How It Works Internally

1. Establish the required identity, input and configuration for lineage.
2. Supported SQL/Spark operations emit lineage metadata that appears in Catalog Explorer and system tables where available.
3. Run or query the configured resource and inspect outputs, metrics or permissions.
4. Handle retries, failures and audit evidence before promoting to production.

## Visual Explanation

This diagram shows how **Lineage** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC[("SQL / ADLS / Databricks")] --> SCAN["scan + classify (PII)"]
  SCAN --> CAT["data catalog<br/>owners, glossary, sensitivity"]
  CAT --> LIN["lineage: source -> pipeline -> report"]
  CAT --> ACC["access requests + policies"]
```

## Real-World Example

Trace a bad KPI from a dashboard back to Bronze source columns.

## Common Mistakes

- Assuming lineage captures every external script or uninstrumented tool.
- Skipping a representative test with production-like data and permissions.

## Troubleshooting

If lineage behaves unexpectedly, check the exact exception and affected run, verify identities and configuration, then compare the observed output with the expected result. Specifically watch for: assuming lineage captures every external script or uninstrumented tool.

## Interview Questions

### Q: Lineage?
> level: Basic | type: Definition

Lineage records upstream and downstream dependencies of supported tables and columns.

### Q: What happens internally?
> level: Intermediate | type: Definition

Supported SQL/Spark operations emit lineage metadata that appears in Catalog Explorer and system tables where available.

### Q: Describe a production use case and a risk.
> level: Advanced | type: Scenario-based

Use case: Trace a bad KPI from a dashboard back to Bronze source columns. Risk: Assuming lineage captures every external script or uninstrumented tool.

## Check Your Understanding

<details>
<summary>What is the key production risk for lineage?</summary>

**Answer:** Assuming lineage captures every external script or uninstrumented tool.

</details>

## Practice

1. Sketch the data or control flow for lineage.
2. Explain how you would test this scenario: Trace a bad KPI from a dashboard back to Bronze source columns.

## Summary

- Lineage records upstream and downstream dependencies of supported tables and columns.
- Supported SQL/Spark operations emit lineage metadata that appears in Catalog Explorer and system tables where available.
- Avoid: Assuming lineage captures every external script or uninstrumented tool.
