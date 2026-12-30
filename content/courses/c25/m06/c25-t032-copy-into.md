---
id: c25-t032
title: "COPY INTO"
status: review
sample: false
difficulty: Advanced
version: 0.9.0
updated: 2026-12-30
tags: [azure-databricks, copy-into]
objectives:
  - "Explain COPY INTO in an interview."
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

**COPY INTO**

## Short Interview Definition

COPY INTO incrementally loads files into a Delta table with built-in tracking of previously loaded files.

## Technical Definition

The SQL command reads a source path and format; repeated runs skip already ingested files unless forced.

## Detailed Explanation

COPY INTO incrementally loads files into a Delta table with built-in tracking of previously loaded files. The SQL command reads a source path and format; repeated runs skip already ingested files unless forced. In an enterprise implementation, define the owner, permissions, configuration and measurable success criteria before production rollout.

## Simple Explanation

Think of this as one part of a data platform workflow: copy into leads to configure / authorize, then execute / evaluate, and finally observe / verify. Each step has a separate responsibility.

## Why It Matters

Load small scheduled CSV batches without running a continuous stream. Understanding copy into helps you choose the right implementation and avoid avoidable production failures.

## How It Works Internally

1. Establish the required identity, input and configuration for copy into.
2. The SQL command reads a source path and format; repeated runs skip already ingested files unless forced.
3. Run or query the configured resource and inspect outputs, metrics or permissions.
4. Handle retries, failures and audit evidence before promoting to production.

## Visual Explanation

Concept map for **COPY INTO**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Databricks<br/>module: Data Engineering on Databricks"] --> T(["COPY INTO"])
  T --> D["What it is<br/>The SQL command reads a source<br/>path and format, repeated runs<br/>skip already ingested files unless<br/>forced."]
  T --> W["Why it matters<br/>Load small scheduled CSV batches<br/>without running a continuous<br/>stream."]
  D --> E["Real example<br/>Load small scheduled CSV batches<br/>without running a continuous<br/>stream."]
  D --> M["Watch out<br/>Using FORCE=TRUE without<br/>understanding duplicate risks."]
```

## Real-World Example

Load small scheduled CSV batches without running a continuous stream.

## Platform Syntax Reference

```sql
COPY INTO prod.bronze.orders FROM 'abfss://landing@storageacct.dfs.core.windows.net/orders/' FILEFORMAT = JSON;
```

**Not executed:** Reference syntax for Azure Databricks. Adapt workspace names, privileges, runtime version and resource paths before use.

## Common Mistakes

- Using FORCE=TRUE without understanding duplicate risks.
- Skipping a representative test with production-like data and permissions.

## Troubleshooting

If copy into behaves unexpectedly, check the exact exception and affected run, verify identities and configuration, then compare the observed output with the expected result. Specifically watch for: using force=true without understanding duplicate risks.

## Interview Questions

### Q: COPY INTO?
> level: Basic | type: Definition

COPY INTO incrementally loads files into a Delta table with built-in tracking of previously loaded files.

### Q: What happens internally?
> level: Intermediate | type: Scenario-based

The SQL command reads a source path and format; repeated runs skip already ingested files unless forced.

### Q: Describe a production use case and a risk.
> level: Advanced | type: Scenario-based

Use case: Load small scheduled CSV batches without running a continuous stream. Risk: Using FORCE=TRUE without understanding duplicate risks.

## Check Your Understanding

<details>
<summary>What is the key production risk for copy into?</summary>

**Answer:** Using FORCE=TRUE without understanding duplicate risks.

</details>

## Practice

1. Sketch the data or control flow for copy into.
2. Explain how you would test this scenario: Load small scheduled CSV batches without running a continuous stream.

## Summary

- COPY INTO incrementally loads files into a Delta table with built-in tracking of previously loaded files.
- The SQL command reads a source path and format; repeated runs skip already ingested files unless forced.
- Avoid: Using FORCE=TRUE without understanding duplicate risks.
