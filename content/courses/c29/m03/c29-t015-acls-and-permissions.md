---
id: c29-t015
title: "ACLs and permissions"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-storage, databases, acls-and-permissions]
objectives:
  - "Explain ACLs and permissions clearly in an interview."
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

**ACLs and permissions**

## Short Interview Definition

ADLS ACLs grant read, write and execute on files and directories; Azure RBAC can grant broader data permissions.

## Technical Definition

Directory traversal requires execute on every parent; access ACL applies now, default ACL applies to newly created children.

## Detailed Explanation

**What it means:** ADLS ACLs grant read, write and execute on files and directories; Azure RBAC can grant broader data permissions.

**What happens under the hood:** Directory traversal requires execute on every parent; access ACL applies now, default ACL applies to newly created children.

**When to use it:** Give analysts read/traverse on /gold/sales but not /gold/payroll.

**Design trade-off:** Granting file read without execute on parent folders, causing 403.

## Simple Explanation

Think about the job the service must do. ADLS ACLs grant read, write and execute on files and directories; Azure RBAC can grant broader data permissions. The important choice is whether its performance, access pattern and failure behavior match your application.

## Why It Matters

Give analysts read/traverse on /gold/sales but not /gold/payroll. A wrong storage or database choice can increase latency, costs or recovery risk.

## How It Works Internally

1. Select the service, region, tier and identity based on workload requirements.
2. Directory traversal requires execute on every parent; access ACL applies now, default ACL applies to newly created children.
3. Read or write data using the supported API and verify the access pattern.
4. Test failures, monitor performance/cost and confirm recovery behavior.

## Visual Explanation

Concept map for **ACLs and permissions**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Storage & Databases<br/>module: ADLS Gen2"] --> T(["ACLs and permissions"])
  T --> D["What it is<br/>Directory traversal requires<br/>execute on every parent, access<br/>ACL applies now, default ACL<br/>applies to newly created ..."]
  T --> W["Why it matters<br/>Give analysts read/traverse on<br/>/gold/sales but not /gold/payroll."]
  D --> E["Real example<br/>Give analysts read/traverse on<br/>/gold/sales but not /gold/payroll."]
  D --> M["Watch out<br/>Granting file read without execute<br/>on parent folders, causing 403."]
```

## Real-World Example

Give analysts read/traverse on /gold/sales but not /gold/payroll.

## Platform Syntax Reference

```text
/ (execute) -> /gold (execute) -> /gold/sales (read+execute) -> file (read)
```

**Reference only, not executed:** Adapt account names, endpoints, permissions and versions.

## Common Mistakes

- Granting file read without execute on parent folders, causing 403.
- Ignoring service limits, recovery objectives or least-privilege access.

## Troubleshooting

**Symptom to investigate:** Granting file read without execute on parent folders, causing 403.

Check the selected SKU/region, effective RBAC and network access, request error/status, and service metrics. Reproduce with a minimal request, then compare the result with expected data and recovery behavior.

## Interview Questions

### Q: ACLs and permissions?
> level: Basic | type: Definition

ADLS ACLs grant read, write and execute on files and directories; Azure RBAC can grant broader data permissions.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Directory traversal requires execute on every parent; access ACL applies now, default ACL applies to newly created children.

### Q: When would you use it and what could go wrong?
> level: Advanced | type: Scenario-based

Give analysts read/traverse on /gold/sales but not /gold/payroll. **Risk:** Granting file read without execute on parent folders, causing 403.

## Check Your Understanding

<details>
<summary>What is the key pitfall with acls and permissions?</summary>

**Answer:** Granting file read without execute on parent folders, causing 403.

</details>

## Practice

1. Trace effective access from root to file for one user and one group.
2. Describe how to validate security, performance and failure recovery for this scenario.

## Summary

- ADLS ACLs grant read, write and execute on files and directories; Azure RBAC can grant broader data permissions.
- Directory traversal requires execute on every parent; access ACL applies now, default ACL applies to newly created children.
- **Avoid:** Granting file read without execute on parent folders, causing 403.
