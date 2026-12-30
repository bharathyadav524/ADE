---
id: c28-t019
title: "Conditional Access"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-30
tags: [azure-cloud, conditional-access]
objectives:
  - "Explain Conditional Access in an interview."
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

**Conditional Access**

## Short Interview Definition

Conditional Access applies policy-based sign-in controls based on user, app, device, risk and location.

## Technical Definition

Entra evaluates conditions and enforces requirements such as MFA or compliant device, subject to licensing.

## Detailed Explanation

Conditional Access applies policy-based sign-in controls based on user, app, device, risk and location.

**Internal operation:** Entra evaluates conditions and enforces requirements such as MFA or compliant device, subject to licensing.

**Practical scenario:** Require MFA for Azure administrators.

## Simple Explanation

For a beginner, conditional access is one building block in an Azure environment. It connects configuration, security and a useful business outcome.

## Why It Matters

Require MFA for Azure administrators.

## How It Works Internally

1. Choose the correct Azure scope, region and resource or identity.
2. Entra evaluates conditions and enforces requirements such as MFA or compliant device, subject to licensing.
3. Apply least privilege and validate connectivity or configuration.
4. Monitor health, cost and security after deployment.

## Visual Explanation

This diagram shows how **Conditional Access** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  S["sign-in"] --> C{"conditions: user, device, location, risk"}
  C -->|"low risk, compliant device"| G["grant"]
  C -->|"unknown location"| M["require MFA"]
  C -->|"high risk"| B["block"]
```

## Real-World Example

Require MFA for Azure administrators.

## Common Mistakes

- Creating a policy that locks out emergency access accounts.
- Deploying without least privilege, tags or monitoring.

## Troubleshooting

If this Azure configuration fails, check the subscription/tenant context, permissions, region/SKU availability and diagnostic logs. **Specific risk:** Creating a policy that locks out emergency access accounts. Compare deployed resource properties with the intended configuration.

## Interview Questions

### Q: Conditional Access?
> level: Basic | type: Definition

Conditional Access applies policy-based sign-in controls based on user, app, device, risk and location.

### Q: How does it work?
> level: Intermediate | type: Definition

Entra evaluates conditions and enforces requirements such as MFA or compliant device, subject to licensing.

### Q: Give a real Azure scenario and risk.
> level: Advanced | type: Scenario-based

Require MFA for Azure administrators. Avoid: Creating a policy that locks out emergency access accounts.

## Check Your Understanding

<details>
<summary>What is one important mistake with conditional access?</summary>

**Answer:** Creating a policy that locks out emergency access accounts.

</details>

## Practice

1. Sketch the deployment or access flow for conditional access.
2. Explain how you would test: Require MFA for Azure administrators.

## Summary

- Conditional Access applies policy-based sign-in controls based on user, app, device, risk and location.
- Entra evaluates conditions and enforces requirements such as MFA or compliant device, subject to licensing.
- **Watch out:** Creating a policy that locks out emergency access accounts.
