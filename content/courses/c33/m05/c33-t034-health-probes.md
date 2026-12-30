---
id: c33-t034
title: "Health probes"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, health-probes]
objectives:
  - "Explain Health probes in an interview."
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

**Health probes**

## Short Interview Definition

Liveness probes restart unhealthy containers; readiness probes control traffic; startup probes protect slow initialization.

## Technical Definition

Kubelet runs HTTP/TCP/exec probes; readiness removes Pod from endpoints; startup delays liveness until boot completes.

## Detailed Explanation

**Meaning:** Liveness probes restart unhealthy containers; readiness probes control traffic; startup probes protect slow initialization.

**What happens internally:** Kubelet runs HTTP/TCP/exec probes; readiness removes Pod from endpoints; startup delays liveness until boot completes.

**When to use it:** Wait for an ML model to load before sending traffic.

**Risk:** Using liveness for a slow dependency, causing restart loops.

## Simple Explanation

Liveness probes restart unhealthy containers; readiness probes control traffic; startup probes protect slow initialization. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Wait for an ML model to load before sending traffic. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. Kubelet runs HTTP/TCP/exec probes; readiness removes Pod from endpoints; startup delays liveness until boot completes.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **Health probes** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  K["kubelet"] --> L{"liveness /health fails?"}
  L -->|"yes"| R["restart container"]
  K --> RD{"readiness /ready OK?"}
  RD -->|"no"| X["remove from Service endpoints"]
  RD -->|"yes"| IN["receives traffic"]
```

## Real-World Example

Wait for an ML model to load before sending traffic.

## Platform Syntax Reference

```yaml
readinessProbe:
  httpGet: {path: /ready, port: 8000}
  initialDelaySeconds: 5
livenessProbe:
  httpGet: {path: /live, port: 8000}
```

**Reference only:** Adapt names, image digests, runtime versions and permissions.

## Common Mistakes

- Using liveness for a slow dependency, causing restart loops.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Using liveness for a slow dependency, causing restart loops.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: Health probes?
> level: Basic | type: Definition

Liveness probes restart unhealthy containers; readiness probes control traffic; startup probes protect slow initialization.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Kubelet runs HTTP/TCP/exec probes; readiness removes Pod from endpoints; startup delays liveness until boot completes.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Wait for an ML model to load before sending traffic. **Risk:** Using liveness for a slow dependency, causing restart loops.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with health probes?</summary>

**Answer:** Using liveness for a slow dependency, causing restart loops.

</details>

## Practice

1. Design /live and /ready endpoints with different semantics.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- Liveness probes restart unhealthy containers; readiness probes control traffic; startup probes protect slow initialization.
- Kubelet runs HTTP/TCP/exec probes; readiness removes Pod from endpoints; startup delays liveness until boot completes.
- **Avoid:** Using liveness for a slow dependency, causing restart loops.
