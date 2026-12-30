---
id: c34-t004
title: "What is CD?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, what-is-cd]
objectives:
  - "Explain What is CD? in an interview."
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

**What is CD?**

## Short Interview Definition

Continuous Delivery keeps changes deployable with approval; Continuous Deployment automatically releases every passing change.

## Technical Definition

A pipeline promotes tested immutable artifacts through environments with approvals or automatic gates, health checks and rollback.

## Detailed Explanation

**Meaning:** Continuous Delivery keeps changes deployable with approval; Continuous Deployment automatically releases every passing change.

**Execution details:** A pipeline promotes tested immutable artifacts through environments with approvals or automatic gates, health checks and rollback.

**Production example:** Release to staging automatically and production after approval.

**Risk:** Rebuilding a different artifact for production than was tested.

## Simple Explanation

Continuous Delivery keeps changes deployable with approval; Continuous Deployment automatically releases every passing change. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Release to staging automatically and production after approval. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. A pipeline promotes tested immutable artifacts through environments with approvals or automatic gates, health checks and rollback.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

Concept map for **What is CD?**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["DevOps & CI/CD for AI/Data<br/>module: DevOps Fundamentals"] --> T(["What is CD?"])
  T --> D["What it is<br/>A pipeline promotes tested<br/>immutable artifacts through<br/>environments with approvals or<br/>automatic gates, health checks ..."]
  T --> W["Why it matters<br/>Release to staging automatically<br/>and production after approval."]
  D --> E["Real example<br/>Release to staging automatically<br/>and production after approval."]
  D --> M["Watch out<br/>Rebuilding a different artifact<br/>for production than was tested."]
```

## Real-World Example

Release to staging automatically and production after approval.

## Common Mistakes

- Rebuilding a different artifact for production than was tested.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Rebuilding a different artifact for production than was tested.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: What is CD??
> level: Basic | type: Definition

Continuous Delivery keeps changes deployable with approval; Continuous Deployment automatically releases every passing change.

### Q: How does it work?
> level: Intermediate | type: Definition

A pipeline promotes tested immutable artifacts through environments with approvals or automatic gates, health checks and rollback.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Release to staging automatically and production after approval. **Risk:** Rebuilding a different artifact for production than was tested.

## Check Your Understanding

<details>
<summary>What is a key risk for what is cd??</summary>

**Answer:** Rebuilding a different artifact for production than was tested.

</details>

## Practice

1. Define artifact promotion and rollback criteria.
2. Define a test, approval and rollback for this change.

## Summary

- Continuous Delivery keeps changes deployable with approval; Continuous Deployment automatically releases every passing change.
- A pipeline promotes tested immutable artifacts through environments with approvals or automatic gates, health checks and rollback.
- **Avoid:** Rebuilding a different artifact for production than was tested.
