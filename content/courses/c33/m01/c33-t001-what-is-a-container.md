---
id: c33-t001
title: "What is a container?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, what-is-a-container]
objectives:
  - "Explain What is a container? in an interview."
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

**What is a container?**

## Short Interview Definition

A container is an isolated process environment packaged with application code, libraries and runtime dependencies.

## Technical Definition

Linux namespaces isolate processes/network/filesystems and cgroups constrain resources; containers share the host kernel.

## Detailed Explanation

**Meaning:** A container is an isolated process environment packaged with application code, libraries and runtime dependencies.

**What happens internally:** Linux namespaces isolate processes/network/filesystems and cgroups constrain resources; containers share the host kernel.

**When to use it:** Run the same FastAPI app on a laptop and in Azure without reinstalling Python packages.

**Risk:** Assuming a container is a security boundary equivalent to a VM.

## Simple Explanation

A container is an isolated process environment packaged with application code, libraries and runtime dependencies. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Run the same FastAPI app on a laptop and in Azure without reinstalling Python packages. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. Linux namespaces isolate processes/network/filesystems and cgroups constrain resources; containers share the host kernel.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **What is a container?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  CLI["docker CLI"] --> D["Docker daemon"]
  D --> IMG["images"]
  D --> CT["containers"]
  D <--> REG[("registry: Docker Hub / ACR")]
  IMG -->|"docker run"| CT
```

## Real-World Example

Run the same FastAPI app on a laptop and in Azure without reinstalling Python packages.

## Common Mistakes

- Assuming a container is a security boundary equivalent to a VM.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Assuming a container is a security boundary equivalent to a VM.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: What is a container??
> level: Basic | type: Definition

A container is an isolated process environment packaged with application code, libraries and runtime dependencies.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Linux namespaces isolate processes/network/filesystems and cgroups constrain resources; containers share the host kernel.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Run the same FastAPI app on a laptop and in Azure without reinstalling Python packages. **Risk:** Assuming a container is a security boundary equivalent to a VM.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with what is a container??</summary>

**Answer:** Assuming a container is a security boundary equivalent to a VM.

</details>

## Practice

1. Explain kernel sharing, image layers and ephemeral filesystems.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- A container is an isolated process environment packaged with application code, libraries and runtime dependencies.
- Linux namespaces isolate processes/network/filesystems and cgroups constrain resources; containers share the host kernel.
- **Avoid:** Assuming a container is a security boundary equivalent to a VM.
