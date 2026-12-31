---
id: c01-t145
title: "What is Public Cloud?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [cloud, public-cloud]
objectives:
  - "Define public cloud."
  - "Explain multi-tenancy and isolation."
  - "Know benefits and concerns."
prerequisites: [c01-t144]
related: [c01-t146]
glossary:
  - term: "Public cloud"
    definition: "Cloud services offered by a provider over the Internet on shared infrastructure to any customer."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Public Cloud?**

## Technical Definition

A **public cloud** is cloud infrastructure and services **owned and operated by a third-party provider** (Microsoft Azure, AWS, Google Cloud) and offered to **many customers (tenants)** over the Internet on **shared, logically isolated** hardware. Customers self-provision resources and pay for usage. "Public" refers to availability to anyone, not to your data being public.

## Simple Explanation

Public cloud is like a big apartment complex run by a professional company: many families live there, each in a locked flat, sharing the building's infrastructure.

## Why It Matters

Most new data platforms are built on public cloud for its managed services and scale. Engineers must use isolation features properly — private endpoints, VNet integration, RBAC, encryption — because the platform is shared.

## How It Works Internally

1. The provider builds global regions and runs the hardware.
2. Tenants are isolated by hypervisors, networking (VNets) and identity (Entra ID tenants).
3. Customers provision via APIs and pay per use.
4. Security is shared: provider secures the cloud; you secure what you put in it.

## Visual Explanation

![Public cloud among deployment models](images/courses/c01/cloud-deployment-models.svg "Public cloud among deployment models")

## Practical Implementation

Try it yourself:

```python
controls = {
    "Storage public network access": "Disabled",
    "Private endpoint": "Enabled",
    "Encryption at rest": "Microsoft-managed key",
    "Minimum TLS": "1.2",
    "Access model": "Entra ID RBAC",
}
issues = [k for k, v in controls.items() if v in ("Enabled for all", "1.0")]
for k, v in controls.items():
    print(f"{k:32} {v}")
print("Risky settings:", issues or "none")
```

## Expected Output

```output
Storage public network access    Disabled
Private endpoint                 Enabled
Encryption at rest               Microsoft-managed key
Minimum TLS                      1.2
Access model                     Entra ID RBAC
Risky settings: none
```

A data lake in public cloud can still be private: disable public network access, use private endpoints and identity-based access.

## Comparisons

| Public cloud benefits | Concerns to manage |
|---|---|
| No hardware to buy | Shared responsibility for security |
| Global scale, managed services | Data residency/compliance |
| Pay per use | Cost control |
| Fast innovation | Vendor lock-in |

## Common Mistakes

- Thinking "public cloud" means data is publicly accessible.
- Leaving storage accounts open to all networks.
- No landing-zone governance (policies, naming, tagging).

## Interview Questions

### Q: What is public cloud?
> level: Basic | type: Definition | exp: Fresher

Cloud services owned and run by a third-party provider and offered over the Internet to many customers on shared, logically isolated infrastructure, paid per use.

### Q: Is data in the public cloud public?
> level: Basic | type: Conceptual | exp: Fresher

No. "Public" means the service is available to any customer. Each tenant's data is isolated and protected by identity, network controls and encryption that the customer configures.

### Q: How do you keep a data platform private in a public cloud?
> level: Intermediate | type: Architecture | exp: 1–2 years

Use private endpoints and disable public access, VNet-injected/managed VNet compute, Entra ID authentication with RBAC and managed identities, Key Vault for secrets, encryption (optionally customer-managed keys), and Azure Policy to enforce these settings.

## Practice

1. Check the "Networking" blade of a storage account you can access.
2. List three public cloud providers and one data service from each.

## Summary

- Public cloud = **provider-run, shared, isolated, pay-per-use**.
- Not "public data".
- Secure it with private networking and identity.
