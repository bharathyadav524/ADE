---
id: c01-t103
title: "What is Authorization?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [security, authorization, rbac]
objectives:
  - "Define authorization."
  - "Compare RBAC, ACLs and least privilege."
  - "Implement a simple permission check."
prerequisites: [c01-t102]
related: [c01-t104]
glossary:
  - term: "Authorization"
    definition: "The process of deciding what an authenticated identity is allowed to access or do."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Authorization?**

## Technical Definition

**Authorization (AuthZ)** is the process of **deciding what an authenticated identity may do** — which resources it can read, write or manage. It happens **after authentication**. Models include **RBAC** (role-based access control: permissions grouped into roles assigned to users/groups), **ACLs** (access control lists on each object), and **ABAC** (attribute-based rules). The guiding principle is **least privilege**.

## Simple Explanation

After the guard checks your ID (authentication), your access card decides which floors and rooms you can enter (authorization).

## Why It Matters

Data access is controlled by authorization at many layers: Azure RBAC on subscriptions/storage, ADLS Gen2 POSIX ACLs on folders, SQL roles and GRANTs, Unity Catalog permissions in Databricks, row-level security in Power BI. A "403 Forbidden" or "permission denied" is an authorization problem.

## How It Works Internally

1. A request arrives with an authenticated identity (user, group, service principal).
2. The system collects the identity's roles/group memberships.
3. It evaluates policies or ACLs for the requested action on the resource.
4. Deny rules and inheritance are applied (e.g. folder ACLs).
5. Result: allow or deny (403); the decision is logged for audit.

## Visual Explanation

![Authorization answers "what can you do?"](images/courses/c01/authn-vs-authz.svg "Authorization answers "what can you do?"")

## Practical Implementation

Try it yourself:

```python
ROLES = {
    "reader":      {"read"},
    "contributor": {"read", "write"},
    "owner":       {"read", "write", "grant"},
}
ASSIGNMENTS = {"asha": "reader", "adf-identity": "contributor", "bharath": "owner"}

def authorize(identity, action):
    role = ASSIGNMENTS.get(identity)
    if role is None:
        return 401, "unknown identity"
    return (200, f"{action} allowed ({role})") if action in ROLES[role] else (403, f"{action} denied ({role})")

for who, act in [("asha", "read"), ("asha", "write"), ("adf-identity", "write"), ("bharath", "grant"), ("eve", "read")]:
    print(who, act, "->", *authorize(who, act))
```

## Expected Output

```output
asha read -> 200 read allowed (reader)
asha write -> 403 write denied (reader)
adf-identity write -> 200 write allowed (contributor)
bharath grant -> 200 grant allowed (owner)
eve read -> 401 unknown identity
```

## Comparisons

| Authentication | Authorization |
|---|---|
| Who are you? | What can you do? |
| Credentials, MFA, tokens | Roles, ACLs, policies |
| First | Second |
| Failure → 401 | Failure → 403 |

## Common Mistakes

- Granting Owner/Contributor "to make it work" — violates least privilege.
- Assigning permissions to individual users instead of groups.
- Confusing Azure control-plane roles (Contributor) with data-plane roles (Storage Blob Data Reader).

## Interview Questions

### Q: What is authorization?
> level: Basic | type: Definition | exp: Fresher

Deciding what an authenticated identity is allowed to access or do, using roles, ACLs or policies.

### Q: What is the difference between authentication and authorization?
> level: Basic | type: Comparison | exp: Fresher

Authentication verifies identity (who you are); authorization determines permissions (what you can do). Authentication comes first; failures are 401 vs 403 respectively.

### Q: A user has Contributor on a storage account but cannot read blobs with Entra ID auth. Why?
> level: Advanced | type: Troubleshooting | exp: 3–4 years

Contributor is a control-plane role (manage the resource). Reading data with Entra ID requires a data-plane role such as Storage Blob Data Reader, or appropriate ADLS ACLs. Assign the data role at the right scope.

## Practice

1. Add a "delete" action that only owners can perform.
2. List the roles you have in one Azure resource group.

## Summary

- AuthZ = **what you are allowed to do**.
- RBAC, ACLs, least privilege.
- Control plane vs data plane in Azure.
