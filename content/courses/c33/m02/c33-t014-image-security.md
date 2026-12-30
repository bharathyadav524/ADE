---
id: c33-t014
title: "Image security"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, image-security]
objectives:
  - "Explain Image security in an interview."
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

**Image security**

## Short Interview Definition

Image security means minimizing vulnerabilities, privileges and supply-chain risks before deployment.

## Technical Definition

Use trusted pinned bases, scan CVEs, sign images, run non-root, drop capabilities, avoid secrets in layers and rebuild for patches.

## Detailed Explanation

**Meaning:** Image security means minimizing vulnerabilities, privileges and supply-chain risks before deployment.

**What happens internally:** Use trusted pinned bases, scan CVEs, sign images, run non-root, drop capabilities, avoid secrets in layers and rebuild for patches.

**When to use it:** Block a production deployment if image scan finds critical vulnerabilities.

**Risk:** Assuming removing a secret in a later layer erases it from image history.

## Simple Explanation

Image security means minimizing vulnerabilities, privileges and supply-chain risks before deployment. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Block a production deployment if image scan finds critical vulnerabilities. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. Use trusted pinned bases, scan CVEs, sign images, run non-root, drop capabilities, avoid secrets in layers and rebuild for patches.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **Image security** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart TB
  L1["FROM python:3.12-slim (base layer)"] --> L2["COPY requirements.txt"]
  L2 --> L3["RUN pip install (cached if requirements unchanged)"]
  L3 --> L4["COPY app/ (changes often - keep late)"]
  L4 --> L5["CMD uvicorn app:app"]
  L5 --> IMG["image: myapi:1.2 (read-only layers)"]
```

## Real-World Example

Block a production deployment if image scan finds critical vulnerabilities.

## Common Mistakes

- Assuming removing a secret in a later layer erases it from image history.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Assuming removing a secret in a later layer erases it from image history.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: Image security?
> level: Basic | type: Definition

Image security means minimizing vulnerabilities, privileges and supply-chain risks before deployment.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Use trusted pinned bases, scan CVEs, sign images, run non-root, drop capabilities, avoid secrets in layers and rebuild for patches.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Block a production deployment if image scan finds critical vulnerabilities. **Risk:** Assuming removing a secret in a later layer erases it from image history.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with image security?</summary>

**Answer:** Assuming removing a secret in a later layer erases it from image history.

</details>

## Practice

1. Design a CI image security gate.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- Image security means minimizing vulnerabilities, privileges and supply-chain risks before deployment.
- Use trusted pinned bases, scan CVEs, sign images, run non-root, drop capabilities, avoid secrets in layers and rebuild for patches.
- **Avoid:** Assuming removing a secret in a later layer erases it from image history.
