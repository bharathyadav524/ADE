---
id: c33-t009
title: "Multi-stage builds"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, multi-stage-builds]
objectives:
  - "Explain Multi-stage builds in an interview."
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

**Multi-stage builds**

## Short Interview Definition

Multi-stage builds separate build-time dependencies from the final runtime image.

## Technical Definition

One stage compiles/builds artifacts; COPY --from moves only needed output into a smaller runtime stage.

## Detailed Explanation

**Meaning:** Multi-stage builds separate build-time dependencies from the final runtime image.

**What happens internally:** One stage compiles/builds artifacts; COPY --from moves only needed output into a smaller runtime stage.

**When to use it:** Compile a frontend in Node stage and serve static files from a slim image.

**Risk:** Shipping compilers, test tools and secrets in production image.

## Simple Explanation

Multi-stage builds separate build-time dependencies from the final runtime image. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Compile a frontend in Node stage and serve static files from a slim image. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. One stage compiles/builds artifacts; COPY --from moves only needed output into a smaller runtime stage.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **Multi-stage builds** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  L1["FROM python:3.12-slim (base layer)"] --> L2["COPY requirements.txt"]
  L2 --> L3["RUN pip install (cached if requirements unchanged)"]
  L3 --> L4["COPY app/ (changes often - keep late)"]
  L4 --> L5["CMD uvicorn app:app"]
  L5 --> IMG["image: myapi:1.2 (read-only layers)"]
```

## Real-World Example

Compile a frontend in Node stage and serve static files from a slim image.

## Platform Syntax Reference

```dockerfile
FROM node:22 AS build
WORKDIR /src
COPY . .
RUN npm ci && npm run build
FROM nginx:alpine
COPY --from=build /src/dist /usr/share/nginx/html
```

**Reference only:** Adapt names, image digests, runtime versions and permissions.

## Common Mistakes

- Shipping compilers, test tools and secrets in production image.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Shipping compilers, test tools and secrets in production image.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: Multi-stage builds?
> level: Basic | type: Definition

Multi-stage builds separate build-time dependencies from the final runtime image.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

One stage compiles/builds artifacts; COPY --from moves only needed output into a smaller runtime stage.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Compile a frontend in Node stage and serve static files from a slim image. **Risk:** Shipping compilers, test tools and secrets in production image.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with multi-stage builds?</summary>

**Answer:** Shipping compilers, test tools and secrets in production image.

</details>

## Practice

1. Create builder and runtime stages and compare sizes.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- Multi-stage builds separate build-time dependencies from the final runtime image.
- One stage compiles/builds artifacts; COPY --from moves only needed output into a smaller runtime stage.
- **Avoid:** Shipping compilers, test tools and secrets in production image.
