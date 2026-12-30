---
id: c33-t033
title: "Rolling updates and rollbacks"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, rolling-updates-and-rollbacks]
objectives:
  - "Explain Rolling updates and rollbacks in an interview."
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

**Rolling updates and rollbacks**

## Short Interview Definition

Rolling updates replace old Pods gradually; rollback restores a previous Deployment revision.

## Technical Definition

maxSurge/maxUnavailable control rollout capacity; readiness gates service routing; rollout undo changes Pod template revision.

## Detailed Explanation

**Meaning:** Rolling updates replace old Pods gradually; rollback restores a previous Deployment revision.

**What happens internally:** maxSurge/maxUnavailable control rollout capacity; readiness gates service routing; rollout undo changes Pod template revision.

**When to use it:** Release a new inference API version and revert if health checks fail.

**Risk:** Rolling out with one replica and no surge causing downtime.

## Simple Explanation

Rolling updates replace old Pods gradually; rollback restores a previous Deployment revision. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Release a new inference API version and revert if health checks fail. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. maxSurge/maxUnavailable control rollout capacity; readiness gates service routing; rollout undo changes Pod template revision.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **Rolling updates and rollbacks** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  D["Deployment (replicas: 3, image v2)"] --> RS2["ReplicaSet v2"]
  D -.->|"rolling update"| RS1["ReplicaSet v1 (scaling down)"]
  RS2 --> P1["pod"]
  RS2 --> P2["pod"]
  RS2 --> P3["pod"]
```

## Real-World Example

Release a new inference API version and revert if health checks fail.

## Platform Syntax Reference

```bash
kubectl rollout status deployment/api
kubectl rollout undo deployment/api
```

**Reference only:** Adapt names, image digests, runtime versions and permissions.

## Common Mistakes

- Rolling out with one replica and no surge causing downtime.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Rolling out with one replica and no surge causing downtime.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: Rolling updates and rollbacks?
> level: Basic | type: Definition

Rolling updates replace old Pods gradually; rollback restores a previous Deployment revision.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

maxSurge/maxUnavailable control rollout capacity; readiness gates service routing; rollout undo changes Pod template revision.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Release a new inference API version and revert if health checks fail. **Risk:** Rolling out with one replica and no surge causing downtime.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with rolling updates and rollbacks?</summary>

**Answer:** Rolling out with one replica and no surge causing downtime.

</details>

## Practice

1. Test rollout pause, status and undo.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- Rolling updates replace old Pods gradually; rollback restores a previous Deployment revision.
- maxSurge/maxUnavailable control rollout capacity; readiness gates service routing; rollout undo changes Pod template revision.
- **Avoid:** Rolling out with one replica and no surge causing downtime.
