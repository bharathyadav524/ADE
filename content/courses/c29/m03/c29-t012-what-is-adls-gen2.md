---
id: c29-t012
title: "What is ADLS Gen2?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-storage, databases, what-is-adls-gen2]
objectives:
  - "Explain What is ADLS Gen2? clearly in an interview."
  - "Choose the right Azure service and validate it in production."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Topic-specific course review draft.
---
## Interview Question

**What is ADLS Gen2?**

## Short Interview Definition

ADLS Gen2 is Azure Blob Storage with hierarchical namespace enabled for big-data filesystem semantics.

## Technical Definition

It provides atomic directory operations, POSIX-like ACLs and ABFS/DFS endpoints, enabling Spark/Hadoop lake workloads.

## Detailed Explanation

**What it means:** ADLS Gen2 is Azure Blob Storage with hierarchical namespace enabled for big-data filesystem semantics.

**What happens under the hood:** It provides atomic directory operations, POSIX-like ACLs and ABFS/DFS endpoints, enabling Spark/Hadoop lake workloads.

**When to use it:** Store Bronze, Silver and Gold Delta tables in ADLS Gen2.

**Design trade-off:** Creating a storage account without hierarchical namespace when directory operations are required.

## Simple Explanation

Think about the job the service must do. ADLS Gen2 is Azure Blob Storage with hierarchical namespace enabled for big-data filesystem semantics. The important choice is whether its performance, access pattern and failure behavior match your application.

## Why It Matters

Store Bronze, Silver and Gold Delta tables in ADLS Gen2. A wrong storage or database choice can increase latency, costs or recovery risk.

## How It Works Internally

1. Select the service, region, tier and identity based on workload requirements.
2. It provides atomic directory operations, POSIX-like ACLs and ABFS/DFS endpoints, enabling Spark/Hadoop lake workloads.
3. Read or write data using the supported API and verify the access pattern.
4. Test failures, monitor performance/cost and confirm recovery behavior.

## Visual Explanation

This diagram shows how **What is ADLS Gen2?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  SA["Storage account (HNS enabled)"] --> C["container: datalake"]
  C --> B["/bronze/sales/2026/12/"]
  C --> S["/silver/sales/"]
  C --> G["/gold/"]
  ACL["POSIX ACLs per folder + RBAC"] -.-> B
```

## Real-World Example

Store Bronze, Silver and Gold Delta tables in ADLS Gen2.

## Platform Syntax Reference

```python
df = spark.read.parquet("abfss://bronze@storageacct.dfs.core.windows.net/erp/orders/")
```

**Reference only, not executed:** Adapt account names, endpoints, permissions and versions.

## Common Mistakes

- Creating a storage account without hierarchical namespace when directory operations are required.
- Ignoring service limits, recovery objectives or least-privilege access.

## Troubleshooting

**Symptom to investigate:** Creating a storage account without hierarchical namespace when directory operations are required.

Check the selected SKU/region, effective RBAC and network access, request error/status, and service metrics. Reproduce with a minimal request, then compare the result with expected data and recovery behavior.

## Interview Questions

### Q: What is ADLS Gen2??
> level: Basic | type: Definition

ADLS Gen2 is Azure Blob Storage with hierarchical namespace enabled for big-data filesystem semantics.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

It provides atomic directory operations, POSIX-like ACLs and ABFS/DFS endpoints, enabling Spark/Hadoop lake workloads.

### Q: When would you use it and what could go wrong?
> level: Advanced | type: Scenario-based

Store Bronze, Silver and Gold Delta tables in ADLS Gen2. **Risk:** Creating a storage account without hierarchical namespace when directory operations are required.

## Check Your Understanding

<details>
<summary>What is the key pitfall with what is adls gen2??</summary>

**Answer:** Creating a storage account without hierarchical namespace when directory operations are required.

</details>

## Practice

1. Read a Parquet path using abfss and compare it with blob URL access.
2. Describe how to validate security, performance and failure recovery for this scenario.

## Summary

- ADLS Gen2 is Azure Blob Storage with hierarchical namespace enabled for big-data filesystem semantics.
- It provides atomic directory operations, POSIX-like ACLs and ABFS/DFS endpoints, enabling Spark/Hadoop lake workloads.
- **Avoid:** Creating a storage account without hierarchical namespace when directory operations are required.
