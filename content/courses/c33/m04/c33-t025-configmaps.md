---
id: c33-t025
title: "ConfigMaps"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [docker, kubernetes, configmaps]
objectives:
  - "Explain ConfigMaps in an interview."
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

**ConfigMaps**

## Short Interview Definition

ConfigMaps store non-sensitive application configuration separately from images.

## Technical Definition

Mount as environment variables or files; updates may require Pod restart depending on consumption method.

## Detailed Explanation

**Meaning:** ConfigMaps store non-sensitive application configuration separately from images.

**What happens internally:** Mount as environment variables or files; updates may require Pod restart depending on consumption method.

**When to use it:** Set LOG_LEVEL and feature flags without rebuilding image.

**Risk:** Storing passwords in ConfigMaps.

## Simple Explanation

ConfigMaps store non-sensitive application configuration separately from images. In simple terms, a deployment platform packages the app, starts it, keeps it reachable and helps recover when something fails.

## Why It Matters

Set LOG_LEVEL and feature flags without rebuilding image. Reliable deployment requires repeatability, health checks and rollback.

## How It Works Internally

1. Define or build the desired application artifact and configuration.
2. Mount as environment variables or files; updates may require Pod restart depending on consumption method.
3. Verify runtime readiness, identity, network access and resource usage.
4. Observe failures and apply a controlled rollback or recovery.

## Visual Explanation

This diagram shows how **ConfigMaps** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  CM["ConfigMap: LOG_LEVEL=info"] --> POD["pod"]
  SEC["Secret: DB_PASSWORD (base64, use Key Vault CSI)"] --> POD
  POD --> ENV["available as env vars / mounted files"]
```

## Real-World Example

Set LOG_LEVEL and feature flags without rebuilding image.

## Common Mistakes

- Storing passwords in ConfigMaps.
- Deploying without probes, resource limits, least privilege or rollback.

## Troubleshooting

**Specific issue:** Storing passwords in ConfigMaps.

Inspect image/tag, container exit code, Pod events, logs, readiness, resource pressure and network endpoints. Reproduce locally if possible, then verify the desired/actual state and roll back safely.

## Interview Questions

### Q: ConfigMaps?
> level: Basic | type: Definition

ConfigMaps store non-sensitive application configuration separately from images.

### Q: Explain the internal mechanism.
> level: Intermediate | type: Definition

Mount as environment variables or files; updates may require Pod restart depending on consumption method.

### Q: Give a production use case and risk.
> level: Advanced | type: Scenario-based

Set LOG_LEVEL and feature flags without rebuilding image. **Risk:** Storing passwords in ConfigMaps.

## Check Your Understanding

<details>
<summary>What is a key failure to avoid with configmaps?</summary>

**Answer:** Storing passwords in ConfigMaps.

</details>

## Practice

1. Demonstrate env vs mounted file updates.
2. Explain how you would monitor, recover and roll back this workload.

## Summary

- ConfigMaps store non-sensitive application configuration separately from images.
- Mount as environment variables or files; updates may require Pod restart depending on consumption method.
- **Avoid:** Storing passwords in ConfigMaps.
