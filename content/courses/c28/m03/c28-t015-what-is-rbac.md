---
id: c28-t015
title: "What is RBAC?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-30
tags: [azure-cloud, what-is-rbac]
objectives:
  - "Explain What is RBAC? in an interview."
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

**What is RBAC?**

## Short Interview Definition

Azure RBAC grants actions to principals using role assignments at a defined scope.

## Technical Definition

Effective permissions combine role definition, assignment, scope inheritance and deny assignments; data actions differ from management actions.

## Detailed Explanation

Azure RBAC grants actions to principals using role assignments at a defined scope.

**Internal operation:** Effective permissions combine role definition, assignment, scope inheritance and deny assignments; data actions differ from management actions.

**Practical scenario:** Grant a managed identity Blob Data Contributor on one container.

## Simple Explanation

For a beginner, what is rbac? is one building block in an Azure environment. It connects configuration, security and a useful business outcome.

## Why It Matters

Grant a managed identity Blob Data Contributor on one container.

## How It Works Internally

1. Choose the correct Azure scope, region and resource or identity.
2. Effective permissions combine role definition, assignment, scope inheritance and deny assignments; data actions differ from management actions.
3. Apply least privilege and validate connectivity or configuration.
4. Monitor health, cost and security after deployment.

## Visual Explanation

This diagram shows how **What is RBAC?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  PR["principal<br/>user, group, managed identity"] --- RA["role assignment"]
  RD["role definition<br/>e.g. Storage Blob Data Reader"] --- RA
  SC["scope<br/>MG > subscription > RG > resource"] --- RA
  RA --> ACCESS["effective permission (inherited downwards)"]
```

## Real-World Example

Grant a managed identity Blob Data Contributor on one container.

## Platform Syntax Reference

```bash
az role assignment create --assignee-object-id <principal-object-id> --role "Storage Blob Data Reader" --scope <container-resource-id>
```

**Not executed:** Adapt names, scopes, CLI/tool versions and credentials before running.

## Common Mistakes

- Using Contributor for blob data access when a data-plane role is required.
- Deploying without least privilege, tags or monitoring.

## Troubleshooting

If this Azure configuration fails, check the subscription/tenant context, permissions, region/SKU availability and diagnostic logs. **Specific risk:** Using Contributor for blob data access when a data-plane role is required. Compare deployed resource properties with the intended configuration.

## Interview Questions

### Q: What is RBAC??
> level: Basic | type: Definition

Azure RBAC grants actions to principals using role assignments at a defined scope.

### Q: How does it work?
> level: Intermediate | type: Definition

Effective permissions combine role definition, assignment, scope inheritance and deny assignments; data actions differ from management actions.

### Q: Give a real Azure scenario and risk.
> level: Advanced | type: Scenario-based

Grant a managed identity Blob Data Contributor on one container. Avoid: Using Contributor for blob data access when a data-plane role is required.

## Check Your Understanding

<details>
<summary>What is one important mistake with what is rbac??</summary>

**Answer:** Using Contributor for blob data access when a data-plane role is required.

</details>

## Practice

1. Sketch the deployment or access flow for what is rbac?.
2. Explain how you would test: Grant a managed identity Blob Data Contributor on one container.

## Summary

- Azure RBAC grants actions to principals using role assignments at a defined scope.
- Effective permissions combine role definition, assignment, scope inheritance and deny assignments; data actions differ from management actions.
- **Watch out:** Using Contributor for blob data access when a data-plane role is required.
