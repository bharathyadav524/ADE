---
id: c33-t013
title: "Container registries (ACR, Docker Hub)"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, container-registries-acr-docker-hub]
objectives:
  - "Explain Container registries (ACR, Docker Hub) in an interview."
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

**Container registries (ACR, Docker Hub)**

## Short Interview Definition

A container registry stores and distributes versioned images, such as Azure Container Registry or Docker Hub.

## Technical Definition

Build pipeline authenticates, pushes image tags/digests; runtime pulls by reference; immutable digests support reproducible deployments.

## Detailed Explanation

**Meaning:** A container registry stores and distributes versioned images, such as Azure Container Registry or Docker Hub.

**What happens internally:** Build pipeline authenticates, pushes image tags/digests; runtime pulls by reference; immutable digests support reproducible deployments.

**When to use it:** Push myapi:1.2 to ACR and deploy by digest to AKS.

**Risk:** Using mutable latest tags in production without traceability.

## Simple Explanation

A container registry stores and distributes versioned images, such as Azure Container Registry or Docker Hub. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Push myapi:1.2 to ACR and deploy by digest to AKS. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. Build pipeline authenticates, pushes image tags/digests; runtime pulls by reference; immutable digests support reproducible deployments.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **Container registries (ACR, Docker Hub)** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  DEV["build image"] --> TAG["tag myacr.azurecr.io/api:1.2"]
  TAG --> PUSH["docker push"] --> ACR[("Azure Container Registry")]
  ACR -->|"pull with managed identity"| AKS["AKS / Container Apps"]
```

## Real-World Example

Push myapi:1.2 to ACR and deploy by digest to AKS.

## Platform Syntax Reference

```bash
docker tag myapi:1.0 myregistry.azurecr.io/myapi:1.0
docker push myregistry.azurecr.io/myapi:1.0
```

**Reference only:** Adapt names, image digests, runtime versions and permissions.

## Common Mistakes

- Using mutable latest tags in production without traceability.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Using mutable latest tags in production without traceability.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: Container registries (ACR, Docker Hub)?
> level: Basic | type: Definition

A container registry stores and distributes versioned images, such as Azure Container Registry or Docker Hub.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Build pipeline authenticates, pushes image tags/digests; runtime pulls by reference; immutable digests support reproducible deployments.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Push myapi:1.2 to ACR and deploy by digest to AKS. **Risk:** Using mutable latest tags in production without traceability.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with container registries (acr, docker hub)?</summary>

**Answer:** Using mutable latest tags in production without traceability.

</details>

## Practice

1. Trace build, scan, push and pull permissions.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- A container registry stores and distributes versioned images, such as Azure Container Registry or Docker Hub.
- Build pipeline authenticates, pushes image tags/digests; runtime pulls by reference; immutable digests support reproducible deployments.
- **Avoid:** Using mutable latest tags in production without traceability.
