---
id: c29-t024
title: "DTU vs vCore"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [azure-storage, databases, dtu-vs-vcore]
objectives:
  - "Explain DTU vs vCore clearly in an interview."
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

**DTU vs vCore**

## Short Interview Definition

DTU bundles CPU, memory and IO into a blended performance unit; vCore exposes CPU and memory more explicitly.

## Technical Definition

vCore supports clearer sizing, hardware options and license benefits; DTU is simpler but less transparent.

## Detailed Explanation

**What it means:** DTU bundles CPU, memory and IO into a blended performance unit; vCore exposes CPU and memory more explicitly.

**What happens under the hood:** vCore supports clearer sizing, hardware options and license benefits; DTU is simpler but less transparent.

**When to use it:** Choose vCore for a predictable 8-core workload and DTU only where it fits requirements.

**Design trade-off:** Comparing 100 DTUs directly to 100 vCores.

## Simple Explanation

Think about the job the service must do. DTU bundles CPU, memory and IO into a blended performance unit; vCore exposes CPU and memory more explicitly. The important choice is whether its performance, access pattern and failure behavior match your application.

## Why It Matters

Choose vCore for a predictable 8-core workload and DTU only where it fits requirements. A wrong storage or database choice can increase latency, costs or recovery risk.

## How It Works Internally

1. Select the service, region, tier and identity based on workload requirements.
2. vCore supports clearer sizing, hardware options and license benefits; DTU is simpler but less transparent.
3. Read or write data using the supported API and verify the access pattern.
4. Test failures, monitor performance/cost and confirm recovery behavior.

## Visual Explanation

This diagram shows how **DTU vs vCore** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  Q{"SQL option"} -->|"cloud-native single DB"| DB["Azure SQL Database<br/>vCore / DTU, serverless"]
  Q -->|"lift-and-shift, SQL Agent"| MI["SQL Managed Instance"]
  Q -->|"full OS control"| VM["SQL Server on VM"]
  DB --> EP["elastic pool: many DBs share resources"]
```

## Real-World Example

Choose vCore for a predictable 8-core workload and DTU only where it fits requirements.

## Platform Syntax Reference

```text
DTU: blended CPU+memory+IO | vCore: explicit CPU and memory model
```

**Reference only, not executed:** Adapt account names, endpoints, permissions and versions.

## Common Mistakes

- Comparing 100 DTUs directly to 100 vCores.
- Ignoring service limits, recovery objectives or least-privilege access.

## Troubleshooting

**Symptom to investigate:** Comparing 100 DTUs directly to 100 vCores.

Check the selected SKU/region, effective RBAC and network access, request error/status, and service metrics. Reproduce with a minimal request, then compare the result with expected data and recovery behavior.

## Interview Questions

### Q: DTU vs vCore?
> level: Basic | type: Definition

DTU bundles CPU, memory and IO into a blended performance unit; vCore exposes CPU and memory more explicitly.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

vCore supports clearer sizing, hardware options and license benefits; DTU is simpler but less transparent.

### Q: When would you use it and what could go wrong?
> level: Advanced | type: Scenario-based

Choose vCore for a predictable 8-core workload and DTU only where it fits requirements. **Risk:** Comparing 100 DTUs directly to 100 vCores.

## Check Your Understanding

<details>
<summary>What is the key pitfall with dtu vs vcore?</summary>

**Answer:** Comparing 100 DTUs directly to 100 vCores.

</details>

## Practice

1. Benchmark query latency and resource metrics under both models.
2. Describe how to validate security, performance and failure recovery for this scenario.

## Summary

- DTU bundles CPU, memory and IO into a blended performance unit; vCore exposes CPU and memory more explicitly.
- vCore supports clearer sizing, hardware options and license benefits; DTU is simpler but less transparent.
- **Avoid:** Comparing 100 DTUs directly to 100 vCores.
