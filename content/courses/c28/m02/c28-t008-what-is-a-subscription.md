---
id: c28-t008
title: "What is a subscription?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-30
tags: [azure-cloud, what-is-a-subscription]
objectives:
  - "Explain What is a subscription? in an interview."
  - "Use the concept in an Azure AI/data solution."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 28 review draft.
---
## Interview Question

**What is a subscription?**

## Short Interview Definition

A subscription is a billing, quota and resource-management boundary for Azure resources.

## Technical Definition

Resources live in subscriptions; RBAC, budgets and service limits can be scoped there.

## Detailed Explanation

A subscription is a billing, quota and resource-management boundary for Azure resources.

**Internal operation:** Resources live in subscriptions; RBAC, budgets and service limits can be scoped there.

**Practical scenario:** Separate dev and prod subscriptions to control cost and permissions.

## Simple Explanation

For a beginner, what is a subscription? is one building block in an Azure environment. It connects configuration, security and a useful business outcome.

## Why It Matters

Separate dev and prod subscriptions to control cost and permissions.

## How It Works Internally

1. Choose the correct Azure scope, region and resource or identity.
2. Resources live in subscriptions; RBAC, budgets and service limits can be scoped there.
3. Apply least privilege and validate connectivity or configuration.
4. Monitor health, cost and security after deployment.

## Visual Explanation

This diagram shows how **What is a subscription?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  T["Entra ID tenant"] --> MG["Root management group"]
  MG --> MGP["MG: Production"]
  MG --> MGD["MG: Non-production"]
  MGP --> SUB["Subscription: prod-data"]
  SUB --> RG["Resource group: rg-lakehouse"]
  RG --> R1["Storage account"]
  RG --> R2["Data Factory"]
  RG --> R3["Databricks"]
```

## Real-World Example

Separate dev and prod subscriptions to control cost and permissions.

## Common Mistakes

- Assuming one subscription has unlimited quotas.
- Deploying without least privilege, tags or monitoring.

## Troubleshooting

If this Azure configuration fails, check the subscription/tenant context, permissions, region/SKU availability and diagnostic logs. **Specific risk:** Assuming one subscription has unlimited quotas. Compare deployed resource properties with the intended configuration.

## Interview Questions

### Q: What is a subscription??
> level: Basic | type: Definition

A subscription is a billing, quota and resource-management boundary for Azure resources.

### Q: How does it work?
> level: Intermediate | type: Definition

Resources live in subscriptions; RBAC, budgets and service limits can be scoped there.

### Q: Give a real Azure scenario and risk.
> level: Advanced | type: Scenario-based

Separate dev and prod subscriptions to control cost and permissions. Avoid: Assuming one subscription has unlimited quotas.

## Check Your Understanding

<details>
<summary>What is one important mistake with what is a subscription??</summary>

**Answer:** Assuming one subscription has unlimited quotas.

</details>

## Practice

1. Sketch the deployment or access flow for what is a subscription?.
2. Explain how you would test: Separate dev and prod subscriptions to control cost and permissions.

## Summary

- A subscription is a billing, quota and resource-management boundary for Azure resources.
- Resources live in subscriptions; RBAC, budgets and service limits can be scoped there.
- **Watch out:** Assuming one subscription has unlimited quotas.
