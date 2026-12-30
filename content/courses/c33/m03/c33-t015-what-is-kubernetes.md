---
id: c33-t015
title: "What is Kubernetes?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, what-is-kubernetes]
objectives:
  - "Explain What is Kubernetes? in an interview."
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

**What is Kubernetes?**

## Short Interview Definition

Kubernetes is a declarative orchestration system that schedules, scales and repairs container workloads across nodes.

## Technical Definition

API stores desired state; controllers reconcile it; scheduler places Pods; kubelet starts containers.

## Detailed Explanation

**Meaning:** Kubernetes is a declarative orchestration system that schedules, scales and repairs container workloads across nodes.

**What happens internally:** API stores desired state; controllers reconcile it; scheduler places Pods; kubelet starts containers.

**When to use it:** Keep three API replicas available even after a worker node fails.

**Risk:** Expecting Kubernetes to fix application bugs or guarantee zero downtime automatically.

## Simple Explanation

Kubernetes is a declarative orchestration system that schedules, scales and repairs container workloads across nodes. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Keep three API replicas available even after a worker node fails. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. API stores desired state; controllers reconcile it; scheduler places Pods; kubelet starts containers.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **What is Kubernetes?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Keep three API replicas available even after a worker node fails.

## Common Mistakes

- Expecting Kubernetes to fix application bugs or guarantee zero downtime automatically.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Expecting Kubernetes to fix application bugs or guarantee zero downtime automatically.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: What is Kubernetes??
> level: Basic | type: Definition

Kubernetes is a declarative orchestration system that schedules, scales and repairs container workloads across nodes.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

API stores desired state; controllers reconcile it; scheduler places Pods; kubelet starts containers.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Keep three API replicas available even after a worker node fails. **Risk:** Expecting Kubernetes to fix application bugs or guarantee zero downtime automatically.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with what is kubernetes??</summary>

**Answer:** Expecting Kubernetes to fix application bugs or guarantee zero downtime automatically.

</details>

## Practice

1. Describe desired versus observed state.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- Kubernetes is a declarative orchestration system that schedules, scales and repairs container workloads across nodes.
- API stores desired state; controllers reconcile it; scheduler places Pods; kubelet starts containers.
- **Avoid:** Expecting Kubernetes to fix application bugs or guarantee zero downtime automatically.
