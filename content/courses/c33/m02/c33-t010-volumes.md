---
id: c33-t010
title: "Volumes"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, volumes]
objectives:
  - "Explain Volumes in an interview."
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

**Volumes**

## Short Interview Definition

Docker volumes persist data independently of a container's ephemeral writable layer.

## Technical Definition

Named volumes are managed by Docker; bind mounts map host paths; volume lifecycle differs from container lifecycle.

## Detailed Explanation

**Meaning:** Docker volumes persist data independently of a container's ephemeral writable layer.

**What happens internally:** Named volumes are managed by Docker; bind mounts map host paths; volume lifecycle differs from container lifecycle.

**When to use it:** Persist PostgreSQL data between docker compose restarts.

**Risk:** Using a bind mount of sensitive host directories without considering permissions.

## Simple Explanation

Docker volumes persist data independently of a container's ephemeral writable layer. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Persist PostgreSQL data between docker compose restarts. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. Named volumes are managed by Docker; bind mounts map host paths; volume lifecycle differs from container lifecycle.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **Volumes** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  subgraph NET["docker compose network"]
    API["api container"] -->|"http://db:5432"| DB["postgres container"]
  end
  DB --> VOL[("named volume pgdata<br/>survives container restart")]
  HOST["host :8000"] --> API
```

## Real-World Example

Persist PostgreSQL data between docker compose restarts.

## Platform Syntax Reference

```bash
docker volume create dbdata
docker run --rm -v dbdata:/data alpine sh -c "echo hello > /data/x"
```

**Reference only:** Adapt names, image digests, runtime versions and permissions.

## Common Mistakes

- Using a bind mount of sensitive host directories without considering permissions.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Using a bind mount of sensitive host directories without considering permissions.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: Volumes?
> level: Basic | type: Definition

Docker volumes persist data independently of a container's ephemeral writable layer.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Named volumes are managed by Docker; bind mounts map host paths; volume lifecycle differs from container lifecycle.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Persist PostgreSQL data between docker compose restarts. **Risk:** Using a bind mount of sensitive host directories without considering permissions.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with volumes?</summary>

**Answer:** Using a bind mount of sensitive host directories without considering permissions.

</details>

## Practice

1. Test data survival after removing/recreating a container.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- Docker volumes persist data independently of a container's ephemeral writable layer.
- Named volumes are managed by Docker; bind mounts map host paths; volume lifecycle differs from container lifecycle.
- **Avoid:** Using a bind mount of sensitive host directories without considering permissions.
