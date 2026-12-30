---
id: c27-t022
title: "RBAC"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, rbac]
objectives:
  - "Explain RBAC in an interview."
  - "Apply it in a governed production data platform."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 27 review draft.
---
## Interview Question

**RBAC**

## Short Interview Definition

Role-based access control grants permissions to roles assigned to identities at defined scopes.

## Technical Definition

Azure RBAC assignments combine principal, role and scope; inherited grants apply down the resource hierarchy.

## Detailed Explanation

Role-based access control grants permissions to roles assigned to identities at defined scopes.

**How it works:** Azure RBAC assignments combine principal, role and scope; inherited grants apply down the resource hierarchy.

**Example:** Give an ADF managed identity Storage Blob Data Contributor on one container.

## Simple Explanation

The core idea of rbac is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Give an ADF managed identity Storage Blob Data Contributor on one container.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Azure RBAC assignments combine principal, role and scope; inherited grants apply down the resource hierarchy.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

This diagram shows how **RBAC** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  PR["principal<br/>user, group, managed identity"] --- RA["role assignment"]
  RD["role definition<br/>e.g. Storage Blob Data Reader"] --- RA
  SC["scope<br/>MG > subscription > RG > resource"] --- RA
  RA --> ACCESS["effective permission (inherited downwards)"]
```

## Real-World Example

Give an ADF managed identity Storage Blob Data Contributor on one container.

## Platform Syntax Reference

```text
Principal: adf-prod-mi | Role: Storage Blob Data Contributor | Scope: raw container
```

**Not executed:** Reference only; adapt to your environment and permissions.

## Common Mistakes

- Granting Owner at subscription scope for a single read operation.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Granting Owner at subscription scope for a single read operation. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: RBAC?
> level: Basic | type: Definition

Role-based access control grants permissions to roles assigned to identities at defined scopes.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Azure RBAC assignments combine principal, role and scope; inherited grants apply down the resource hierarchy.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Give an ADF managed identity Storage Blob Data Contributor on one container. Watch for: Granting Owner at subscription scope for a single read operation.

## Check Your Understanding

<details>
<summary>What is a key risk in rbac?</summary>

**Answer:** Granting Owner at subscription scope for a single read operation.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for rbac.
2. Design a validation or access test for: Give an ADF managed identity Storage Blob Data Contributor on one container.

## Summary

- Role-based access control grants permissions to roles assigned to identities at defined scopes.
- Azure RBAC assignments combine principal, role and scope; inherited grants apply down the resource hierarchy.
- **Avoid:** Granting Owner at subscription scope for a single read operation.
