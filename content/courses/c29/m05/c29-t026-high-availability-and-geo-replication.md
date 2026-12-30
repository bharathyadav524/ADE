---
id: c29-t026
title: "High availability and geo-replication"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-storage, databases, high-availability-and-geo-replication]
objectives:
  - "Explain High availability and geo-replication clearly in an interview."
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

**High availability and geo-replication**

## Short Interview Definition

Azure SQL high availability uses platform replicas; geo-replication/failover groups extend resilience across regions.

## Technical Definition

Local HA protects from node failure; active geo-replication is asynchronous, and failover groups provide stable endpoints and failover policies.

## Detailed Explanation

**What it means:** Azure SQL high availability uses platform replicas; geo-replication/failover groups extend resilience across regions.

**What happens under the hood:** Local HA protects from node failure; active geo-replication is asynchronous, and failover groups provide stable endpoints and failover policies.

**When to use it:** Configure a failover group for a critical multi-region customer database.

**Design trade-off:** Assuming geo-replication is synchronous or failover has zero RPO.

## Simple Explanation

Think about the job the service must do. Azure SQL high availability uses platform replicas; geo-replication/failover groups extend resilience across regions. The important choice is whether its performance, access pattern and failure behavior match your application.

## Why It Matters

Configure a failover group for a critical multi-region customer database. A wrong storage or database choice can increase latency, costs or recovery risk.

## How It Works Internally

1. Select the service, region, tier and identity based on workload requirements.
2. Local HA protects from node failure; active geo-replication is asynchronous, and failover groups provide stable endpoints and failover policies.
3. Read or write data using the supported API and verify the access pattern.
4. Test failures, monitor performance/cost and confirm recovery behavior.

## Visual Explanation

This diagram shows how **High availability and geo-replication** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SLI["SLI: % successful requests < 300 ms"] --> SLO["SLO: 99.9% per 30 days"]
  SLO --> EB["error budget: 43 min downtime/month"]
  SLO --> SLA["SLA: contract with penalties (looser than SLO)"]
```

## Real-World Example

Configure a failover group for a critical multi-region customer database.

## Common Mistakes

- Assuming geo-replication is synchronous or failover has zero RPO.
- Ignoring service limits, recovery objectives or least-privilege access.

## Troubleshooting

**Symptom to investigate:** Assuming geo-replication is synchronous or failover has zero RPO.

Check the selected SKU/region, effective RBAC and network access, request error/status, and service metrics. Reproduce with a minimal request, then compare the result with expected data and recovery behavior.

## Interview Questions

### Q: High availability and geo-replication?
> level: Basic | type: Definition

Azure SQL high availability uses platform replicas; geo-replication/failover groups extend resilience across regions.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Local HA protects from node failure; active geo-replication is asynchronous, and failover groups provide stable endpoints and failover policies.

### Q: When would you use it and what could go wrong?
> level: Advanced | type: Scenario-based

Configure a failover group for a critical multi-region customer database. **Risk:** Assuming geo-replication is synchronous or failover has zero RPO.

## Check Your Understanding

<details>
<summary>What is the key pitfall with high availability and geo-replication?</summary>

**Answer:** Assuming geo-replication is synchronous or failover has zero RPO.

</details>

## Practice

1. Test application reconnect behavior and measure recovery time.
2. Describe how to validate security, performance and failure recovery for this scenario.

## Summary

- Azure SQL high availability uses platform replicas; geo-replication/failover groups extend resilience across regions.
- Local HA protects from node failure; active geo-replication is asynchronous, and failover groups provide stable endpoints and failover policies.
- **Avoid:** Assuming geo-replication is synchronous or failover has zero RPO.
