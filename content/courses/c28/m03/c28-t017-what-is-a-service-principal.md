---
id: c28-t017
title: "What is a service principal?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-30
tags: [azure-cloud, what-is-a-service-principal]
objectives:
  - "Explain What is a service principal? in an interview."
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

**What is a service principal?**

## Short Interview Definition

A service principal is an application identity in an Entra tenant used for automation.

## Technical Definition

The application/service principal authenticates with certificate, secret or federation and receives RBAC grants.

## Detailed Explanation

A service principal is an application identity in an Entra tenant used for automation.

**Internal operation:** The application/service principal authenticates with certificate, secret or federation and receives RBAC grants.

**Practical scenario:** Azure DevOps deploys Bicep using workload identity federation.

## Simple Explanation

For a beginner, what is a service principal? is one building block in an Azure environment. It connects configuration, security and a useful business outcome.

## Why It Matters

Azure DevOps deploys Bicep using workload identity federation.

## How It Works Internally

1. Choose the correct Azure scope, region and resource or identity.
2. The application/service principal authenticates with certificate, secret or federation and receives RBAC grants.
3. Apply least privilege and validate connectivity or configuration.
4. Monitor health, cost and security after deployment.

## Visual Explanation

This diagram shows how **What is a service principal?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  APP["App Service / ADF / Databricks"] --> MI["managed identity (no secret stored)"]
  MI --> E["Entra ID issues token"]
  E --> KV["Key Vault"]
  E --> ST["Storage"]
  E --> SQL["Azure SQL"]
```

## Real-World Example

Azure DevOps deploys Bicep using workload identity federation.

## Common Mistakes

- Storing long-lived client secrets in source control.
- Deploying without least privilege, tags or monitoring.

## Troubleshooting

If this Azure configuration fails, check the subscription/tenant context, permissions, region/SKU availability and diagnostic logs. **Specific risk:** Storing long-lived client secrets in source control. Compare deployed resource properties with the intended configuration.

## Interview Questions

### Q: What is a service principal??
> level: Basic | type: Definition

A service principal is an application identity in an Entra tenant used for automation.

### Q: How does it work?
> level: Intermediate | type: Definition

The application/service principal authenticates with certificate, secret or federation and receives RBAC grants.

### Q: Give a real Azure scenario and risk.
> level: Advanced | type: Scenario-based

Azure DevOps deploys Bicep using workload identity federation. Avoid: Storing long-lived client secrets in source control.

## Check Your Understanding

<details>
<summary>What is one important mistake with what is a service principal??</summary>

**Answer:** Storing long-lived client secrets in source control.

</details>

## Practice

1. Sketch the deployment or access flow for what is a service principal?.
2. Explain how you would test: Azure DevOps deploys Bicep using workload identity federation.

## Summary

- A service principal is an application identity in an Entra tenant used for automation.
- The application/service principal authenticates with certificate, secret or federation and receives RBAC grants.
- **Watch out:** Storing long-lived client secrets in source control.
