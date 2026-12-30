---
id: c33-t007
title: "Building images"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, building-images]
objectives:
  - "Explain Building images in an interview."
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

**Building images**

## Short Interview Definition

Building an image resolves a base, executes build steps, stores layers and tags the result.

## Technical Definition

docker build -t app:1.0 . sends build context; .dockerignore excludes secrets and large files; build args are not secret storage.

## Detailed Explanation

**Meaning:** Building an image resolves a base, executes build steps, stores layers and tags the result.

**What happens internally:** docker build -t app:1.0 . sends build context; .dockerignore excludes secrets and large files; build args are not secret storage.

**When to use it:** Build a versioned image from a Git commit and scan it before pushing.

**Risk:** Copying .env credentials into image build context.

## Simple Explanation

Building an image resolves a base, executes build steps, stores layers and tags the result. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Build a versioned image from a Git commit and scan it before pushing. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. docker build -t app:1.0 . sends build context; .dockerignore excludes secrets and large files; build args are not secret storage.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **Building images** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  L1["FROM python:3.12-slim (base layer)"] --> L2["COPY requirements.txt"]
  L2 --> L3["RUN pip install (cached if requirements unchanged)"]
  L3 --> L4["COPY app/ (changes often - keep late)"]
  L4 --> L5["CMD uvicorn app:app"]
  L5 --> IMG["image: myapi:1.2 (read-only layers)"]
```

## Real-World Example

Build a versioned image from a Git commit and scan it before pushing.

## Platform Syntax Reference

```bash
docker build -t myapi:1.0 .
docker run --rm -p 8000:8000 myapi:1.0
```

**Reference only:** Adapt names, image digests, runtime versions and permissions.

## Common Mistakes

- Copying .env credentials into image build context.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Copying .env credentials into image build context.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: Building images?
> level: Basic | type: Definition

Building an image resolves a base, executes build steps, stores layers and tags the result.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

docker build -t app:1.0 . sends build context; .dockerignore excludes secrets and large files; build args are not secret storage.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Build a versioned image from a Git commit and scan it before pushing. **Risk:** Copying .env credentials into image build context.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with building images?</summary>

**Answer:** Copying .env credentials into image build context.

</details>

## Practice

1. Create .dockerignore and build a tagged image.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- Building an image resolves a base, executes build steps, stores layers and tags the result.
- docker build -t app:1.0 . sends build context; .dockerignore excludes secrets and large files; build args are not secret storage.
- **Avoid:** Copying .env credentials into image build context.
