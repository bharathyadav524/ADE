---
id: c33-t031
title: "kubectl"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, kubectl]
objectives:
  - "Explain kubectl in an interview."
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

**kubectl**

## Short Interview Definition

kubectl is the CLI for Kubernetes API operations such as get, describe, logs, apply and rollout.

## Technical Definition

It uses kubeconfig context and credentials; commands query or update objects via API server.

## Detailed Explanation

**Meaning:** kubectl is the CLI for Kubernetes API operations such as get, describe, logs, apply and rollout.

**What happens internally:** It uses kubeconfig context and credentials; commands query or update objects via API server.

**When to use it:** Debug CrashLoopBackOff using describe Pod and logs --previous.

**Risk:** Running commands against the wrong production context.

## Simple Explanation

kubectl is the CLI for Kubernetes API operations such as get, describe, logs, apply and rollout. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Debug CrashLoopBackOff using describe Pod and logs --previous. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. It uses kubeconfig context and credentials; commands query or update objects via API server.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **kubectl** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  U["kubectl get pods / apply -f / logs / describe"] --> KC["kubeconfig context"]
  KC --> API["kube-apiserver"]
  API --> CL["cluster objects"]
```

## Real-World Example

Debug CrashLoopBackOff using describe Pod and logs --previous.

## Platform Syntax Reference

```bash
kubectl config current-context
kubectl get pods -A
kubectl describe pod api-123
kubectl logs api-123 --previous
```

**Reference only:** Adapt names, image digests, runtime versions and permissions.

## Common Mistakes

- Running commands against the wrong production context.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Running commands against the wrong production context.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: kubectl?
> level: Basic | type: Definition

kubectl is the CLI for Kubernetes API operations such as get, describe, logs, apply and rollout.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

It uses kubeconfig context and credentials; commands query or update objects via API server.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Debug CrashLoopBackOff using describe Pod and logs --previous. **Risk:** Running commands against the wrong production context.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with kubectl?</summary>

**Answer:** Running commands against the wrong production context.

</details>

## Practice

1. Check current-context and inspect one failing Pod.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- kubectl is the CLI for Kubernetes API operations such as get, describe, logs, apply and rollout.
- It uses kubeconfig context and credentials; commands query or update objects via API server.
- **Avoid:** Running commands against the wrong production context.
