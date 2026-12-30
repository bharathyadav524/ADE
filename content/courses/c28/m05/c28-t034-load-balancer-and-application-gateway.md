---
id: c28-t034
title: "Load Balancer and Application Gateway"
status: review
sample: false
difficulty: Beginner
version: 0.9.0
updated: 2026-12-30
tags: [azure-cloud, load-balancer-and-application-gateway]
objectives:
  - "Explain Load Balancer and Application Gateway in an interview."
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

**Load Balancer and Application Gateway**

## Short Interview Definition

Azure Load Balancer distributes Layer 4 TCP/UDP traffic; Application Gateway routes Layer 7 HTTP(S) with WAF options.

## Technical Definition

Load Balancer uses frontend/backend pools and probes; Application Gateway supports host/path routing and TLS termination.

## Detailed Explanation

Azure Load Balancer distributes Layer 4 TCP/UDP traffic; Application Gateway routes Layer 7 HTTP(S) with WAF options.

**Internal operation:** Load Balancer uses frontend/backend pools and probes; Application Gateway supports host/path routing and TLS termination.

**Practical scenario:** Use Application Gateway WAF in front of a web API.

## Simple Explanation

For a beginner, load balancer and application gateway is one building block in an Azure environment. It connects configuration, security and a useful business outcome.

## Why It Matters

Use Application Gateway WAF in front of a web API.

## How It Works Internally

1. Choose the correct Azure scope, region and resource or identity.
2. Load Balancer uses frontend/backend pools and probes; Application Gateway supports host/path routing and TLS termination.
3. Apply least privilege and validate connectivity or configuration.
4. Monitor health, cost and security after deployment.

## Visual Explanation

This diagram shows how **Load Balancer and Application Gateway** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  U["users"] --> AG["Application Gateway (L7)<br/>path routing, WAF"]
  AG --> VM1["web 1"]
  AG --> VM2["web 2"]
  LB["Load Balancer (L4) TCP/UDP"] -.-> VM1
```

## Real-World Example

Use Application Gateway WAF in front of a web API.

## Platform Syntax Reference

```text
Layer 4: Azure Load Balancer (TCP/UDP); Layer 7: Application Gateway (HTTP path/host, WAF).
```

**Not executed:** Adapt names, scopes, CLI/tool versions and credentials before running.

## Common Mistakes

- Using Layer 4 load balancing when URL-path routing is required.
- Deploying without least privilege, tags or monitoring.

## Troubleshooting

If this Azure configuration fails, check the subscription/tenant context, permissions, region/SKU availability and diagnostic logs. **Specific risk:** Using Layer 4 load balancing when URL-path routing is required. Compare deployed resource properties with the intended configuration.

## Interview Questions

### Q: Load Balancer and Application Gateway?
> level: Basic | type: Definition

Azure Load Balancer distributes Layer 4 TCP/UDP traffic; Application Gateway routes Layer 7 HTTP(S) with WAF options.

### Q: How does it work?
> level: Intermediate | type: Definition

Load Balancer uses frontend/backend pools and probes; Application Gateway supports host/path routing and TLS termination.

### Q: Give a real Azure scenario and risk.
> level: Advanced | type: Scenario-based

Use Application Gateway WAF in front of a web API. Avoid: Using Layer 4 load balancing when URL-path routing is required.

## Check Your Understanding

<details>
<summary>What is one important mistake with load balancer and application gateway?</summary>

**Answer:** Using Layer 4 load balancing when URL-path routing is required.

</details>

## Practice

1. Sketch the deployment or access flow for load balancer and application gateway.
2. Explain how you would test: Use Application Gateway WAF in front of a web API.

## Summary

- Azure Load Balancer distributes Layer 4 TCP/UDP traffic; Application Gateway routes Layer 7 HTTP(S) with WAF options.
- Load Balancer uses frontend/backend pools and probes; Application Gateway supports host/path routing and TLS termination.
- **Watch out:** Using Layer 4 load balancing when URL-path routing is required.
