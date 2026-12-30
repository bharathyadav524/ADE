---
id: c34-t019
title: "Stages and environments"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, stages-and-environments]
objectives:
  - "Explain Stages and environments in an interview."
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

**Stages and environments**

## Short Interview Definition

Stages separate lifecycle phases such as Build, Test, Staging and Production; environments provide deployment history and checks.

## Technical Definition

Stages depend on predecessors; deployment jobs target environments and may require approvals/exclusive locks.

## Detailed Explanation

**Meaning:** Stages separate lifecycle phases such as Build, Test, Staging and Production; environments provide deployment history and checks.

**Execution details:** Stages depend on predecessors; deployment jobs target environments and may require approvals/exclusive locks.

**Production example:** Require QA approval before promoting a model API to prod.

**Risk:** Running production deploy before test stage completes.

## Simple Explanation

Stages separate lifecycle phases such as Build, Test, Staging and Production; environments provide deployment history and checks. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Require QA approval before promoting a model API to prod. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Stages depend on predecessors; deployment jobs target environments and may require approvals/exclusive locks.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

This diagram shows how **Stages and environments** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  B["build once: image sha256:ab12"] --> D["DEV"] --> T["TEST"] --> S["STAGING"] --> P["PROD"]
  G1["automated tests"] -.-> T
  G2["manual approval"] -.-> P
```

## Real-World Example

Require QA approval before promoting a model API to prod.

## Common Mistakes

- Running production deploy before test stage completes.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Running production deploy before test stage completes.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Stages and environments?
> level: Basic | type: Definition

Stages separate lifecycle phases such as Build, Test, Staging and Production; environments provide deployment history and checks.

### Q: How does it work?
> level: Intermediate | type: Definition

Stages depend on predecessors; deployment jobs target environments and may require approvals/exclusive locks.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Require QA approval before promoting a model API to prod. **Risk:** Running production deploy before test stage completes.

## Check Your Understanding

<details>
<summary>What is a key risk for stages and environments?</summary>

**Answer:** Running production deploy before test stage completes.

</details>

## Practice

1. Define stages and environment gates.
2. Define a test, approval and rollback for this change.

## Summary

- Stages separate lifecycle phases such as Build, Test, Staging and Production; environments provide deployment history and checks.
- Stages depend on predecessors; deployment jobs target environments and may require approvals/exclusive locks.
- **Avoid:** Running production deploy before test stage completes.
