---
id: c29-t004
title: "Redundancy (LRS, ZRS, GRS, GZRS)"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-storage, databases, redundancy-lrs-zrs-grs-gzrs]
objectives:
  - "Explain Redundancy (LRS, ZRS, GRS, GZRS) clearly in an interview."
  - "Choose the right Azure service and validate it in production."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Topic-specific course review draft.
---
## Interview Question

**Redundancy (LRS, ZRS, GRS, GZRS)**

## Short Interview Definition

LRS replicates within one datacenter, ZRS across zones, GRS across a paired region, and GZRS combines zone and geo replication.

## Technical Definition

GRS/GZRS maintain a secondary asynchronously; RA variants permit secondary reads; replication choice affects RPO, cost and availability.

## Detailed Explanation

**What it means:** LRS replicates within one datacenter, ZRS across zones, GRS across a paired region, and GZRS combines zone and geo replication.

**What happens under the hood:** GRS/GZRS maintain a secondary asynchronously; RA variants permit secondary reads; replication choice affects RPO, cost and availability.

**When to use it:** Use ZRS for zone resilience and GZRS when regional disaster recovery is required and supported.

**Design trade-off:** Assuming GRS has zero data loss or automatic application failover.

## Simple Explanation

Think about the job the service must do. LRS replicates within one datacenter, ZRS across zones, GRS across a paired region, and GZRS combines zone and geo replication. The important choice is whether its performance, access pattern and failure behavior match your application.

## Why It Matters

Use ZRS for zone resilience and GZRS when regional disaster recovery is required and supported. A wrong storage or database choice can increase latency, costs or recovery risk.

## How It Works Internally

1. Select the service, region, tier and identity based on workload requirements.
2. GRS/GZRS maintain a secondary asynchronously; RA variants permit secondary reads; replication choice affects RPO, cost and availability.
3. Read or write data using the supported API and verify the access pattern.
4. Test failures, monitor performance/cost and confirm recovery behavior.

## Visual Explanation

This diagram shows how **Redundancy (LRS, ZRS, GRS, GZRS)** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  SA["Storage account"] --> B["Blob containers"]
  SA --> F["File shares"]
  SA --> Q["Queues"]
  SA --> T["Tables"]
  SA --> RED["redundancy: LRS (3 copies, 1 DC) / ZRS (3 zones) / GRS (+ paired region)"]
```

## Real-World Example

Use ZRS for zone resilience and GZRS when regional disaster recovery is required and supported.

## Platform Syntax Reference

```text
LRS: within datacenter | ZRS: across zones | GRS: secondary region | GZRS: zones + secondary
```

**Reference only, not executed:** Adapt account names, endpoints, permissions and versions.

## Common Mistakes

- Assuming GRS has zero data loss or automatic application failover.
- Ignoring service limits, recovery objectives or least-privilege access.

## Troubleshooting

**Symptom to investigate:** Assuming GRS has zero data loss or automatic application failover.

Check the selected SKU/region, effective RBAC and network access, request error/status, and service metrics. Reproduce with a minimal request, then compare the result with expected data and recovery behavior.

## Interview Questions

### Q: Redundancy (LRS, ZRS, GRS, GZRS)?
> level: Basic | type: Definition

LRS replicates within one datacenter, ZRS across zones, GRS across a paired region, and GZRS combines zone and geo replication.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

GRS/GZRS maintain a secondary asynchronously; RA variants permit secondary reads; replication choice affects RPO, cost and availability.

### Q: When would you use it and what could go wrong?
> level: Advanced | type: Scenario-based

Use ZRS for zone resilience and GZRS when regional disaster recovery is required and supported. **Risk:** Assuming GRS has zero data loss or automatic application failover.

## Check Your Understanding

<details>
<summary>What is the key pitfall with redundancy (lrs, zrs, grs, gzrs)?</summary>

**Answer:** Assuming GRS has zero data loss or automatic application failover.

</details>

## Practice

1. Write a recovery plan with RPO/RTO and test secondary-region reads where available.
2. Describe how to validate security, performance and failure recovery for this scenario.

## Summary

- LRS replicates within one datacenter, ZRS across zones, GRS across a paired region, and GZRS combines zone and geo replication.
- GRS/GZRS maintain a secondary asynchronously; RA variants permit secondary reads; replication choice affects RPO, cost and availability.
- **Avoid:** Assuming GRS has zero data loss or automatic application failover.
