---
id: c27-t023
title: "ACLs on ADLS"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [data-governance, acls-on-adls]
objectives:
  - "Explain ACLs on ADLS in an interview."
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

**ACLs on ADLS**

## Short Interview Definition

ADLS Gen2 POSIX-like ACLs control read, write and execute on filesystem paths when hierarchical namespace is enabled.

## Technical Definition

Directory traversal needs execute; access ACL applies to existing objects, default ACL is inherited by new children; RBAC may override ACL restrictions.

## Detailed Explanation

ADLS Gen2 POSIX-like ACLs control read, write and execute on filesystem paths when hierarchical namespace is enabled.

**How it works:** Directory traversal needs execute; access ACL applies to existing objects, default ACL is inherited by new children; RBAC may override ACL restrictions.

**Example:** Grant a data engineer read/traverse on /curated/sales without exposing /payroll.

## Simple Explanation

The core idea of acls on adls is to make data trustworthy or appropriately protected through explicit rules rather than assumptions.

## Why It Matters

Grant a data engineer read/traverse on /curated/sales without exposing /payroll.

## How It Works Internally

1. Identify the dataset, owner, business requirement and risk.
2. Directory traversal needs execute; access ACL applies to existing objects, default ACL is inherited by new children; RBAC may override ACL restrictions.
3. Apply the check or policy to the relevant storage/query path.
4. Log evidence, review exceptions and remediate violations.

## Visual Explanation

This diagram shows how **ACLs on ADLS** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  SA["Storage account (HNS enabled)"] --> C["container: datalake"]
  C --> B["/bronze/sales/2026/12/"]
  C --> S["/silver/sales/"]
  C --> G["/gold/"]
  ACL["POSIX ACLs per folder + RBAC"] -.-> B
```

## Real-World Example

Grant a data engineer read/traverse on /curated/sales without exposing /payroll.

## Platform Syntax Reference

```text
/curated (execute) -> /curated/sales (read + execute) -> data.parquet (read)
```

**Not executed:** Reference only; adapt to your environment and permissions.

## Common Mistakes

- Giving file read without execute on parent directories.
- Treating a policy or test as complete without verifying enforcement and monitoring.

## Troubleshooting

When a rule, permission or catalog entry behaves unexpectedly, check the exact affected identity/dataset, evaluated configuration, and audit evidence. **Specific issue:** Giving file read without execute on parent directories. Reproduce with an authorized and an unauthorized test identity where applicable.

## Interview Questions

### Q: ACLs on ADLS?
> level: Basic | type: Definition

ADLS Gen2 POSIX-like ACLs control read, write and execute on filesystem paths when hierarchical namespace is enabled.

### Q: How is it implemented?
> level: Intermediate | type: Definition

Directory traversal needs execute; access ACL applies to existing objects, default ACL is inherited by new children; RBAC may override ACL restrictions.

### Q: Give a production scenario and risk.
> level: Advanced | type: Scenario-based

Grant a data engineer read/traverse on /curated/sales without exposing /payroll. Watch for: Giving file read without execute on parent directories.

## Check Your Understanding

<details>
<summary>What is a key risk in acls on adls?</summary>

**Answer:** Giving file read without execute on parent directories.

</details>

## Practice

1. Identify the owner, test evidence and acceptance criteria for acls on adls.
2. Design a validation or access test for: Grant a data engineer read/traverse on /curated/sales without exposing /payroll.

## Summary

- ADLS Gen2 POSIX-like ACLs control read, write and execute on filesystem paths when hierarchical namespace is enabled.
- Directory traversal needs execute; access ACL applies to existing objects, default ACL is inherited by new children; RBAC may override ACL restrictions.
- **Avoid:** Giving file read without execute on parent directories.
