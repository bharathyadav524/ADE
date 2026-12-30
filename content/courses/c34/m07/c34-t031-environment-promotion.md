---
id: c34-t031
title: "Environment promotion"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, environment-promotion]
objectives:
  - "Explain Environment promotion in an interview."
  - "Build a reliable deployment workflow for AI and data."
prerequisites: []
related: []
glossary: []
changelog:
  - version: 0.9.0
    date: 2026-12-30
    note: Course 34 review draft.
---
## Interview Question

**Environment promotion**

## Short Interview Definition

Environment promotion moves the same tested artifact from dev to test to prod with only approved configuration differences.

## Technical Definition

Artifact digest stays fixed; per-env secrets, endpoints and policies vary; smoke tests and rollback gates follow each deployment.

## Detailed Explanation

**Meaning:** Environment promotion moves the same tested artifact from dev to test to prod with only approved configuration differences.

**Execution details:** Artifact digest stays fixed; per-env secrets, endpoints and policies vary; smoke tests and rollback gates follow each deployment.

**Production example:** Promote a Docker image digest across environments without rebuilding.

**Risk:** Different image or schema deployed in prod than tested.

## Simple Explanation

Environment promotion moves the same tested artifact from dev to test to prod with only approved configuration differences. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Promote a Docker image digest across environments without rebuilding. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Artifact digest stays fixed; per-env secrets, endpoints and policies vary; smoke tests and rollback gates follow each deployment.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

This diagram shows how **Environment promotion** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  B["build once: image sha256:ab12"] --> D["DEV"] --> T["TEST"] --> S["STAGING"] --> P["PROD"]
  G1["automated tests"] -.-> T
  G2["manual approval"] -.-> P
```

## Real-World Example

Promote a Docker image digest across environments without rebuilding.

## Common Mistakes

- Different image or schema deployed in prod than tested.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Different image or schema deployed in prod than tested.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Environment promotion?
> level: Basic | type: Definition

Environment promotion moves the same tested artifact from dev to test to prod with only approved configuration differences.

### Q: How does it work?
> level: Intermediate | type: Definition

Artifact digest stays fixed; per-env secrets, endpoints and policies vary; smoke tests and rollback gates follow each deployment.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Promote a Docker image digest across environments without rebuilding. **Risk:** Different image or schema deployed in prod than tested.

## Check Your Understanding

<details>
<summary>What is a key risk for environment promotion?</summary>

**Answer:** Different image or schema deployed in prod than tested.

</details>

## Practice

1. Trace one artifact through three stages.
2. Define a test, approval and rollback for this change.

## Summary

- Environment promotion moves the same tested artifact from dev to test to prod with only approved configuration differences.
- Artifact digest stays fixed; per-env secrets, endpoints and policies vary; smoke tests and rollback gates follow each deployment.
- **Avoid:** Different image or schema deployed in prod than tested.
