---
id: c29-t040
title: "Private endpoints"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-storage, databases, private-endpoints]
objectives:
  - "Explain Private endpoints clearly in an interview."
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

**Private endpoints**

## Short Interview Definition

Private endpoints expose storage services over private IPs in a VNet using Azure Private Link.

## Technical Definition

Blob and DFS subresources may require separate endpoints and private DNS zones for ADLS Gen2 workflows.

## Detailed Explanation

**What it means:** Private endpoints expose storage services over private IPs in a VNet using Azure Private Link.

**What happens under the hood:** Blob and DFS subresources may require separate endpoints and private DNS zones for ADLS Gen2 workflows.

**When to use it:** Let Databricks read ADLS while public network access is disabled.

**Design trade-off:** Creating only a Blob endpoint when DFS operations also require private resolution.

## Simple Explanation

Think about the job the service must do. Private endpoints expose storage services over private IPs in a VNet using Azure Private Link. The important choice is whether its performance, access pattern and failure behavior match your application.

## Why It Matters

Let Databricks read ADLS while public network access is disabled. A wrong storage or database choice can increase latency, costs or recovery risk.

## How It Works Internally

1. Select the service, region, tier and identity based on workload requirements.
2. Blob and DFS subresources may require separate endpoints and private DNS zones for ADLS Gen2 workflows.
3. Read or write data using the supported API and verify the access pattern.
4. Test failures, monitor performance/cost and confirm recovery behavior.

## Visual Explanation

This diagram shows how **Private endpoints** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph VNET["Your VNet"]
    APP["app / Databricks"] --> PE["private endpoint 10.0.3.5"]
  end
  PE -->|"Microsoft backbone"| ST[("Storage account<br/>public access disabled")]
  DNS["private DNS zone<br/>account.blob.core.windows.net -> 10.0.3.5"] -.-> APP
```

## Real-World Example

Let Databricks read ADLS while public network access is disabled.

## Platform Syntax Reference

```text
ADLS private access: privatelink.blob.core.windows.net AND privatelink.dfs.core.windows.net
```

**Reference only, not executed:** Adapt account names, endpoints, permissions and versions.

## Common Mistakes

- Creating only a Blob endpoint when DFS operations also require private resolution.
- Ignoring service limits, recovery objectives or least-privilege access.

## Troubleshooting

**Symptom to investigate:** Creating only a Blob endpoint when DFS operations also require private resolution.

Check the selected SKU/region, effective RBAC and network access, request error/status, and service metrics. Reproduce with a minimal request, then compare the result with expected data and recovery behavior.

## Interview Questions

### Q: Private endpoints?
> level: Basic | type: Definition

Private endpoints expose storage services over private IPs in a VNet using Azure Private Link.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Blob and DFS subresources may require separate endpoints and private DNS zones for ADLS Gen2 workflows.

### Q: When would you use it and what could go wrong?
> level: Advanced | type: Scenario-based

Let Databricks read ADLS while public network access is disabled. **Risk:** Creating only a Blob endpoint when DFS operations also require private resolution.

## Check Your Understanding

<details>
<summary>What is the key pitfall with private endpoints?</summary>

**Answer:** Creating only a Blob endpoint when DFS operations also require private resolution.

</details>

## Practice

1. Test DNS resolution and read/rename through both endpoints.
2. Describe how to validate security, performance and failure recovery for this scenario.

## Summary

- Private endpoints expose storage services over private IPs in a VNet using Azure Private Link.
- Blob and DFS subresources may require separate endpoints and private DNS zones for ADLS Gen2 workflows.
- **Avoid:** Creating only a Blob endpoint when DFS operations also require private resolution.
