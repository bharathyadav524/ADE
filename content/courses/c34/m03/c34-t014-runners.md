---
id: c34-t014
title: "Runners"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, runners]
objectives:
  - "Explain Runners in an interview."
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

**Runners**

## Short Interview Definition

Runners are machines executing workflow jobs, either GitHub-hosted or self-hosted.

## Technical Definition

Hosted runners are ephemeral with predefined images; self-hosted runners need patching, isolation and network controls.

## Detailed Explanation

**Meaning:** Runners are machines executing workflow jobs, either GitHub-hosted or self-hosted.

**Execution details:** Hosted runners are ephemeral with predefined images; self-hosted runners need patching, isolation and network controls.

**Production example:** Use hosted runner for Python tests and restricted self-hosted runner for private network deployment.

**Risk:** Allowing untrusted PR code on a privileged self-hosted runner.

## Simple Explanation

Runners are machines executing workflow jobs, either GitHub-hosted or self-hosted. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Use hosted runner for Python tests and restricted self-hosted runner for private network deployment. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Hosted runners are ephemeral with predefined images; self-hosted runners need patching, isolation and network controls.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

Concept map for **Runners**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["DevOps & CI/CD for AI/Data<br/>module: GitHub Actions"] --> T(["Runners"])
  T --> D["What it is<br/>Hosted runners are ephemeral with<br/>predefined images, self-hosted<br/>runners need patching, isolation<br/>and network controls."]
  T --> W["Why it matters<br/>Use hosted runner for Python tests<br/>and restricted self-hosted runner<br/>for private network deployment."]
  D --> E["Real example<br/>Use hosted runner for Python tests<br/>and restricted self-hosted runner<br/>for private network deployment."]
  D --> M["Watch out<br/>Allowing untrusted PR code on a<br/>privileged self-hosted runner."]
```

## Real-World Example

Use hosted runner for Python tests and restricted self-hosted runner for private network deployment.

## Common Mistakes

- Allowing untrusted PR code on a privileged self-hosted runner.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Allowing untrusted PR code on a privileged self-hosted runner.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Runners?
> level: Basic | type: Definition

Runners are machines executing workflow jobs, either GitHub-hosted or self-hosted.

### Q: How does it work?
> level: Intermediate | type: Definition

Hosted runners are ephemeral with predefined images; self-hosted runners need patching, isolation and network controls.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Use hosted runner for Python tests and restricted self-hosted runner for private network deployment. **Risk:** Allowing untrusted PR code on a privileged self-hosted runner.

## Check Your Understanding

<details>
<summary>What is a key risk for runners?</summary>

**Answer:** Allowing untrusted PR code on a privileged self-hosted runner.

</details>

## Practice

1. Compare security, cost and network access needs.
2. Define a test, approval and rollback for this change.

## Summary

- Runners are machines executing workflow jobs, either GitHub-hosted or self-hosted.
- Hosted runners are ephemeral with predefined images; self-hosted runners need patching, isolation and network controls.
- **Avoid:** Allowing untrusted PR code on a privileged self-hosted runner.
