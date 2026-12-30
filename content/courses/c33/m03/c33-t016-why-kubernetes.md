---
id: c33-t016
title: "Why Kubernetes?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, why-kubernetes]
objectives:
  - "Explain Why Kubernetes? in an interview."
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

**Why Kubernetes?**

## Short Interview Definition

Kubernetes helps with service discovery, self-healing, rolling deployment, scaling and workload scheduling.

## Technical Definition

Controllers recreate failed Pods and Services provide stable discovery; operations complexity is the trade-off.

## Detailed Explanation

**Meaning:** Kubernetes helps with service discovery, self-healing, rolling deployment, scaling and workload scheduling.

**What happens internally:** Controllers recreate failed Pods and Services provide stable discovery; operations complexity is the trade-off.

**When to use it:** Use AKS for multiple microservices needing advanced routing and policy.

**Risk:** Choosing Kubernetes for one simple API better served by Container Apps.

## Simple Explanation

Kubernetes helps with service discovery, self-healing, rolling deployment, scaling and workload scheduling. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Use AKS for multiple microservices needing advanced routing and policy. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. Controllers recreate failed Pods and Services provide stable discovery; operations complexity is the trade-off.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

Concept map for **Why Kubernetes?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Docker, Kubernetes & Deployment<br/>module: Kubernetes Fundamentals"] --> T(["Why Kubernetes?"])
  T --> D["What it is<br/>Controllers recreate failed Pods<br/>and Services provide stable<br/>discovery, operations complexity<br/>is the trade-off."]
  T --> W["Why it matters<br/>Use AKS for multiple microservices<br/>needing advanced routing and<br/>policy."]
  D --> E["Real example<br/>Use AKS for multiple microservices<br/>needing advanced routing and<br/>policy."]
  D --> M["Watch out<br/>Choosing Kubernetes for one simple<br/>API better served by Container<br/>Apps."]
```

## Real-World Example

Use AKS for multiple microservices needing advanced routing and policy.

## Common Mistakes

- Choosing Kubernetes for one simple API better served by Container Apps.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Choosing Kubernetes for one simple API better served by Container Apps.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: Why Kubernetes??
> level: Basic | type: Definition

Kubernetes helps with service discovery, self-healing, rolling deployment, scaling and workload scheduling.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Controllers recreate failed Pods and Services provide stable discovery; operations complexity is the trade-off.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Use AKS for multiple microservices needing advanced routing and policy. **Risk:** Choosing Kubernetes for one simple API better served by Container Apps.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with why kubernetes??</summary>

**Answer:** Choosing Kubernetes for one simple API better served by Container Apps.

</details>

## Practice

1. Compare Kubernetes and managed PaaS operational cost.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- Kubernetes helps with service discovery, self-healing, rolling deployment, scaling and workload scheduling.
- Controllers recreate failed Pods and Services provide stable discovery; operations complexity is the trade-off.
- **Avoid:** Choosing Kubernetes for one simple API better served by Container Apps.
