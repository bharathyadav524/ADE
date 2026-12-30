---
id: c33-t018
title: "Control plane components"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, control-plane-components]
objectives:
  - "Explain Control plane components in an interview."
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

**Control plane components**

## Short Interview Definition

Control plane components include API server, etcd, scheduler and controller manager.

## Technical Definition

API server validates objects; etcd persists state; scheduler assigns unscheduled Pods; controllers reconcile replicas and endpoints.

## Detailed Explanation

**Meaning:** Control plane components include API server, etcd, scheduler and controller manager.

**What happens internally:** API server validates objects; etcd persists state; scheduler assigns unscheduled Pods; controllers reconcile replicas and endpoints.

**When to use it:** A Deployment requests 3 replicas and the controller creates missing Pods.

**Risk:** Directly editing etcd or bypassing API server validation.

## Simple Explanation

Control plane components include API server, etcd, scheduler and controller manager. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

A Deployment requests 3 replicas and the controller creates missing Pods. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. API server validates objects; etcd persists state; scheduler assigns unscheduled Pods; controllers reconcile replicas and endpoints.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **Control plane components** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  subgraph CP["Control plane"]
    API["kube-apiserver"]
    ETCD[("etcd")]
    SCH["scheduler"]
    CM["controller manager"]
  end
  subgraph N1["Worker node"]
    KL["kubelet"] --> P1["pod"]
    KP["kube-proxy"]
  end
  subgraph N2["Worker node"]
    KL2["kubelet"] --> P2["pod"]
  end
  API --- ETCD
  SCH --> API
  CM --> API
  API --> KL
  API --> KL2
```

## Real-World Example

A Deployment requests 3 replicas and the controller creates missing Pods.

## Common Mistakes

- Directly editing etcd or bypassing API server validation.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Directly editing etcd or bypassing API server validation.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: Control plane components?
> level: Basic | type: Definition

Control plane components include API server, etcd, scheduler and controller manager.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

API server validates objects; etcd persists state; scheduler assigns unscheduled Pods; controllers reconcile replicas and endpoints.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

A Deployment requests 3 replicas and the controller creates missing Pods. **Risk:** Directly editing etcd or bypassing API server validation.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with control plane components?</summary>

**Answer:** Directly editing etcd or bypassing API server validation.

</details>

## Practice

1. Explain how an unscheduled Pod becomes assigned.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- Control plane components include API server, etcd, scheduler and controller manager.
- API server validates objects; etcd persists state; scheduler assigns unscheduled Pods; controllers reconcile replicas and endpoints.
- **Avoid:** Directly editing etcd or bypassing API server validation.
