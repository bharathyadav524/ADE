---
id: c25-t022
title: "Accessing ADLS Gen2"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-databricks, accessing-adls-gen2]
objectives:
  - "Explain Accessing ADLS Gen2 in an interview."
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

**Accessing ADLS Gen2**

## Short Interview Definition

Access ADLS Gen2 through Unity Catalog storage credentials and external locations, or supported direct ABFS access.

## Technical Definition

A managed identity or service principal obtains authorization; abfss://container@account.dfs.core.windows.net/path identifies a location.

## Detailed Explanation

Access ADLS Gen2 through Unity Catalog storage credentials and external locations, or supported direct ABFS access. A managed identity or service principal obtains authorization; abfss://container@account.dfs.core.windows.net/path identifies a location. In an enterprise implementation, define the owner, permissions, configuration and measurable success criteria before production rollout.

## Simple Explanation

Think of this as one part of a data platform workflow: accessing adls gen2 leads to configure / authorize, then execute / evaluate, and finally observe / verify. Each step has a separate responsibility.

## Why It Matters

Read Bronze Parquet from an approved external location. Understanding accessing adls gen2 helps you choose the right implementation and avoid avoidable production failures.

## How It Works Internally

1. Establish the required identity, input and configuration for accessing adls gen2.
2. A managed identity or service principal obtains authorization; abfss://container@account.dfs.core.windows.net/path identifies a location.
3. Run or query the configured resource and inspect outputs, metrics or permissions.
4. Handle retries, failures and audit evidence before promoting to production.

## Visual Explanation

This diagram shows how **Accessing ADLS Gen2** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  SA["Storage account (HNS enabled)"] --> C["container: datalake"]
  C --> B["/bronze/sales/2026/12/"]
  C --> S["/silver/sales/"]
  C --> G["/gold/"]
  ACL["POSIX ACLs per folder + RBAC"] -.-> B
```

## Real-World Example

Read Bronze Parquet from an approved external location.

## Platform Syntax Reference

```python
df = spark.read.parquet("abfss://raw@storageacct.dfs.core.windows.net/orders/")
```

**Not executed:** Reference syntax for Azure Databricks. Adapt workspace names, privileges, runtime version and resource paths before use.

## Common Mistakes

- Embedding storage account keys directly in notebook source.
- Skipping a representative test with production-like data and permissions.

## Troubleshooting

If accessing adls gen2 behaves unexpectedly, check the exact exception and affected run, verify identities and configuration, then compare the observed output with the expected result. Specifically watch for: embedding storage account keys directly in notebook source.

## Interview Questions

### Q: Accessing ADLS Gen2?
> level: Basic | type: Definition

Access ADLS Gen2 through Unity Catalog storage credentials and external locations, or supported direct ABFS access.

### Q: What happens internally?
> level: Intermediate | type: Comparison

A managed identity or service principal obtains authorization; abfss://container@account.dfs.core.windows.net/path identifies a location.

### Q: Describe a production use case and a risk.
> level: Advanced | type: Scenario-based

Use case: Read Bronze Parquet from an approved external location. Risk: Embedding storage account keys directly in notebook source.

## Check Your Understanding

<details>
<summary>What is the key production risk for accessing adls gen2?</summary>

**Answer:** Embedding storage account keys directly in notebook source.

</details>

## Practice

1. Sketch the data or control flow for accessing adls gen2.
2. Explain how you would test this scenario: Read Bronze Parquet from an approved external location.

## Summary

- Access ADLS Gen2 through Unity Catalog storage credentials and external locations, or supported direct ABFS access.
- A managed identity or service principal obtains authorization; abfss://container@account.dfs.core.windows.net/path identifies a location.
- Avoid: Embedding storage account keys directly in notebook source.
