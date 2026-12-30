---
id: c28-t030
title: "VNet peering"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-30
tags: [azure-cloud, vnet-peering]
objectives:
  - "Explain VNet peering in an interview."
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

**VNet peering**

## Short Interview Definition

VNet peering connects two Azure virtual networks over Microsoft's backbone.

## Technical Definition

Peering supports private routing with non-overlapping IP ranges and configurable gateway transit; it is not automatically transitive.

## Detailed Explanation

VNet peering connects two Azure virtual networks over Microsoft's backbone.

**Internal operation:** Peering supports private routing with non-overlapping IP ranges and configurable gateway transit; it is not automatically transitive.

**Practical scenario:** Connect hub VNet to spoke VNets for shared services.

## Simple Explanation

For a beginner, vnet peering is one building block in an Azure environment. It connects configuration, security and a useful business outcome.

## Why It Matters

Connect hub VNet to spoke VNets for shared services.

## How It Works Internally

1. Choose the correct Azure scope, region and resource or identity.
2. Peering supports private routing with non-overlapping IP ranges and configurable gateway transit; it is not automatically transitive.
3. Apply least privilege and validate connectivity or configuration.
4. Monitor health, cost and security after deployment.

## Visual Explanation

This diagram shows how **VNet peering** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  subgraph VNET["VNet 10.0.0.0/16"]
    S1["subnet app 10.0.1.0/24<br/>NSG: allow 443"]
    S2["subnet data 10.0.2.0/24<br/>NSG: allow 1433 from app only"]
  end
  NET["Internet"] -->|"443"| S1
  S1 --> S2
  VNET <-->|"peering"| HUB["Hub VNet: firewall, VPN"]
```

## Real-World Example

Connect hub VNet to spoke VNets for shared services.

## Common Mistakes

- Expecting spoke-to-spoke connectivity without routing design.
- Deploying without least privilege, tags or monitoring.

## Troubleshooting

If this Azure configuration fails, check the subscription/tenant context, permissions, region/SKU availability and diagnostic logs. **Specific risk:** Expecting spoke-to-spoke connectivity without routing design. Compare deployed resource properties with the intended configuration.

## Interview Questions

### Q: VNet peering?
> level: Basic | type: Definition

VNet peering connects two Azure virtual networks over Microsoft's backbone.

### Q: How does it work?
> level: Intermediate | type: Definition

Peering supports private routing with non-overlapping IP ranges and configurable gateway transit; it is not automatically transitive.

### Q: Give a real Azure scenario and risk.
> level: Advanced | type: Scenario-based

Connect hub VNet to spoke VNets for shared services. Avoid: Expecting spoke-to-spoke connectivity without routing design.

## Check Your Understanding

<details>
<summary>What is one important mistake with vnet peering?</summary>

**Answer:** Expecting spoke-to-spoke connectivity without routing design.

</details>

## Practice

1. Sketch the deployment or access flow for vnet peering.
2. Explain how you would test: Connect hub VNet to spoke VNets for shared services.

## Summary

- VNet peering connects two Azure virtual networks over Microsoft's backbone.
- Peering supports private routing with non-overlapping IP ranges and configurable gateway transit; it is not automatically transitive.
- **Watch out:** Expecting spoke-to-spoke connectivity without routing design.
