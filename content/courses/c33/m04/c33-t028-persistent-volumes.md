---
id: c33-t028
title: "Persistent volumes"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, persistent-volumes]
objectives:
  - "Explain Persistent volumes in an interview."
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

**Persistent volumes**

## Short Interview Definition

PersistentVolumes represent cluster storage; PersistentVolumeClaims request storage with capacity/access mode.

## Technical Definition

StorageClass dynamic provisioner creates volumes; Pod mounts PVC; reclaim policy affects data lifecycle.

## Detailed Explanation

**Meaning:** PersistentVolumes represent cluster storage; PersistentVolumeClaims request storage with capacity/access mode.

**What happens internally:** StorageClass dynamic provisioner creates volumes; Pod mounts PVC; reclaim policy affects data lifecycle.

**When to use it:** Persist model artifacts or database files across Pod restarts.

**Risk:** Assuming ReadWriteOnce allows unlimited concurrent mounts across nodes.

## Simple Explanation

PersistentVolumes represent cluster storage; PersistentVolumeClaims request storage with capacity/access mode. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Persist model artifacts or database files across Pod restarts. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. StorageClass dynamic provisioner creates volumes; Pod mounts PVC; reclaim policy affects data lifecycle.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **Persistent volumes** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  NS["namespace: prod"] --> DEP["Deployment (stateless API)"]
  NS --> SS["StatefulSet (database) + PVC"]
  NS --> CJ["CronJob (nightly export)"]
  SS --> PV[("PersistentVolume / Azure Disk")]
  HELM["Helm chart = templated manifests + values.yaml"] -.-> NS
```

## Real-World Example

Persist model artifacts or database files across Pod restarts.

## Common Mistakes

- Assuming ReadWriteOnce allows unlimited concurrent mounts across nodes.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Assuming ReadWriteOnce allows unlimited concurrent mounts across nodes.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: Persistent volumes?
> level: Basic | type: Definition

PersistentVolumes represent cluster storage; PersistentVolumeClaims request storage with capacity/access mode.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

StorageClass dynamic provisioner creates volumes; Pod mounts PVC; reclaim policy affects data lifecycle.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Persist model artifacts or database files across Pod restarts. **Risk:** Assuming ReadWriteOnce allows unlimited concurrent mounts across nodes.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with persistent volumes?</summary>

**Answer:** Assuming ReadWriteOnce allows unlimited concurrent mounts across nodes.

</details>

## Practice

1. Inspect PVC binding and reclaim behavior.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- PersistentVolumes represent cluster storage; PersistentVolumeClaims request storage with capacity/access mode.
- StorageClass dynamic provisioner creates volumes; Pod mounts PVC; reclaim policy affects data lifecycle.
- **Avoid:** Assuming ReadWriteOnce allows unlimited concurrent mounts across nodes.
