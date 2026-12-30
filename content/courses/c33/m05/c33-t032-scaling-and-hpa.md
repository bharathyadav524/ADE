---
id: c33-t032
title: "Scaling and HPA"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, scaling-and-hpa]
objectives:
  - "Explain Scaling and HPA in an interview."
  - "Deploy and operate the workload safely."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 33 review draft.
---
## Interview Question

**Scaling and HPA**

## Short Interview Definition

Horizontal Pod Autoscaler adjusts replica counts from metrics such as CPU or custom workload metrics.

## Technical Definition

HPA reads metrics, compares target utilization and scales Deployment/StatefulSet; requests must be configured for CPU utilization.

## Detailed Explanation

**Meaning:** Horizontal Pod Autoscaler adjusts replica counts from metrics such as CPU or custom workload metrics.

**What happens internally:** HPA reads metrics, compares target utilization and scales Deployment/StatefulSet; requests must be configured for CPU utilization.

**When to use it:** Scale API replicas from 2 to 10 as requests rise.

**Risk:** No CPU requests or metrics server, so HPA cannot calculate utilization.

## Simple Explanation

Horizontal Pod Autoscaler adjusts replica counts from metrics such as CPU or custom workload metrics. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Scale API replicas from 2 to 10 as requests rise. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. HPA reads metrics, compares target utilization and scales Deployment/StatefulSet; requests must be configured for CPU utilization.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **Scaling and HPA** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  MET["metrics server: CPU 85%"] --> HPA["HPA target 60%"]
  HPA --> D["Deployment"]
  D -->|"scale 3 -> 6 pods"| PODS["pods"]
```

## Real-World Example

Scale API replicas from 2 to 10 as requests rise.

## Platform Syntax Reference

```bash
kubectl autoscale deployment api --cpu-percent=70 --min=2 --max=10
```

**Reference only:** Adapt names, image digests, runtime versions and permissions.

## Common Mistakes

- No CPU requests or metrics server, so HPA cannot calculate utilization.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** No CPU requests or metrics server, so HPA cannot calculate utilization.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: Scaling and HPA?
> level: Basic | type: Definition

Horizontal Pod Autoscaler adjusts replica counts from metrics such as CPU or custom workload metrics.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

HPA reads metrics, compares target utilization and scales Deployment/StatefulSet; requests must be configured for CPU utilization.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Scale API replicas from 2 to 10 as requests rise. **Risk:** No CPU requests or metrics server, so HPA cannot calculate utilization.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with scaling and hpa?</summary>

**Answer:** No CPU requests or metrics server, so HPA cannot calculate utilization.

</details>

## Practice

1. Simulate load and inspect HPA conditions.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- Horizontal Pod Autoscaler adjusts replica counts from metrics such as CPU or custom workload metrics.
- HPA reads metrics, compares target utilization and scales Deployment/StatefulSet; requests must be configured for CPU utilization.
- **Avoid:** No CPU requests or metrics server, so HPA cannot calculate utilization.
