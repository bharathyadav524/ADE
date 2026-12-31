---
id: c01-t149
title: "What is High Availability?"
status: published
sample: false
difficulty: Beginner
version: 2.0.0
updated: 2026-12-31
tags: [cloud, high-availability, reliability]
objectives:
  - "Define high availability and SLAs."
  - "Calculate downtime from availability %."
  - "Design for redundancy and failover."
prerequisites: [c01-t148]
related: [c01-t150]
glossary:
  - term: "High availability"
    definition: "The ability of a system to remain operational with minimal downtime by eliminating single points of failure."
changelog:
  - version: 1.0.0
    date: 2026-12-09
    note: First version.
  - version: 2.0.0
    date: 2026-12-31
    note: Rewritten as a full textbook lesson with clear explanations, original diagram, tested example with real output and interview answers.
---
## Interview Question

**What is High Availability?**

## Technical Definition

**High availability (HA)** is a system's ability to **stay operational and accessible with minimal downtime**, typically measured as an **uptime percentage** (99.9%, 99.99%) in an **SLA**. It is achieved by **eliminating single points of failure** through **redundancy** (multiple instances, replicas across **availability zones**), **health monitoring** and **automatic failover**. **Disaster recovery (DR)** is related but covers recovering from region-wide failures, measured by **RPO** (data loss) and **RTO** (recovery time).

## Simple Explanation

A hospital has backup generators and two power lines so that if one fails, lights stay on. HA is designing IT the same way.

## Why It Matters

Business-critical pipelines and serving databases need HA: zone-redundant storage (ZRS), Azure SQL zone redundancy, multiple integration runtime nodes, retry logic. Engineers must understand SLAs, RPO/RTO and composite availability.

## How It Works Internally

1. Identify single points of failure (one VM, one zone, one gateway).
2. Add redundant instances in different zones.
3. Health probes detect failures.
4. Traffic or roles fail over automatically to healthy instances/replicas.
5. Data is replicated synchronously (zones) or asynchronously (regions).

## Visual Explanation

![Redundancy across availability zones](images/courses/c01/high-availability.svg "Redundancy across availability zones")

## Practical Implementation

Try it yourself:

```python
minutes_per_year = 365 * 24 * 60
for sla in [99.0, 99.9, 99.95, 99.99, 99.999]:
    down = minutes_per_year * (1 - sla / 100)
    print(f"{sla:>7}% -> {down / 60:7.2f} hours/year ({down:8.1f} min)")

composite = 0.9999 * 0.9995 * 0.999     # app, database, storage in series
print(f"Composite of three services in series: {composite * 100:.3f}%")
```

## Expected Output

```output
   99.0% ->   87.60 hours/year (  5256.0 min)
   99.9% ->    8.76 hours/year (   525.6 min)
  99.95% ->    4.38 hours/year (   262.8 min)
  99.99% ->    0.88 hours/year (    52.6 min)
 99.999% ->    0.09 hours/year (     5.3 min)
Composite of three services in series: 99.840%
```

When a request depends on several services in a chain, their availabilities multiply, so the whole is less available than any single part.

## Comparisons

| High availability | Disaster recovery |
|---|---|
| Survive component/zone failure | Survive region-wide disaster |
| Automatic, seconds–minutes | Planned failover, minutes–hours |
| Zones, replicas, load balancers | Geo-replication, backups, paired regions |
| Measured by uptime % | Measured by RPO and RTO |

## Common Mistakes

- A single self-hosted IR node or gateway for critical loads.
- Confusing backup with HA.
- Never testing failover.

## Interview Questions

### Q: What is high availability?
> level: Basic | type: Definition | exp: Fresher

A system's ability to stay operational with minimal downtime by removing single points of failure using redundancy, health checks and automatic failover.

### Q: What are RPO and RTO?
> level: Intermediate | type: Conceptual | exp: 1–2 years

RPO (Recovery Point Objective) is the maximum acceptable data loss measured in time. RTO (Recovery Time Objective) is the maximum acceptable time to restore service after an outage.

### Q: How do you make an ADF + SQL data platform highly available?
> level: Advanced | type: Architecture | exp: 3–4 years

Use zone-redundant storage and Azure SQL zone redundancy (plus geo-replication/failover groups for DR), run self-hosted IR on multiple nodes, add retries and idempotent pipelines, monitor with alerts, and document/test failover runbooks.

## Practice

1. Calculate the monthly downtime for 99.9%.
2. Find single points of failure in a pipeline you know.

## Summary

- HA = **redundancy + monitoring + failover**.
- 99.9% ≈ 8.8 h/yr; 99.99% ≈ 53 min/yr.
- DR covers region loss (RPO/RTO).
