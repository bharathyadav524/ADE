---
id: c33-t006
title: "Dockerfile instructions"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, dockerfile-instructions]
objectives:
  - "Explain Dockerfile instructions in an interview."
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

**Dockerfile instructions**

## Short Interview Definition

A Dockerfile declares instructions to build an image: FROM, WORKDIR, COPY, RUN, ENV, USER, EXPOSE and CMD/ENTRYPOINT.

## Technical Definition

Build engine executes instructions in order, caches layers and records default startup configuration.

## Detailed Explanation

**Meaning:** A Dockerfile declares instructions to build an image: FROM, WORKDIR, COPY, RUN, ENV, USER, EXPOSE and CMD/ENTRYPOINT.

**What happens internally:** Build engine executes instructions in order, caches layers and records default startup configuration.

**When to use it:** Install requirements before copying frequently changed application source for caching.

**Risk:** Using latest unpinned base image and running as root.

## Simple Explanation

A Dockerfile declares instructions to build an image: FROM, WORKDIR, COPY, RUN, ENV, USER, EXPOSE and CMD/ENTRYPOINT. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Install requirements before copying frequently changed application source for caching. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. Build engine executes instructions in order, caches layers and records default startup configuration.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **Dockerfile instructions** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  L1["FROM python:3.12-slim (base layer)"] --> L2["COPY requirements.txt"]
  L2 --> L3["RUN pip install (cached if requirements unchanged)"]
  L3 --> L4["COPY app/ (changes often - keep late)"]
  L4 --> L5["CMD uvicorn app:app"]
  L5 --> IMG["image: myapi:1.2 (read-only layers)"]
```

## Real-World Example

Install requirements before copying frequently changed application source for caching.

## Platform Syntax Reference

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
USER 10001
CMD ["uvicorn","app:app","--host","0.0.0.0","--port","8000"]
```

**Reference only:** Adapt names, image digests, runtime versions and permissions.

## Common Mistakes

- Using latest unpinned base image and running as root.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Using latest unpinned base image and running as root.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: Dockerfile instructions?
> level: Basic | type: Definition

A Dockerfile declares instructions to build an image: FROM, WORKDIR, COPY, RUN, ENV, USER, EXPOSE and CMD/ENTRYPOINT.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Build engine executes instructions in order, caches layers and records default startup configuration.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Install requirements before copying frequently changed application source for caching. **Risk:** Using latest unpinned base image and running as root.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with dockerfile instructions?</summary>

**Answer:** Using latest unpinned base image and running as root.

</details>

## Practice

1. Write a Dockerfile for FastAPI with a non-root user.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- A Dockerfile declares instructions to build an image: FROM, WORKDIR, COPY, RUN, ENV, USER, EXPOSE and CMD/ENTRYPOINT.
- Build engine executes instructions in order, caches layers and records default startup configuration.
- **Avoid:** Using latest unpinned base image and running as root.
