---
id: c33-t003
title: "What is Docker?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, what-is-docker]
objectives:
  - "Explain What is Docker? in an interview."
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

**What is Docker?**

## Short Interview Definition

Docker is a platform and tooling ecosystem for building, distributing and running OCI-compatible container images.

## Technical Definition

Docker CLI talks to daemon/build engine; runtime creates containers from image layers with networks and volumes.

## Detailed Explanation

**Meaning:** Docker is a platform and tooling ecosystem for building, distributing and running OCI-compatible container images.

**What happens internally:** Docker CLI talks to daemon/build engine; runtime creates containers from image layers with networks and volumes.

**When to use it:** Package a Python API as an image and run it locally.

**Risk:** Confusing Docker image with a running container.

## Simple Explanation

Docker is a platform and tooling ecosystem for building, distributing and running OCI-compatible container images. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Package a Python API as an image and run it locally. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. Docker CLI talks to daemon/build engine; runtime creates containers from image layers with networks and volumes.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **What is Docker?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  CLI["docker CLI"] --> D["Docker daemon"]
  D --> IMG["images"]
  D --> CT["containers"]
  D <--> REG[("registry: Docker Hub / ACR")]
  IMG -->|"docker run"| CT
```

## Real-World Example

Package a Python API as an image and run it locally.

## Common Mistakes

- Confusing Docker image with a running container.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Confusing Docker image with a running container.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: What is Docker??
> level: Basic | type: Definition

Docker is a platform and tooling ecosystem for building, distributing and running OCI-compatible container images.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Docker CLI talks to daemon/build engine; runtime creates containers from image layers with networks and volumes.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Package a Python API as an image and run it locally. **Risk:** Confusing Docker image with a running container.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with what is docker??</summary>

**Answer:** Confusing Docker image with a running container.

</details>

## Practice

1. Build, tag and run a hello-world image.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- Docker is a platform and tooling ecosystem for building, distributing and running OCI-compatible container images.
- Docker CLI talks to daemon/build engine; runtime creates containers from image layers with networks and volumes.
- **Avoid:** Confusing Docker image with a running container.
