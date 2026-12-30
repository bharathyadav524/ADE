---
id: c33-t011
title: "Networking"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, networking]
objectives:
  - "Explain Networking in an interview."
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

**Networking**

## Short Interview Definition

Docker networks provide container-to-container connectivity and port publishing to hosts.

## Technical Definition

User-defined bridge networks offer service-name DNS; -p maps host to container port; localhost inside a container refers to itself.

## Detailed Explanation

**Meaning:** Docker networks provide container-to-container connectivity and port publishing to hosts.

**What happens internally:** User-defined bridge networks offer service-name DNS; -p maps host to container port; localhost inside a container refers to itself.

**When to use it:** Connect api container to redis using hostname redis on a Compose network.

**Risk:** Using localhost for another container's database address.

## Simple Explanation

Docker networks provide container-to-container connectivity and port publishing to hosts. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Connect api container to redis using hostname redis on a Compose network. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. User-defined bridge networks offer service-name DNS; -p maps host to container port; localhost inside a container refers to itself.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

Concept map for **Networking**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["Docker, Kubernetes & Deployment<br/>module: Docker"] --> T(["Networking"])
  T --> D["What it is<br/>User-defined bridge networks offer<br/>service-name DNS, -p maps host to<br/>container port, localhost inside a<br/>container ..."]
  T --> W["Why it matters<br/>Connect api container to redis<br/>using hostname redis on a Compose<br/>network."]
  D --> E["Real example<br/>Connect api container to redis<br/>using hostname redis on a Compose<br/>network."]
  D --> M["Watch out<br/>Using localhost for another<br/>container's database address."]
```

## Real-World Example

Connect api container to redis using hostname redis on a Compose network.

## Platform Syntax Reference

```bash
docker network create appnet
docker run --network appnet --name redis redis:7
```

**Reference only:** Adapt names, image digests, runtime versions and permissions.

## Common Mistakes

- Using localhost for another container's database address.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Using localhost for another container's database address.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: Networking?
> level: Basic | type: Definition

Docker networks provide container-to-container connectivity and port publishing to hosts.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

User-defined bridge networks offer service-name DNS; -p maps host to container port; localhost inside a container refers to itself.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Connect api container to redis using hostname redis on a Compose network. **Risk:** Using localhost for another container's database address.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with networking?</summary>

**Answer:** Using localhost for another container's database address.

</details>

## Practice

1. Test DNS resolution and published ports.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- Docker networks provide container-to-container connectivity and port publishing to hosts.
- User-defined bridge networks offer service-name DNS; -p maps host to container port; localhost inside a container refers to itself.
- **Avoid:** Using localhost for another container's database address.
