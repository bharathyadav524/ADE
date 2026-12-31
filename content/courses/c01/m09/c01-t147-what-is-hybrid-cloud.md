---
id: c01-t147
title: "What is Hybrid Cloud?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [cloud, hybrid-cloud]
objectives:
  - "Define hybrid and multi-cloud."
  - "Describe connectivity and management."
  - "Design a hybrid data flow."
prerequisites: [c01-t146]
related: [c01-t148]
glossary:
  - term: "Hybrid cloud"
    definition: "An environment combining on-premises or private cloud with public cloud, connected and managed together."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Hybrid Cloud?**

## Technical Definition

A **hybrid cloud** combines **on-premises infrastructure or private cloud with public cloud**, connected by secure networking (**VPN, ExpressRoute**) and managed with common identity, security and tools (e.g. **Azure Arc**). Workloads and data can move between them. **Multi-cloud** means using more than one public cloud provider. Hybrid is the reality for most large enterprises.

## Simple Explanation

Hybrid is living in your own house but renting extra rooms in a hotel when guests come — both connected and managed together.

## Why It Matters

A classic data scenario: source systems (SAP, SQL Server) stay on-premises while analytics runs in Azure. ADF's **self-hosted integration runtime** or a VPN/ExpressRoute link moves data securely to ADLS, where Databricks processes it.

## How It Works Internally

1. Connect networks with site-to-site VPN or ExpressRoute (non-overlapping IP ranges).
2. Extend identity: sync AD to Entra ID for single sign-on.
3. Run agents/gateways on-premises (SHIR, data gateway) that connect outbound to cloud.
4. Apply common governance and monitoring (Azure Arc, Policy, Monitor).
5. Place each workload where it fits best: data residency, latency, cost.

## Visual Explanation

![Hybrid connects private and public](images/courses/c01/cloud-deployment-models.svg "Hybrid connects private and public")

## Practical Implementation

Try it yourself:

```python
flow = [
    ("On-prem SQL Server", "private", "source system stays on-site"),
    ("Self-hosted IR",     "private", "outbound HTTPS 443 to Azure"),
    ("ADLS Gen2 raw zone", "public",  "landing in Azure"),
    ("Databricks",         "public",  "transform to curated Delta"),
    ("Power BI",           "public",  "reports for users"),
]
for i, (step, where, note) in enumerate(flow, 1):
    print(f"{i}. [{where:7}] {step:20} - {note}")
```

## Expected Output

```output
1. [private] On-prem SQL Server   - source system stays on-site
2. [private] Self-hosted IR       - outbound HTTPS 443 to Azure
3. [public ] ADLS Gen2 raw zone   - landing in Azure
4. [public ] Databricks           - transform to curated Delta
5. [public ] Power BI             - reports for users
```

## Comparisons

| Hybrid cloud | Multi-cloud |
|---|---|
| On-prem/private + public | Two or more public clouds |
| Keep some systems on-site | Avoid lock-in / use best services |
| Azure Arc, ExpressRoute | Cross-cloud networking and identity |

## Common Mistakes

- Overlapping IP ranges between on-prem and VNets.
- Opening inbound firewall ports when outbound-only agents (SHIR) suffice.
- Separate, inconsistent security policies per environment.

## Interview Questions

### Q: What is hybrid cloud?
> level: Basic | type: Definition | exp: Fresher

An environment combining on-premises or private cloud with public cloud, securely connected and managed together so workloads and data can move between them.

### Q: What is the difference between hybrid cloud and multi-cloud?
> level: Basic | type: Comparison | exp: Fresher

Hybrid combines on-premises/private infrastructure with public cloud. Multi-cloud uses multiple public cloud providers. A company can be both.

### Q: How do you move data from on-premises SQL Server to Azure securely?
> level: Intermediate | type: Architecture | exp: 1–2 years

Install ADF self-hosted IR on-premises (outbound 443 only) or use VPN/ExpressRoute with a managed VNet IR; authenticate with least-privilege accounts stored in Key Vault; copy incrementally to ADLS Gen2 over TLS; land in raw zone with private endpoints.

## Practice

1. Draw a hybrid architecture for your company's main source system.
2. List the firewall needs for SHIR (outbound only).

## Summary

- Hybrid = **on-prem/private + public, connected**.
- VPN/ExpressRoute, shared identity, agents like SHIR.
- Multi-cloud = several public clouds.
