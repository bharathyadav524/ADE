---
id: c33-t022
title: "Deployments"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, deployments]
objectives:
  - "Explain Deployments in an interview."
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

**Deployments**

## Short Interview Definition

Deployment declaratively manages stateless Pods, ReplicaSets, rollout and rollback.

## Technical Definition

Changing Pod template creates a new ReplicaSet; rollout strategy controls surge/unavailable replicas.

## Detailed Explanation

**Meaning:** Deployment declaratively manages stateless Pods, ReplicaSets, rollout and rollback.

**What happens internally:** Changing Pod template creates a new ReplicaSet; rollout strategy controls surge/unavailable replicas.

**When to use it:** Upgrade API image v1 to v2 without dropping all replicas at once.

**Risk:** No readiness probe, so traffic reaches unready new Pods.

## Simple Explanation

Deployment declaratively manages stateless Pods, ReplicaSets, rollout and rollback. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Upgrade API image v1 to v2 without dropping all replicas at once. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. Changing Pod template creates a new ReplicaSet; rollout strategy controls surge/unavailable replicas.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **Deployments** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  D["Deployment (replicas: 3, image v2)"] --> RS2["ReplicaSet v2"]
  D -.->|"rolling update"| RS1["ReplicaSet v1 (scaling down)"]
  RS2 --> P1["pod"]
  RS2 --> P2["pod"]
  RS2 --> P3["pod"]
```

## Real-World Example

Upgrade API image v1 to v2 without dropping all replicas at once.

## Platform Syntax Reference

```yaml
apiVersion: apps/v1
kind: Deployment
metadata: {name: api}
spec:
  replicas: 3
  selector: {matchLabels: {app: api}}
  template:
    metadata: {labels: {app: api}}
    spec:
      containers:
      - name: api
        image: myregistry.azurecr.io/myapi:1.0
```

**Reference only:** Adapt names, image digests, runtime versions and permissions.

## Common Mistakes

- No readiness probe, so traffic reaches unready new Pods.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** No readiness probe, so traffic reaches unready new Pods.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: Deployments?
> level: Basic | type: Definition

Deployment declaratively manages stateless Pods, ReplicaSets, rollout and rollback.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Changing Pod template creates a new ReplicaSet; rollout strategy controls surge/unavailable replicas.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Upgrade API image v1 to v2 without dropping all replicas at once. **Risk:** No readiness probe, so traffic reaches unready new Pods.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with deployments?</summary>

**Answer:** No readiness probe, so traffic reaches unready new Pods.

</details>

## Practice

1. Apply Deployment and inspect rollout history.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- Deployment declaratively manages stateless Pods, ReplicaSets, rollout and rollback.
- Changing Pod template creates a new ReplicaSet; rollout strategy controls surge/unavailable replicas.
- **Avoid:** No readiness probe, so traffic reaches unready new Pods.
