---
id: c29-t001
title: "What is a storage account?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-storage, databases, what-is-a-storage-account]
objectives:
  - "Explain What is a storage account? clearly in an interview."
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

**What is a storage account?**

## Short Interview Definition

A storage account is the Azure resource boundary exposing Blob, Files, Queues and Tables through named endpoints and shared configuration.

## Technical Definition

It defines region, redundancy, security, networking and billing; a Blob endpoint uses https://account.blob.core.windows.net.

## Detailed Explanation

**What it means:** A storage account is the Azure resource boundary exposing Blob, Files, Queues and Tables through named endpoints and shared configuration.

**What happens under the hood:** It defines region, redundancy, security, networking and billing; a Blob endpoint uses https://account.blob.core.windows.net.

**When to use it:** Create one StorageV2 account for a lake, then containers for raw, curated and logs.

**Design trade-off:** Storage account names are globally unique; changing account-level network settings affects all services.

## Simple Explanation

Think about the job the service must do. A storage account is the Azure resource boundary exposing Blob, Files, Queues and Tables through named endpoints and shared configuration. The important choice is whether its performance, access pattern and failure behavior match your application.

## Why It Matters

Create one StorageV2 account for a lake, then containers for raw, curated and logs. A wrong storage or database choice can increase latency, costs or recovery risk.

## How It Works Internally

1. Select the service, region, tier and identity based on workload requirements.
2. It defines region, redundancy, security, networking and billing; a Blob endpoint uses https://account.blob.core.windows.net.
3. Read or write data using the supported API and verify the access pattern.
4. Test failures, monitor performance/cost and confirm recovery behavior.

## Visual Explanation

This diagram shows how **What is a storage account?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  SA["Storage account"] --> B["Blob containers"]
  SA --> F["File shares"]
  SA --> Q["Queues"]
  SA --> T["Tables"]
  SA --> RED["redundancy: LRS (3 copies, 1 DC) / ZRS (3 zones) / GRS (+ paired region)"]
```

## Real-World Example

Create one StorageV2 account for a lake, then containers for raw, curated and logs.

## Common Mistakes

- Storage account names are globally unique; changing account-level network settings affects all services.
- Ignoring service limits, recovery objectives or least-privilege access.

## Troubleshooting

**Symptom to investigate:** Storage account names are globally unique; changing account-level network settings affects all services.

Check the selected SKU/region, effective RBAC and network access, request error/status, and service metrics. Reproduce with a minimal request, then compare the result with expected data and recovery behavior.

## Interview Questions

### Q: What is a storage account??
> level: Basic | type: Definition

A storage account is the Azure resource boundary exposing Blob, Files, Queues and Tables through named endpoints and shared configuration.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

It defines region, redundancy, security, networking and billing; a Blob endpoint uses https://account.blob.core.windows.net.

### Q: When would you use it and what could go wrong?
> level: Advanced | type: Scenario-based

Create one StorageV2 account for a lake, then containers for raw, curated and logs. **Risk:** Storage account names are globally unique; changing account-level network settings affects all services.

## Check Your Understanding

<details>
<summary>What is the key pitfall with what is a storage account??</summary>

**Answer:** Storage account names are globally unique; changing account-level network settings affects all services.

</details>

## Practice

1. List which account settings should differ between dev and production.
2. Describe how to validate security, performance and failure recovery for this scenario.

## Summary

- A storage account is the Azure resource boundary exposing Blob, Files, Queues and Tables through named endpoints and shared configuration.
- It defines region, redundancy, security, networking and billing; a Blob endpoint uses https://account.blob.core.windows.net.
- **Avoid:** Storage account names are globally unique; changing account-level network settings affects all services.
