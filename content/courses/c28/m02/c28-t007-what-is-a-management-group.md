---
id: c28-t007
title: "What is a management group?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-30
tags: [azure-cloud, what-is-a-management-group]
objectives:
  - "Explain What is a management group? in an interview."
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

**What is a management group?**

## Short Interview Definition

Management groups organize subscriptions into a hierarchy for inherited governance and access policies.

## Technical Definition

Azure Policy and RBAC assignments at management group scope can flow to child subscriptions.

## Detailed Explanation

Management groups organize subscriptions into a hierarchy for inherited governance and access policies.

**Internal operation:** Azure Policy and RBAC assignments at management group scope can flow to child subscriptions.

**Practical scenario:** Apply allowed-region policy to all production subscriptions.

## Simple Explanation

For a beginner, what is a management group? is one building block in an Azure environment. It connects configuration, security and a useful business outcome.

## Why It Matters

Apply allowed-region policy to all production subscriptions.

## How It Works Internally

1. Choose the correct Azure scope, region and resource or identity.
2. Azure Policy and RBAC assignments at management group scope can flow to child subscriptions.
3. Apply least privilege and validate connectivity or configuration.
4. Monitor health, cost and security after deployment.

## Visual Explanation

This diagram shows how **What is a management group?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Apply allowed-region policy to all production subscriptions.

## Common Mistakes

- Granting broad roles at the root management group unnecessarily.
- Deploying without least privilege, tags or monitoring.

## Troubleshooting

If this Azure configuration fails, check the subscription/tenant context, permissions, region/SKU availability and diagnostic logs. **Specific risk:** Granting broad roles at the root management group unnecessarily. Compare deployed resource properties with the intended configuration.

## Interview Questions

### Q: What is a management group??
> level: Basic | type: Definition

Management groups organize subscriptions into a hierarchy for inherited governance and access policies.

### Q: How does it work?
> level: Intermediate | type: Definition

Azure Policy and RBAC assignments at management group scope can flow to child subscriptions.

### Q: Give a real Azure scenario and risk.
> level: Advanced | type: Scenario-based

Apply allowed-region policy to all production subscriptions. Avoid: Granting broad roles at the root management group unnecessarily.

## Check Your Understanding

<details>
<summary>What is one important mistake with what is a management group??</summary>

**Answer:** Granting broad roles at the root management group unnecessarily.

</details>

## Practice

1. Sketch the deployment or access flow for what is a management group?.
2. Explain how you would test: Apply allowed-region policy to all production subscriptions.

## Summary

- Management groups organize subscriptions into a hierarchy for inherited governance and access policies.
- Azure Policy and RBAC assignments at management group scope can flow to child subscriptions.
- **Watch out:** Granting broad roles at the root management group unnecessarily.
