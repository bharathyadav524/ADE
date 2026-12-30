---
id: c29-t002
title: "Storage account types"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-storage, databases, storage-account-types]
objectives:
  - "Explain Storage account types clearly in an interview."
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

**Storage account types**

## Short Interview Definition

StorageV2 is the general-purpose modern account; premium account types target specialized low-latency blob, file or page-blob workloads.

## Technical Definition

Account kind and performance tier determine supported services, pricing and redundancy options.

## Detailed Explanation

**What it means:** StorageV2 is the general-purpose modern account; premium account types target specialized low-latency blob, file or page-blob workloads.

**What happens under the hood:** Account kind and performance tier determine supported services, pricing and redundancy options.

**When to use it:** Choose StorageV2 for ADLS Gen2; consider Premium FileStorage for latency-sensitive file shares.

**Design trade-off:** Creating an incompatible account kind and discovering hierarchical namespace cannot be enabled as intended.

## Simple Explanation

Think about the job the service must do. StorageV2 is the general-purpose modern account; premium account types target specialized low-latency blob, file or page-blob workloads. The important choice is whether its performance, access pattern and failure behavior match your application.

## Why It Matters

Choose StorageV2 for ADLS Gen2; consider Premium FileStorage for latency-sensitive file shares. A wrong storage or database choice can increase latency, costs or recovery risk.

## How It Works Internally

1. Select the service, region, tier and identity based on workload requirements.
2. Account kind and performance tier determine supported services, pricing and redundancy options.
3. Read or write data using the supported API and verify the access pattern.
4. Test failures, monitor performance/cost and confirm recovery behavior.

## Visual Explanation

This diagram shows how **Storage account types** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  SA["Storage account"] --> B["Blob containers"]
  SA --> F["File shares"]
  SA --> Q["Queues"]
  SA --> T["Tables"]
  SA --> RED["redundancy: LRS (3 copies, 1 DC) / ZRS (3 zones) / GRS (+ paired region)"]
```

## Real-World Example

Choose StorageV2 for ADLS Gen2; consider Premium FileStorage for latency-sensitive file shares.

## Common Mistakes

- Creating an incompatible account kind and discovering hierarchical namespace cannot be enabled as intended.
- Ignoring service limits, recovery objectives or least-privilege access.

## Troubleshooting

**Symptom to investigate:** Creating an incompatible account kind and discovering hierarchical namespace cannot be enabled as intended.

Check the selected SKU/region, effective RBAC and network access, request error/status, and service metrics. Reproduce with a minimal request, then compare the result with expected data and recovery behavior.

## Interview Questions

### Q: Storage account types?
> level: Basic | type: Definition

StorageV2 is the general-purpose modern account; premium account types target specialized low-latency blob, file or page-blob workloads.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Account kind and performance tier determine supported services, pricing and redundancy options.

### Q: When would you use it and what could go wrong?
> level: Advanced | type: Scenario-based

Choose StorageV2 for ADLS Gen2; consider Premium FileStorage for latency-sensitive file shares. **Risk:** Creating an incompatible account kind and discovering hierarchical namespace cannot be enabled as intended.

## Check Your Understanding

<details>
<summary>What is the key pitfall with storage account types?</summary>

**Answer:** Creating an incompatible account kind and discovering hierarchical namespace cannot be enabled as intended.

</details>

## Practice

1. Compare account kind, supported services, redundancy and cost before provisioning.
2. Describe how to validate security, performance and failure recovery for this scenario.

## Summary

- StorageV2 is the general-purpose modern account; premium account types target specialized low-latency blob, file or page-blob workloads.
- Account kind and performance tier determine supported services, pricing and redundancy options.
- **Avoid:** Creating an incompatible account kind and discovering hierarchical namespace cannot be enabled as intended.
