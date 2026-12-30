---
id: c33-t019
title: "Nodes and kubelet"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, nodes-and-kubelet]
objectives:
  - "Explain Nodes and kubelet in an interview."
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

**Nodes and kubelet**

## Short Interview Definition

Nodes are machines running kubelet, container runtime and networking components.

## Technical Definition

Kubelet watches assigned PodSpecs, pulls images and reports status; resource capacity and taints influence scheduling.

## Detailed Explanation

**Meaning:** Nodes are machines running kubelet, container runtime and networking components.

**What happens internally:** Kubelet watches assigned PodSpecs, pulls images and reports status; resource capacity and taints influence scheduling.

**When to use it:** A worker node pulls a FastAPI image and runs its container.

**Risk:** Assuming a Ready node means every app Pod is healthy.

## Simple Explanation

Nodes are machines running kubelet, container runtime and networking components. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

A worker node pulls a FastAPI image and runs its container. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. Kubelet watches assigned PodSpecs, pulls images and reports status; resource capacity and taints influence scheduling.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **Nodes and kubelet** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

A worker node pulls a FastAPI image and runs its container.

## Common Mistakes

- Assuming a Ready node means every app Pod is healthy.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Assuming a Ready node means every app Pod is healthy.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: Nodes and kubelet?
> level: Basic | type: Definition

Nodes are machines running kubelet, container runtime and networking components.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Kubelet watches assigned PodSpecs, pulls images and reports status; resource capacity and taints influence scheduling.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

A worker node pulls a FastAPI image and runs its container. **Risk:** Assuming a Ready node means every app Pod is healthy.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with nodes and kubelet?</summary>

**Answer:** Assuming a Ready node means every app Pod is healthy.

</details>

## Practice

1. Inspect node conditions and kubelet-related Pod events.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- Nodes are machines running kubelet, container runtime and networking components.
- Kubelet watches assigned PodSpecs, pulls images and reports status; resource capacity and taints influence scheduling.
- **Avoid:** Assuming a Ready node means every app Pod is healthy.
