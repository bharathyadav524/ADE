---
id: c33-t035
title: "Resource requests and limits"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, resource-requests-and-limits]
objectives:
  - "Explain Resource requests and limits in an interview."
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

**Resource requests and limits**

## Short Interview Definition

Requests reserve scheduler capacity; limits cap resource use, with CPU throttling and memory OOM kill risks.

## Technical Definition

Scheduler places Pods based on requests; cgroups enforce limits; QoS and eviction behavior depend on configuration.

## Detailed Explanation

**Meaning:** Requests reserve scheduler capacity; limits cap resource use, with CPU throttling and memory OOM kill risks.

**What happens internally:** Scheduler places Pods based on requests; cgroups enforce limits; QoS and eviction behavior depend on configuration.

**When to use it:** Set 500m CPU request and 1Gi memory request for a FastAPI worker.

**Risk:** Memory limit below model footprint causing OOMKilled.

## Simple Explanation

Requests reserve scheduler capacity; limits cap resource use, with CPU throttling and memory OOM kill risks. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Set 500m CPU request and 1Gi memory request for a FastAPI worker. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. Scheduler places Pods based on requests; cgroups enforce limits; QoS and eviction behavior depend on configuration.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

Concept map for **Resource requests and limits**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Docker, Kubernetes & Deployment<br/>module: Kubernetes Operations"] --> T(["Resource requests and limits"])
  T --> D["What it is<br/>Scheduler places Pods based on<br/>requests, cgroups enforce limits,<br/>QoS and eviction behavior depend<br/>on configuration."]
  T --> W["Why it matters<br/>Set 500m CPU request and 1Gi<br/>memory request for a FastAPI<br/>worker."]
  D --> E["Real example<br/>Set 500m CPU request and 1Gi<br/>memory request for a FastAPI<br/>worker."]
  D --> M["Watch out<br/>Memory limit below model footprint<br/>causing OOMKilled."]
```

## Real-World Example

Set 500m CPU request and 1Gi memory request for a FastAPI worker.

## Platform Syntax Reference

```yaml
resources:
  requests: {cpu: "500m", memory: "1Gi"}
  limits: {cpu: "1", memory: "2Gi"}
```

**Reference only:** Adapt names, image digests, runtime versions and permissions.

## Common Mistakes

- Memory limit below model footprint causing OOMKilled.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Memory limit below model footprint causing OOMKilled.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: Resource requests and limits?
> level: Basic | type: Definition

Requests reserve scheduler capacity; limits cap resource use, with CPU throttling and memory OOM kill risks.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Scheduler places Pods based on requests; cgroups enforce limits; QoS and eviction behavior depend on configuration.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Set 500m CPU request and 1Gi memory request for a FastAPI worker. **Risk:** Memory limit below model footprint causing OOMKilled.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with resource requests and limits?</summary>

**Answer:** Memory limit below model footprint causing OOMKilled.

</details>

## Practice

1. Inspect actual usage and right-size requests/limits.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- Requests reserve scheduler capacity; limits cap resource use, with CPU throttling and memory OOM kill risks.
- Scheduler places Pods based on requests; cgroups enforce limits; QoS and eviction behavior depend on configuration.
- **Avoid:** Memory limit below model footprint causing OOMKilled.
