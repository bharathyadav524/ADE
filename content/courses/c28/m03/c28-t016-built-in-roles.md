---
id: c28-t016
title: "Built-in roles"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-30
tags: [azure-cloud, built-in-roles]
objectives:
  - "Explain Built-in roles in an interview."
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

**Built-in roles**

## Short Interview Definition

Built-in roles include Reader, Contributor, Owner, User Access Administrator and service-specific data roles.

## Technical Definition

Reader views management resources; Contributor manages resources but not role assignments; Owner includes role assignments.

## Detailed Explanation

Built-in roles include Reader, Contributor, Owner, User Access Administrator and service-specific data roles.

**Internal operation:** Reader views management resources; Contributor manages resources but not role assignments; Owner includes role assignments.

**Practical scenario:** Give analysts Reader for resource inventory and Blob Data Reader for files.

## Simple Explanation

For a beginner, built-in roles is one building block in an Azure environment. It connects configuration, security and a useful business outcome.

## Why It Matters

Give analysts Reader for resource inventory and Blob Data Reader for files.

## How It Works Internally

1. Choose the correct Azure scope, region and resource or identity.
2. Reader views management resources; Contributor manages resources but not role assignments; Owner includes role assignments.
3. Apply least privilege and validate connectivity or configuration.
4. Monitor health, cost and security after deployment.

## Visual Explanation

This diagram shows how **Built-in roles** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  PR["principal<br/>user, group, managed identity"] --- RA["role assignment"]
  RD["role definition<br/>e.g. Storage Blob Data Reader"] --- RA
  SC["scope<br/>MG > subscription > RG > resource"] --- RA
  RA --> ACCESS["effective permission (inherited downwards)"]
```

## Real-World Example

Give analysts Reader for resource inventory and Blob Data Reader for files.

## Common Mistakes

- Giving Owner to routine application identities.
- Deploying without least privilege, tags or monitoring.

## Troubleshooting

If this Azure configuration fails, check the subscription/tenant context, permissions, region/SKU availability and diagnostic logs. **Specific risk:** Giving Owner to routine application identities. Compare deployed resource properties with the intended configuration.

## Interview Questions

### Q: Built-in roles?
> level: Basic | type: Definition

Built-in roles include Reader, Contributor, Owner, User Access Administrator and service-specific data roles.

### Q: How does it work?
> level: Intermediate | type: Definition

Reader views management resources; Contributor manages resources but not role assignments; Owner includes role assignments.

### Q: Give a real Azure scenario and risk.
> level: Advanced | type: Scenario-based

Give analysts Reader for resource inventory and Blob Data Reader for files. Avoid: Giving Owner to routine application identities.

## Check Your Understanding

<details>
<summary>What is one important mistake with built-in roles?</summary>

**Answer:** Giving Owner to routine application identities.

</details>

## Practice

1. Sketch the deployment or access flow for built-in roles.
2. Explain how you would test: Give analysts Reader for resource inventory and Blob Data Reader for files.

## Summary

- Built-in roles include Reader, Contributor, Owner, User Access Administrator and service-specific data roles.
- Reader views management resources; Contributor manages resources but not role assignments; Owner includes role assignments.
- **Watch out:** Giving Owner to routine application identities.
