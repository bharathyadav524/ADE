---
id: c34-t003
title: "What is CI?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, what-is-ci]
objectives:
  - "Explain What is CI? in an interview."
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

**What is CI?**

## Short Interview Definition

Continuous Integration merges small changes frequently and validates them automatically.

## Technical Definition

A push/PR triggers linting, unit tests, data-contract checks, security scans and artifact builds; failing checks block merge.

## Detailed Explanation

**Meaning:** Continuous Integration merges small changes frequently and validates them automatically.

**Execution details:** A push/PR triggers linting, unit tests, data-contract checks, security scans and artifact builds; failing checks block merge.

**Production example:** Run pytest and content validation for every FastAPI PR.

**Risk:** Running tests only after merging to main.

## Simple Explanation

Continuous Integration merges small changes frequently and validates them automatically. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Run pytest and content validation for every FastAPI PR. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. A push/PR triggers linting, unit tests, data-contract checks, security scans and artifact builds; failing checks block merge.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

Concept map for **What is CI?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["DevOps & CI/CD for AI/Data<br/>module: DevOps Fundamentals"] --> T(["What is CI?"])
  T --> D["What it is<br/>A push/PR triggers linting, unit<br/>tests, data-contract checks,<br/>security scans and artifact<br/>builds, failing checks block ..."]
  T --> W["Why it matters<br/>Run pytest and content validation<br/>for every FastAPI PR."]
  D --> E["Real example<br/>Run pytest and content validation<br/>for every FastAPI PR."]
  D --> M["Watch out<br/>Running tests only after merging<br/>to main."]
```

## Real-World Example

Run pytest and content validation for every FastAPI PR.

## Common Mistakes

- Running tests only after merging to main.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Running tests only after merging to main.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: What is CI??
> level: Basic | type: Definition

Continuous Integration merges small changes frequently and validates them automatically.

### Q: How does it work?
> level: Intermediate | type: Definition

A push/PR triggers linting, unit tests, data-contract checks, security scans and artifact builds; failing checks block merge.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Run pytest and content validation for every FastAPI PR. **Risk:** Running tests only after merging to main.

## Check Your Understanding

<details>
<summary>What is a key risk for what is ci??</summary>

**Answer:** Running tests only after merging to main.

</details>

## Practice

1. Create CI acceptance gates for a Python data project.
2. Define a test, approval and rollback for this change.

## Summary

- Continuous Integration merges small changes frequently and validates them automatically.
- A push/PR triggers linting, unit tests, data-contract checks, security scans and artifact builds; failing checks block merge.
- **Avoid:** Running tests only after merging to main.
