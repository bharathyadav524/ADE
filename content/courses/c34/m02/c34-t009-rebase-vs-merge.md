---
id: c34-t009
title: "Rebase vs merge"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, rebase-vs-merge]
objectives:
  - "Explain Rebase vs merge in an interview."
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

**Rebase vs merge**

## Short Interview Definition

Merge preserves branch history with a merge commit; rebase reapplies commits onto a new base for linear history.

## Technical Definition

Rebase rewrites commit IDs; avoid rebasing shared branches without coordination; both require testing after conflict resolution.

## Detailed Explanation

**Meaning:** Merge preserves branch history with a merge commit; rebase reapplies commits onto a new base for linear history.

**Execution details:** Rebase rewrites commit IDs; avoid rebasing shared branches without coordination; both require testing after conflict resolution.

**Production example:** Rebase a local feature branch onto main before PR.

**Risk:** Force-pushing rewritten history over teammates' commits.

## Simple Explanation

Merge preserves branch history with a merge commit; rebase reapplies commits onto a new base for linear history. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Rebase a local feature branch onto main before PR. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Rebase rewrites commit IDs; avoid rebasing shared branches without coordination; both require testing after conflict resolution.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

This diagram shows how **Rebase vs merge** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
gitGraph
  commit id: "main"
  branch feature/login
  commit id: "add form"
  commit id: "tests"
  checkout main
  commit id: "hotfix"
  checkout feature/login
  merge main id: "sync main"
  checkout main
  merge feature/login id: "PR approved"
```

## Real-World Example

Rebase a local feature branch onto main before PR.

## Common Mistakes

- Force-pushing rewritten history over teammates' commits.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Force-pushing rewritten history over teammates' commits.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Rebase vs merge?
> level: Basic | type: Definition

Merge preserves branch history with a merge commit; rebase reapplies commits onto a new base for linear history.

### Q: How does it work?
> level: Intermediate | type: Definition

Rebase rewrites commit IDs; avoid rebasing shared branches without coordination; both require testing after conflict resolution.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Rebase a local feature branch onto main before PR. **Risk:** Force-pushing rewritten history over teammates' commits.

## Check Your Understanding

<details>
<summary>What is a key risk for rebase vs merge?</summary>

**Answer:** Force-pushing rewritten history over teammates' commits.

</details>

## Practice

1. Compare history graphs and decide when to merge.
2. Define a test, approval and rollback for this change.

## Summary

- Merge preserves branch history with a merge commit; rebase reapplies commits onto a new base for linear history.
- Rebase rewrites commit IDs; avoid rebasing shared branches without coordination; both require testing after conflict resolution.
- **Avoid:** Force-pushing rewritten history over teammates' commits.
