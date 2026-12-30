---
id: c33-t017
title: "Kubernetes architecture"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, kubernetes-architecture]
objectives:
  - "Explain Kubernetes architecture in an interview."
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

**Kubernetes architecture**

## Short Interview Definition

A Kubernetes cluster has a control plane and worker nodes running Pods.

## Technical Definition

API server, scheduler, controller manager and etcd coordinate state; kubelet, runtime and kube-proxy/CNI support execution/networking.

## Detailed Explanation

**Meaning:** A Kubernetes cluster has a control plane and worker nodes running Pods.

**What happens internally:** API server, scheduler, controller manager and etcd coordinate state; kubelet, runtime and kube-proxy/CNI support execution/networking.

**When to use it:** AKS manages the control plane while teams manage node pools and workloads.

**Risk:** Confusing a Pod with a physical VM node.

## Simple Explanation

A Kubernetes cluster has a control plane and worker nodes running Pods. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

AKS manages the control plane while teams manage node pools and workloads. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. API server, scheduler, controller manager and etcd coordinate state; kubelet, runtime and kube-proxy/CNI support execution/networking.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **Kubernetes architecture** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

AKS manages the control plane while teams manage node pools and workloads.

## Common Mistakes

- Confusing a Pod with a physical VM node.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Confusing a Pod with a physical VM node.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: Kubernetes architecture?
> level: Basic | type: Definition

A Kubernetes cluster has a control plane and worker nodes running Pods.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

API server, scheduler, controller manager and etcd coordinate state; kubelet, runtime and kube-proxy/CNI support execution/networking.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

AKS manages the control plane while teams manage node pools and workloads. **Risk:** Confusing a Pod with a physical VM node.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with kubernetes architecture?</summary>

**Answer:** Confusing a Pod with a physical VM node.

</details>

## Practice

1. Trace a Deployment manifest to a running Pod.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- A Kubernetes cluster has a control plane and worker nodes running Pods.
- API server, scheduler, controller manager and etcd coordinate state; kubelet, runtime and kube-proxy/CNI support execution/networking.
- **Avoid:** Confusing a Pod with a physical VM node.
