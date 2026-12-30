---
id: c33-t005
title: "Images and containers"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, images-and-containers]
objectives:
  - "Explain Images and containers in an interview."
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

**Images and containers**

## Short Interview Definition

An image is an immutable template of filesystem layers and metadata; a container is a running instance with writable state.

## Technical Definition

Images are pulled by digest/tag; runtime adds a writable layer; deleting a container removes its ephemeral layer unless data is externalized.

## Detailed Explanation

**Meaning:** An image is an immutable template of filesystem layers and metadata; a container is a running instance with writable state.

**What happens internally:** Images are pulled by digest/tag; runtime adds a writable layer; deleting a container removes its ephemeral layer unless data is externalized.

**When to use it:** Run two API containers from the same image with different environment variables.

**Risk:** Storing uploaded files only in a container's writable layer.

## Simple Explanation

An image is an immutable template of filesystem layers and metadata; a container is a running instance with writable state. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Run two API containers from the same image with different environment variables. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. Images are pulled by digest/tag; runtime adds a writable layer; deleting a container removes its ephemeral layer unless data is externalized.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **Images and containers** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  L1["FROM python:3.12-slim (base layer)"] --> L2["COPY requirements.txt"]
  L2 --> L3["RUN pip install (cached if requirements unchanged)"]
  L3 --> L4["COPY app/ (changes often - keep late)"]
  L4 --> L5["CMD uvicorn app:app"]
  L5 --> IMG["image: myapi:1.2 (read-only layers)"]
```

## Real-World Example

Run two API containers from the same image with different environment variables.

## Common Mistakes

- Storing uploaded files only in a container's writable layer.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Storing uploaded files only in a container's writable layer.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: Images and containers?
> level: Basic | type: Definition

An image is an immutable template of filesystem layers and metadata; a container is a running instance with writable state.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Images are pulled by digest/tag; runtime adds a writable layer; deleting a container removes its ephemeral layer unless data is externalized.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Run two API containers from the same image with different environment variables. **Risk:** Storing uploaded files only in a container's writable layer.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with images and containers?</summary>

**Answer:** Storing uploaded files only in a container's writable layer.

</details>

## Practice

1. Explain what persists after docker rm.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- An image is an immutable template of filesystem layers and metadata; a container is a running instance with writable state.
- Images are pulled by digest/tag; runtime adds a writable layer; deleting a container removes its ephemeral layer unless data is externalized.
- **Avoid:** Storing uploaded files only in a container's writable layer.
