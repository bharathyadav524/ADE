---
id: c33-t008
title: "Layers and caching"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, layers-and-caching]
objectives:
  - "Explain Layers and caching in an interview."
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

**Layers and caching**

## Short Interview Definition

Docker layer caching reuses unchanged build steps to speed repeated builds.

## Technical Definition

A changed instruction invalidates dependent cache; ordering stable dependencies before source files improves rebuild speed.

## Detailed Explanation

**Meaning:** Docker layer caching reuses unchanged build steps to speed repeated builds.

**What happens internally:** A changed instruction invalidates dependent cache; ordering stable dependencies before source files improves rebuild speed.

**When to use it:** COPY requirements.txt then pip install before COPY app code.

**Risk:** Running pip install after COPY . causing dependency layer rebuild on every code edit.

## Simple Explanation

Docker layer caching reuses unchanged build steps to speed repeated builds. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

COPY requirements.txt then pip install before COPY app code. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. A changed instruction invalidates dependent cache; ordering stable dependencies before source files improves rebuild speed.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **Layers and caching** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  L1["FROM python:3.12-slim (base layer)"] --> L2["COPY requirements.txt"]
  L2 --> L3["RUN pip install (cached if requirements unchanged)"]
  L3 --> L4["COPY app/ (changes often - keep late)"]
  L4 --> L5["CMD uvicorn app:app"]
  L5 --> IMG["image: myapi:1.2 (read-only layers)"]
```

## Real-World Example

COPY requirements.txt then pip install before COPY app code.

## Platform Syntax Reference

```text
COPY requirements.txt -> RUN pip install -> COPY app code; changed app code preserves dependency cache
```

**Reference only:** Adapt names, image digests, runtime versions and permissions.

## Common Mistakes

- Running pip install after COPY . causing dependency layer rebuild on every code edit.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Running pip install after COPY . causing dependency layer rebuild on every code edit.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: Layers and caching?
> level: Basic | type: Definition

Docker layer caching reuses unchanged build steps to speed repeated builds.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

A changed instruction invalidates dependent cache; ordering stable dependencies before source files improves rebuild speed.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

COPY requirements.txt then pip install before COPY app code. **Risk:** Running pip install after COPY . causing dependency layer rebuild on every code edit.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with layers and caching?</summary>

**Answer:** Running pip install after COPY . causing dependency layer rebuild on every code edit.

</details>

## Practice

1. Compare build times after changing one Python file.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- Docker layer caching reuses unchanged build steps to speed repeated builds.
- A changed instruction invalidates dependent cache; ordering stable dependencies before source files improves rebuild speed.
- **Avoid:** Running pip install after COPY . causing dependency layer rebuild on every code edit.
