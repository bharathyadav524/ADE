---
id: c01-t136
title: "What is Cloud Computing?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [cloud, fundamentals]
objectives:
  - "Define cloud computing using NIST traits."
  - "Name the service and deployment models."
  - "Relate cloud to data engineering."
prerequisites: [c01-t135]
related: [c01-t137]
glossary:
  - term: "Cloud computing"
    definition: "On-demand delivery of IT resources — compute, storage, databases, analytics — over the Internet with pay-as-you-go pricing."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is Cloud Computing?**

## Technical Definition

**Cloud computing** is the **on-demand delivery of computing resources** — servers, storage, databases, networking, analytics, AI — **over the Internet** from a provider's data centers, with **pay-as-you-go pricing**. NIST defines five characteristics: **on-demand self-service, broad network access, resource pooling, rapid elasticity and measured service**; three service models (**IaaS, PaaS, SaaS**); and deployment models (**public, private, hybrid**, community). Major providers: Microsoft Azure, AWS, Google Cloud.

## Simple Explanation

Instead of buying a generator for your house, you take electricity from the grid and pay for units used. Cloud is the same for computers: use what you need, when you need it, and pay only for that.

## Why It Matters

Modern data platforms run in the cloud: ADLS for storage, Azure Data Factory for orchestration, Databricks/Synapse/Fabric for processing, Azure SQL for serving. Understanding cloud concepts is required for every data engineering role.

## How It Works Internally

1. The provider runs huge data centers organized into **regions** and **availability zones**.
2. Hardware is virtualized and pooled across many customers (multi-tenancy, isolated).
3. You request resources via portal, CLI, API or IaC (Bicep/Terraform).
4. The provider's control plane allocates and configures them in seconds/minutes.
5. Usage is metered (per second, GB, request) and billed.

## Visual Explanation

![Cloud computing at a glance](images/courses/c01/cloud-model.svg "Cloud computing at a glance")

## Practical Implementation

Try it yourself:

```python
hours_per_month = 730
on_demand_rate = 0.50          # illustrative price per hour for a VM
usage_hours = 8 * 22           # only during working hours on weekdays

always_on = on_demand_rate * hours_per_month
pay_as_you_go = on_demand_rate * usage_hours
print(f"Always on      : {always_on:7.2f} per month")
print(f"Run when needed: {pay_as_you_go:7.2f} per month")
print(f"Saving         : {100 * (1 - pay_as_you_go / always_on):.0f}%")
```

## Expected Output

```output
Always on      :  365.00 per month
Run when needed:   88.00 per month
Saving         : 76%
```

Prices are illustrative, not real Azure rates. The point: in the cloud you pay for what runs, so stopping or auto-pausing resources saves real money.

## Comparisons

| Service model | You get | Example |
|---|---|---|
| IaaS | Virtual machines, networks, disks | Azure VMs |
| PaaS | Managed platform to run code/data | Azure SQL Database, App Service, Databricks |
| SaaS | Finished application | Microsoft 365, Salesforce |

## Common Mistakes

- Lift-and-shift everything without redesign, then complaining about cost.
- Leaving resources running 24/7 when used 8 hours a day.
- Thinking "cloud" means security is entirely the provider's job.

## Interview Questions

### Q: What is cloud computing?
> level: Basic | type: Definition | exp: Fresher

On-demand delivery of IT resources such as compute, storage and databases over the Internet with pay-as-you-go pricing, provided from a provider's data centers.

### Q: What are the five essential characteristics of cloud computing?
> level: Intermediate | type: Conceptual | exp: 1–2 years

On-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service (NIST definition).

### Q: Which Azure services form a typical cloud data platform?
> level: Intermediate | type: Architecture | exp: 1–2 years

ADLS Gen2 for the lake, Azure Data Factory or Fabric pipelines for orchestration, Databricks or Synapse/Fabric for processing, Azure SQL/Synapse SQL or a lakehouse for serving, Key Vault for secrets, Entra ID for identity, Azure Monitor for observability, and Power BI for reporting.

## Practice

1. List three cloud services you use personally.
2. Estimate monthly cost of a resource you could auto-pause.

## Summary

- Cloud = **on-demand, pay-per-use IT over the Internet**.
- IaaS / PaaS / SaaS; public / private / hybrid.
- Foundation of modern data platforms.
