---
id: c24-t081
title: "Managed identity"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-09
tags: [azure, adf, managed-identity]
objectives:
  - "'Managed identity' — answer it clearly in an interview."
  - "Explain how it works inside Azure Data Factory."
  - "Apply it correctly in a real ADF pipeline."
prerequisites: [c24-t080]
related: [c24-t082, c24-t009]
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-09
    note: Course 24 ADF review draft.
---

## Interview Question

**Managed identity**

## Short Interview Definition

A managed identity lets ADF authenticate to Azure services without storing passwords; Azure manages its credentials.

## Technical Definition

System-assigned MI is created with the factory; user-assigned MI is a separate resource that can be shared (configured via credentials in ADF). Grant RBAC roles: Storage Blob Data Contributor, Key Vault Secrets User, SQL `CREATE USER [factory] FROM EXTERNAL PROVIDER` + roles, Databricks workspace access.

## Detailed Explanation

Default to MI everywhere it's supported.

## Simple Explanation

An employee ID badge issued by the company — no password to remember.

## Why It Matters

Security best practice question.

## How It Works Internally

1. Enable MI (system on by default).
2. Grant roles on resources.
3. Choose MI auth in linked service.
4. Test.

## Visual Explanation

This diagram shows how **Managed identity** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  APP["App Service / ADF / Databricks"] --> MI["managed identity (no secret stored)"]
  MI --> E["Entra ID issues token"]
  E --> KV["Key Vault"]
  E --> ST["Storage"]
  E --> SQL["Azure SQL"]
```

## Real-World Example

All storage keys removed from linked services after switching to MI.

## Platform Syntax Reference

```sql
CREATE USER [adf-prod-ci] FROM EXTERNAL PROVIDER;
ALTER ROLE db_datareader ADD MEMBER [adf-prod-ci];
```

**Not executed:** Requires the target SQL database.

## Common Mistakes

- Giving Owner/Contributor instead of data roles.
- Forgetting SQL user creation.

## Troubleshooting

403 after role assignment → wait for propagation; check correct scope (account vs container).

## Interview Questions

### Q: What is managed identity?
> level: Basic | type: Definition

Azure-managed identity for passwordless auth.

### Q: System vs user-assigned?
> level: Intermediate | type: Comparison

System tied to factory lifecycle; user-assigned is separate and shareable.

### Q: Grant ADF access to Azure SQL?
> level: Intermediate | type: Scenario-based

Create external provider user and add roles.

## Check Your Understanding

<details>
<summary>Role for writing to ADLS?</summary>

**Answer:** Storage Blob Data Contributor.

</details>

## Practice

1. Switch a linked service to MI.

## Summary

- No secrets.
- RBAC roles.
- System or user-assigned.
