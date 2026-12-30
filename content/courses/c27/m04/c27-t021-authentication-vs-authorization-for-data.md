---
id: c27-t021
title: "Authentication vs authorization for data"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, authentication-vs-authorization-for-data]
objectives:
  - "Explain Authentication vs authorization for data in an interview."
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

**Authentication vs authorization for data**

## Short Interview Definition

Authentication verifies identity; authorization decides what that identity may access.

## Technical Definition

Entra ID authenticates a principal, then Azure RBAC, ADLS ACLs, SQL grants or Unity Catalog privileges authorize actions.

## Detailed Explanation

Authentication verifies identity; authorization decides what that identity may access.

**How it works:** Entra ID authenticates a principal, then Azure RBAC, ADLS ACLs, SQL grants or Unity Catalog privileges authorize actions.

**Example:** A user can sign in but receives permission denied reading payroll data.

## Simple Explanation

The core idea of authentication vs authorization for data is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

A user can sign in but receives permission denied reading payroll data.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Entra ID authenticates a principal, then Azure RBAC, ADLS ACLs, SQL grants or Unity Catalog privileges authorize actions.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

This diagram shows how **Authentication vs authorization for data** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  U["User / app"] -->|"1 Who are you?"| AUTHN["Authentication<br/>password, MFA, token"]
  AUTHN -->|"identity verified"| AUTHZ["Authorization<br/>roles, permissions, policies"]
  AUTHZ -->|"allowed"| R["Resource"]
  AUTHZ -->|"denied"| X["403 Forbidden"]
  AUTHN -->|"failed"| Y["401 Unauthorized"]
```

## Real-World Example

A user can sign in but receives permission denied reading payroll data.

## Common Mistakes

- Troubleshooting a 403 by resetting the user's password.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Troubleshooting a 403 by resetting the user's password. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: Authentication vs authorization for data?
> level: Basic | type: Definition

Authentication verifies identity; authorization decides what that identity may access.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Entra ID authenticates a principal, then Azure RBAC, ADLS ACLs, SQL grants or Unity Catalog privileges authorize actions.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

A user can sign in but receives permission denied reading payroll data. Watch for: Troubleshooting a 403 by resetting the user's password.

## Check Your Understanding

<details>
<summary>What is a key risk in authentication vs authorization for data?</summary>

**Answer:** Troubleshooting a 403 by resetting the user's password.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for authentication vs authorization for data.
2. Design a validation or access test for: A user can sign in but receives permission denied reading payroll data.

## Summary

- Authentication verifies identity; authorization decides what that identity may access.
- Entra ID authenticates a principal, then Azure RBAC, ADLS ACLs, SQL grants or Unity Catalog privileges authorize actions.
- **Avoid:** Troubleshooting a 403 by resetting the user's password.
