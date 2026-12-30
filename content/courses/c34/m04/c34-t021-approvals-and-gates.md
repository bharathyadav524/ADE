---
id: c34-t021
title: "Approvals and gates"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, approvals-and-gates]
objectives:
  - "Explain Approvals and gates in an interview."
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

**Approvals and gates**

## Short Interview Definition

Approvals and gates protect critical deployments by requiring checks before promotion.

## Technical Definition

Environment approvals, branch control, business hours or monitoring checks can block release until criteria pass.

## Detailed Explanation

**Meaning:** Approvals and gates protect critical deployments by requiring checks before promotion.

**Execution details:** Environment approvals, branch control, business hours or monitoring checks can block release until criteria pass.

**Production example:** Release a new model only after quality report and owner approval.

**Risk:** Approval treated as a checkbox without evidence.

## Simple Explanation

Approvals and gates protect critical deployments by requiring checks before promotion. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Release a new model only after quality report and owner approval. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Environment approvals, branch control, business hours or monitoring checks can block release until criteria pass.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

This diagram shows how **Approvals and gates** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  B["build once: image sha256:ab12"] --> D["DEV"] --> T["TEST"] --> S["STAGING"] --> P["PROD"]
  G1["automated tests"] -.-> T
  G2["manual approval"] -.-> P
```

## Real-World Example

Release a new model only after quality report and owner approval.

## Common Mistakes

- Approval treated as a checkbox without evidence.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Approval treated as a checkbox without evidence.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Approvals and gates?
> level: Basic | type: Definition

Approvals and gates protect critical deployments by requiring checks before promotion.

### Q: How does it work?
> level: Intermediate | type: Definition

Environment approvals, branch control, business hours or monitoring checks can block release until criteria pass.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Release a new model only after quality report and owner approval. **Risk:** Approval treated as a checkbox without evidence.

## Check Your Understanding

<details>
<summary>What is a key risk for approvals and gates?</summary>

**Answer:** Approval treated as a checkbox without evidence.

</details>

## Practice

1. Write release gate acceptance criteria.
2. Define a test, approval and rollback for this change.

## Summary

- Approvals and gates protect critical deployments by requiring checks before promotion.
- Environment approvals, branch control, business hours or monitoring checks can block release until criteria pass.
- **Avoid:** Approval treated as a checkbox without evidence.
