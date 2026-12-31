---
id: c01-t137
title: "Why Do We Need Cloud Computing?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [cloud, business-value]
objectives:
  - "Explain business drivers for cloud."
  - "Compare CapEx and OpEx."
  - "Recognize cloud trade-offs."
prerequisites: [c01-t136]
related: [c01-t138]
glossary:
  - term: "Elasticity"
    definition: "The ability to add or remove resources automatically as demand changes."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**Why Do We Need Cloud Computing?**

## Technical Definition

Organizations need cloud computing because it provides **speed** (resources in minutes), **elasticity** (scale with demand), **cost flexibility** (operating expense instead of large capital purchases, pay only for use), **global reach** (regions worldwide), **reliability** (zones, managed backups, SLAs), **managed services** (databases, analytics, AI without running servers) and **security/compliance** capabilities at a scale few companies can build themselves.

## Simple Explanation

A festival-season online shop needs 10× servers for one month. Buying them means idle machines for 11 months. In the cloud, it rents extra servers for that month and returns them.

## Why It Matters

Data workloads are spiky: nightly batch jobs, month-end reports, ML training. Cloud lets a data team spin up a 50-node Spark cluster for an hour and shut it down — impossible on fixed on-premises hardware.

## How It Works Internally

1. Demand changes (users, data volume, jobs).
2. Autoscaling or schedules add/remove resources.
3. Billing follows actual usage.
4. Managed services handle patching, backups, high availability.
5. Teams focus on data and business logic instead of hardware.

## Visual Explanation

![On-premises vs cloud](images/courses/c01/onprem-vs-cloud.svg "On-premises vs cloud")

## Practical Implementation

Try it yourself:

```python
demand = [20, 20, 25, 30, 30, 35, 40, 45, 60, 95, 100, 40]    # servers needed per month

on_prem_capacity = max(demand)                               # must buy for the peak
on_prem_server_months = on_prem_capacity * len(demand)
cloud_server_months = sum(demand)                             # scale with demand
idle = on_prem_server_months - cloud_server_months
print("On-prem servers bought:", on_prem_capacity)
print("Server-months paid  on-prem:", on_prem_server_months, "| cloud:", cloud_server_months)
print(f"Idle capacity on-prem: {100 * idle / on_prem_server_months:.0f}%")
```

## Expected Output

```output
On-prem servers bought: 100
Server-months paid  on-prem: 1200 | cloud: 540
Idle capacity on-prem: 55%
```

## Comparisons

| CapEx (on-premises) | OpEx (cloud) |
|---|---|
| Large upfront purchase | Monthly pay-as-you-go |
| Depreciated over years | Expense as used |
| Capacity planned for peak | Capacity follows demand |
| Hardware refresh every 3–5 years | Provider refreshes hardware |

## Common Mistakes

- Assuming cloud is always cheaper — steady 24/7 workloads may need reserved pricing to be cost-effective.
- Ignoring data egress and cross-region costs.
- No cost governance (tags, budgets, alerts).

## Interview Questions

### Q: Why do we need cloud computing?
> level: Basic | type: Conceptual | exp: Fresher

For speed of provisioning, elasticity to match demand, pay-per-use cost model, global reach, built-in reliability, managed services and strong security/compliance capabilities.

### Q: What is the difference between CapEx and OpEx in the cloud context?
> level: Intermediate | type: Comparison | exp: 1–2 years

CapEx is upfront capital spending on hardware and data centers; OpEx is ongoing operational spending. Cloud shifts IT from CapEx to OpEx by renting resources and paying for use.

### Q: When might cloud not be the right choice?
> level: Intermediate | type: Scenario-based | exp: 1–2 years

Strict data residency or regulations not met by available regions, ultra-low-latency on-site systems, very stable 24/7 workloads where owned hardware is cheaper, or legacy systems that cannot be migrated. Hybrid designs often address these.

## Practice

1. Compute idle % if the peak were 60 instead of 100.
2. List three cost controls you would set up in Azure.

## Summary

- Cloud gives **speed, elasticity, pay-per-use, managed services**.
- CapEx → OpEx.
- Govern costs; cloud is not automatically cheaper.
