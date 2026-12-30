---
id: c28-t006
title: "What is a tenant?"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-30
tags: [azure-cloud, what-is-a-tenant]
objectives:
  - "Explain What is a tenant? in an interview."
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

**What is a tenant?**

## Short Interview Definition

An Azure tenant is a Microsoft Entra ID identity boundary containing users, groups, apps and policies.

## Technical Definition

Subscriptions trust an Entra tenant for authentication, while access is granted through Azure RBAC.

## Detailed Explanation

An Azure tenant is a Microsoft Entra ID identity boundary containing users, groups, apps and policies.

**Internal operation:** Subscriptions trust an Entra tenant for authentication, while access is granted through Azure RBAC.

**Practical scenario:** A company manages employee identities in one tenant across multiple subscriptions.

## Simple Explanation

For a beginner, what is a tenant? is one building block in an Azure environment. It connects configuration, security and a useful business outcome.

## Why It Matters

A company manages employee identities in one tenant across multiple subscriptions.

## How It Works Internally

1. Choose the correct Azure scope, region and resource or identity.
2. Subscriptions trust an Entra tenant for authentication, while access is granted through Azure RBAC.
3. Apply least privilege and validate connectivity or configuration.
4. Monitor health, cost and security after deployment.

## Visual Explanation

Concept map for **What is a tenant?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Azure Cloud Fundamentals<br/>module: Azure Structure"] --> T(["What is a tenant?"])
  T --> D["What it is<br/>Subscriptions trust an Entra<br/>tenant for authentication, while<br/>access is granted through Azure<br/>RBAC."]
  T --> W["Why it matters<br/>A company manages employee<br/>identities in one tenant across<br/>multiple subscriptions."]
  D --> E["Real example<br/>A company manages employee<br/>identities in one tenant across<br/>multiple subscriptions."]
  D --> M["Watch out<br/>Confusing tenant with subscription<br/>or billing account."]
```

## Real-World Example

A company manages employee identities in one tenant across multiple subscriptions.

## Common Mistakes

- Confusing tenant with subscription or billing account.
- Deploying without least privilege, tags or monitoring.

## Troubleshooting

If this Azure configuration fails, check the subscription/tenant context, permissions, region/SKU availability and diagnostic logs. **Specific risk:** Confusing tenant with subscription or billing account. Compare deployed resource properties with the intended configuration.

## Interview Questions

### Q: What is a tenant??
> level: Basic | type: Definition

An Azure tenant is a Microsoft Entra ID identity boundary containing users, groups, apps and policies.

### Q: How does it work?
> level: Intermediate | type: Definition

Subscriptions trust an Entra tenant for authentication, while access is granted through Azure RBAC.

### Q: Give a real Azure scenario and risk.
> level: Advanced | type: Scenario-based

A company manages employee identities in one tenant across multiple subscriptions. Avoid: Confusing tenant with subscription or billing account.

## Check Your Understanding

<details>
<summary>What is one important mistake with what is a tenant??</summary>

**Answer:** Confusing tenant with subscription or billing account.

</details>

## Practice

1. Sketch the deployment or access flow for what is a tenant?.
2. Explain how you would test: A company manages employee identities in one tenant across multiple subscriptions.

## Summary

- An Azure tenant is a Microsoft Entra ID identity boundary containing users, groups, apps and policies.
- Subscriptions trust an Entra tenant for authentication, while access is granted through Azure RBAC.
- **Watch out:** Confusing tenant with subscription or billing account.
