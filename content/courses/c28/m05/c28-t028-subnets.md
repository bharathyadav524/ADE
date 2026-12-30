---
id: c28-t028
title: "Subnets"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-30
tags: [azure-cloud, subnets]
objectives:
  - "Explain Subnets in an interview."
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

**Subnets**

## Short Interview Definition

A subnet is a CIDR range within a VNet used to group resources and apply network controls.

## Technical Definition

Allocate address capacity, NSGs and route tables; some services require delegated subnets.

## Detailed Explanation

A subnet is a CIDR range within a VNet used to group resources and apply network controls.

**Internal operation:** Allocate address capacity, NSGs and route tables; some services require delegated subnets.

**Practical scenario:** Create separate app and private endpoint subnets.

## Simple Explanation

For a beginner, subnets is one building block in an Azure environment. It connects configuration, security and a useful business outcome.

## Why It Matters

Create separate app and private endpoint subnets.

## How It Works Internally

1. Choose the correct Azure scope, region and resource or identity.
2. Allocate address capacity, NSGs and route tables; some services require delegated subnets.
3. Apply least privilege and validate connectivity or configuration.
4. Monitor health, cost and security after deployment.

## Visual Explanation

This diagram shows how **Subnets** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  NET["VNet / LAN 10.0.0.0/16<br/>65,536 addresses"] --> S1["Subnet A 10.0.1.0/24<br/>256 addresses"]
  NET --> S2["Subnet B 10.0.2.0/24"]
  S1 --> H1["Host 10.0.1.4"]
  S1 --> H2["Host 10.0.1.5"]
  S2 --> H3["Host 10.0.2.10"]
  RT["Router / route table"] --- S1
  RT --- S2
```

## Real-World Example

Create separate app and private endpoint subnets.

## Common Mistakes

- Allocating a /29 subnet for a service needing dozens of addresses.
- Deploying without least privilege, tags or monitoring.

## Troubleshooting

If this Azure configuration fails, check the subscription/tenant context, permissions, region/SKU availability and diagnostic logs. **Specific risk:** Allocating a /29 subnet for a service needing dozens of addresses. Compare deployed resource properties with the intended configuration.

## Interview Questions

### Q: Subnets?
> level: Basic | type: Definition

A subnet is a CIDR range within a VNet used to group resources and apply network controls.

### Q: How does it work?
> level: Intermediate | type: Definition

Allocate address capacity, NSGs and route tables; some services require delegated subnets.

### Q: Give a real Azure scenario and risk.
> level: Advanced | type: Scenario-based

Create separate app and private endpoint subnets. Avoid: Allocating a /29 subnet for a service needing dozens of addresses.

## Check Your Understanding

<details>
<summary>What is one important mistake with subnets?</summary>

**Answer:** Allocating a /29 subnet for a service needing dozens of addresses.

</details>

## Practice

1. Sketch the deployment or access flow for subnets.
2. Explain how you would test: Create separate app and private endpoint subnets.

## Summary

- A subnet is a CIDR range within a VNet used to group resources and apply network controls.
- Allocate address capacity, NSGs and route tables; some services require delegated subnets.
- **Watch out:** Allocating a /29 subnet for a service needing dozens of addresses.
