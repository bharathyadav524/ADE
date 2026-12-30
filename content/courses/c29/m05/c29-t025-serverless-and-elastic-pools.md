---
id: c29-t025
title: "Serverless and elastic pools"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-storage, databases, serverless-and-elastic-pools]
objectives:
  - "Explain Serverless and elastic pools clearly in an interview."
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

**Serverless and elastic pools**

## Short Interview Definition

Serverless Azure SQL Database can auto-scale/auto-pause for intermittent workloads; elastic pools share provisioned resources across databases.

## Technical Definition

Serverless bills compute use within configured limits, while pools allocate shared eDTU/vCore capacity to multiple databases.

## Detailed Explanation

**What it means:** Serverless Azure SQL Database can auto-scale/auto-pause for intermittent workloads; elastic pools share provisioned resources across databases.

**What happens under the hood:** Serverless bills compute use within configured limits, while pools allocate shared eDTU/vCore capacity to multiple databases.

**When to use it:** Use serverless for sporadic dev DB; elastic pool for many small tenant DBs.

**Design trade-off:** Assuming serverless always supports instant cold starts or every service tier.

## Simple Explanation

Think about the job the service must do. Serverless Azure SQL Database can auto-scale/auto-pause for intermittent workloads; elastic pools share provisioned resources across databases. The important choice is whether its performance, access pattern and failure behavior match your application.

## Why It Matters

Use serverless for sporadic dev DB; elastic pool for many small tenant DBs. A wrong storage or database choice can increase latency, costs or recovery risk.

## How It Works Internally

1. Select the service, region, tier and identity based on workload requirements.
2. Serverless bills compute use within configured limits, while pools allocate shared eDTU/vCore capacity to multiple databases.
3. Read or write data using the supported API and verify the access pattern.
4. Test failures, monitor performance/cost and confirm recovery behavior.

## Visual Explanation

This diagram shows how **Serverless and elastic pools** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  Q{"SQL option"} -->|"cloud-native single DB"| DB["Azure SQL Database<br/>vCore / DTU, serverless"]
  Q -->|"lift-and-shift, SQL Agent"| MI["SQL Managed Instance"]
  Q -->|"full OS control"| VM["SQL Server on VM"]
  DB --> EP["elastic pool: many DBs share resources"]
```

## Real-World Example

Use serverless for sporadic dev DB; elastic pool for many small tenant DBs.

## Common Mistakes

- Assuming serverless always supports instant cold starts or every service tier.
- Ignoring service limits, recovery objectives or least-privilege access.

## Troubleshooting

**Symptom to investigate:** Assuming serverless always supports instant cold starts or every service tier.

Check the selected SKU/region, effective RBAC and network access, request error/status, and service metrics. Reproduce with a minimal request, then compare the result with expected data and recovery behavior.

## Interview Questions

### Q: Serverless and elastic pools?
> level: Basic | type: Definition

Serverless Azure SQL Database can auto-scale/auto-pause for intermittent workloads; elastic pools share provisioned resources across databases.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Serverless bills compute use within configured limits, while pools allocate shared eDTU/vCore capacity to multiple databases.

### Q: When would you use it and what could go wrong?
> level: Advanced | type: Scenario-based

Use serverless for sporadic dev DB; elastic pool for many small tenant DBs. **Risk:** Assuming serverless always supports instant cold starts or every service tier.

## Check Your Understanding

<details>
<summary>What is the key pitfall with serverless and elastic pools?</summary>

**Answer:** Assuming serverless always supports instant cold starts or every service tier.

</details>

## Practice

1. Compare utilization patterns, pause delay and minimum cost.
2. Describe how to validate security, performance and failure recovery for this scenario.

## Summary

- Serverless Azure SQL Database can auto-scale/auto-pause for intermittent workloads; elastic pools share provisioned resources across databases.
- Serverless bills compute use within configured limits, while pools allocate shared eDTU/vCore capacity to multiple databases.
- **Avoid:** Assuming serverless always supports instant cold starts or every service tier.
