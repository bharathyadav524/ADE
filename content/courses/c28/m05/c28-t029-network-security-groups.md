---
id: c28-t029
title: "Network security groups"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-30
tags: [azure-cloud, network-security-groups]
objectives:
  - "Explain Network security groups in an interview."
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

**Network security groups**

## Short Interview Definition

Network security groups filter inbound and outbound network traffic using prioritized allow/deny rules.

## Technical Definition

Rules match source/destination IP, port, protocol and direction; lower priority numbers are evaluated first.

## Detailed Explanation

Network security groups filter inbound and outbound network traffic using prioritized allow/deny rules.

**Internal operation:** Rules match source/destination IP, port, protocol and direction; lower priority numbers are evaluated first.

**Practical scenario:** Allow HTTPS to app tier but block public database access.

## Simple Explanation

For a beginner, network security groups is one building block in an Azure environment. It connects configuration, security and a useful business outcome.

## Why It Matters

Allow HTTPS to app tier but block public database access.

## How It Works Internally

1. Choose the correct Azure scope, region and resource or identity.
2. Rules match source/destination IP, port, protocol and direction; lower priority numbers are evaluated first.
3. Apply least privilege and validate connectivity or configuration.
4. Monitor health, cost and security after deployment.

## Visual Explanation

This diagram shows how **Network security groups** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Allow HTTPS to app tier but block public database access.

## Platform Syntax Reference

```text
Inbound priority 100: Allow TCP 443 from approved subnet; default Deny applies otherwise.
```

**Not executed:** Adapt names, scopes, CLI/tool versions and credentials before running.

## Common Mistakes

- Assuming NSGs replace identity and application security.
- Deploying without least privilege, tags or monitoring.

## Troubleshooting

If this Azure configuration fails, check the subscription/tenant context, permissions, region/SKU availability and diagnostic logs. **Specific risk:** Assuming NSGs replace identity and application security. Compare deployed resource properties with the intended configuration.

## Interview Questions

### Q: Network security groups?
> level: Basic | type: Definition

Network security groups filter inbound and outbound network traffic using prioritized allow/deny rules.

### Q: How does it work?
> level: Intermediate | type: Definition

Rules match source/destination IP, port, protocol and direction; lower priority numbers are evaluated first.

### Q: Give a real Azure scenario and risk.
> level: Advanced | type: Scenario-based

Allow HTTPS to app tier but block public database access. Avoid: Assuming NSGs replace identity and application security.

## Check Your Understanding

<details>
<summary>What is one important mistake with network security groups?</summary>

**Answer:** Assuming NSGs replace identity and application security.

</details>

## Practice

1. Sketch the deployment or access flow for network security groups.
2. Explain how you would test: Allow HTTPS to app tier but block public database access.

## Summary

- Network security groups filter inbound and outbound network traffic using prioritized allow/deny rules.
- Rules match source/destination IP, port, protocol and direction; lower priority numbers are evaluated first.
- **Watch out:** Assuming NSGs replace identity and application security.
