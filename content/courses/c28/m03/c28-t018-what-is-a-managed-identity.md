---
id: c28-t018
title: "What is a managed identity?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-30
tags: [azure-cloud, what-is-a-managed-identity]
objectives:
  - "Explain What is a managed identity? in an interview."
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

**What is a managed identity?**

## Short Interview Definition

A managed identity is an Azure-managed service identity that obtains tokens without application-managed credentials.

## Technical Definition

System-assigned identity follows resource lifecycle; user-assigned identity is independent and reusable.

## Detailed Explanation

A managed identity is an Azure-managed service identity that obtains tokens without application-managed credentials.

**Internal operation:** System-assigned identity follows resource lifecycle; user-assigned identity is independent and reusable.

**Practical scenario:** ADF accesses ADLS using managed identity and RBAC.

## Simple Explanation

For a beginner, what is a managed identity? is one building block in an Azure environment. It connects configuration, security and a useful business outcome.

## Why It Matters

ADF accesses ADLS using managed identity and RBAC.

## How It Works Internally

1. Choose the correct Azure scope, region and resource or identity.
2. System-assigned identity follows resource lifecycle; user-assigned identity is independent and reusable.
3. Apply least privilege and validate connectivity or configuration.
4. Monitor health, cost and security after deployment.

## Visual Explanation

This diagram shows how **What is a managed identity?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  APP["App Service / ADF / Databricks"] --> MI["managed identity (no secret stored)"]
  MI --> E["Entra ID issues token"]
  E --> KV["Key Vault"]
  E --> ST["Storage"]
  E --> SQL["Azure SQL"]
```

## Real-World Example

ADF accesses ADLS using managed identity and RBAC.

## Platform Syntax Reference

```bash
az identity create --name id-adf-prod --resource-group rg-data-prod
```

**Not executed:** Adapt names, scopes, CLI/tool versions and credentials before running.

## Common Mistakes

- Forgetting to grant the identity permissions on the target.
- Deploying without least privilege, tags or monitoring.

## Troubleshooting

If this Azure configuration fails, check the subscription/tenant context, permissions, region/SKU availability and diagnostic logs. **Specific risk:** Forgetting to grant the identity permissions on the target. Compare deployed resource properties with the intended configuration.

## Interview Questions

### Q: What is a managed identity??
> level: Basic | type: Definition

A managed identity is an Azure-managed service identity that obtains tokens without application-managed credentials.

### Q: How does it work?
> level: Intermediate | type: Definition

System-assigned identity follows resource lifecycle; user-assigned identity is independent and reusable.

### Q: Give a real Azure scenario and risk.
> level: Advanced | type: Scenario-based

ADF accesses ADLS using managed identity and RBAC. Avoid: Forgetting to grant the identity permissions on the target.

## Check Your Understanding

<details>
<summary>What is one important mistake with what is a managed identity??</summary>

**Answer:** Forgetting to grant the identity permissions on the target.

</details>

## Practice

1. Sketch the deployment or access flow for what is a managed identity?.
2. Explain how you would test: ADF accesses ADLS using managed identity and RBAC.

## Summary

- A managed identity is an Azure-managed service identity that obtains tokens without application-managed credentials.
- System-assigned identity follows resource lifecycle; user-assigned identity is independent and reusable.
- **Watch out:** Forgetting to grant the identity permissions on the target.
