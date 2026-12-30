---
id: c34-t006
title: "Branching strategies"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, branching-strategies]
objectives:
  - "Explain Branching strategies in an interview."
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

**Branching strategies**

## Short Interview Definition

Branching strategies organize parallel development; trunk-based uses short-lived branches, while GitFlow has long-lived release branches.

## Technical Definition

Developers branch from main, submit PRs, merge after checks and tag releases; branch lifetime affects merge conflicts.

## Detailed Explanation

**Meaning:** Branching strategies organize parallel development; trunk-based uses short-lived branches, while GitFlow has long-lived release branches.

**Execution details:** Developers branch from main, submit PRs, merge after checks and tag releases; branch lifetime affects merge conflicts.

**Production example:** Use short-lived feature branches for frequent portal lesson updates.

**Risk:** Long-lived branches drifting from main and causing complex conflicts.

## Simple Explanation

Branching strategies organize parallel development; trunk-based uses short-lived branches, while GitFlow has long-lived release branches. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Use short-lived feature branches for frequent portal lesson updates. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Developers branch from main, submit PRs, merge after checks and tag releases; branch lifetime affects merge conflicts.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

This diagram shows how **Branching strategies** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Use short-lived feature branches for frequent portal lesson updates.

## Common Mistakes

- Long-lived branches drifting from main and causing complex conflicts.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Long-lived branches drifting from main and causing complex conflicts.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Branching strategies?
> level: Basic | type: Definition

Branching strategies organize parallel development; trunk-based uses short-lived branches, while GitFlow has long-lived release branches.

### Q: How does it work?
> level: Intermediate | type: Definition

Developers branch from main, submit PRs, merge after checks and tag releases; branch lifetime affects merge conflicts.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Use short-lived feature branches for frequent portal lesson updates. **Risk:** Long-lived branches drifting from main and causing complex conflicts.

## Check Your Understanding

<details>
<summary>What is a key risk for branching strategies?</summary>

**Answer:** Long-lived branches drifting from main and causing complex conflicts.

</details>

## Practice

1. Choose strategy for a five-person data engineering team.
2. Define a test, approval and rollback for this change.

## Summary

- Branching strategies organize parallel development; trunk-based uses short-lived branches, while GitFlow has long-lived release branches.
- Developers branch from main, submit PRs, merge after checks and tag releases; branch lifetime affects merge conflicts.
- **Avoid:** Long-lived branches drifting from main and causing complex conflicts.
