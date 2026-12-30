---
id: c34-t008
title: "Merge conflicts"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, merge-conflicts]
objectives:
  - "Explain Merge conflicts in an interview."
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

**Merge conflicts**

## Short Interview Definition

Merge conflicts occur when branches change overlapping code and Git cannot automatically combine them.

## Technical Definition

Git marks conflicting hunks; developer resolves, reruns tests and commits; semantic conflicts may exist even without text conflict.

## Detailed Explanation

**Meaning:** Merge conflicts occur when branches change overlapping code and Git cannot automatically combine them.

**Execution details:** Git marks conflicting hunks; developer resolves, reruns tests and commits; semantic conflicts may exist even without text conflict.

**Production example:** Two engineers edit the same JSON pipeline definition and resolve differences.

**Risk:** Choosing one side blindly and deleting another feature.

## Simple Explanation

Merge conflicts occur when branches change overlapping code and Git cannot automatically combine them. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Two engineers edit the same JSON pipeline definition and resolve differences. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Git marks conflicting hunks; developer resolves, reruns tests and commits; semantic conflicts may exist even without text conflict.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

This diagram shows how **Merge conflicts** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Two engineers edit the same JSON pipeline definition and resolve differences.

## Common Mistakes

- Choosing one side blindly and deleting another feature.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Choosing one side blindly and deleting another feature.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Merge conflicts?
> level: Basic | type: Definition

Merge conflicts occur when branches change overlapping code and Git cannot automatically combine them.

### Q: How does it work?
> level: Intermediate | type: Definition

Git marks conflicting hunks; developer resolves, reruns tests and commits; semantic conflicts may exist even without text conflict.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Two engineers edit the same JSON pipeline definition and resolve differences. **Risk:** Choosing one side blindly and deleting another feature.

## Check Your Understanding

<details>
<summary>What is a key risk for merge conflicts?</summary>

**Answer:** Choosing one side blindly and deleting another feature.

</details>

## Practice

1. Resolve a sample conflict and validate the final JSON.
2. Define a test, approval and rollback for this change.

## Summary

- Merge conflicts occur when branches change overlapping code and Git cannot automatically combine them.
- Git marks conflicting hunks; developer resolves, reruns tests and commits; semantic conflicts may exist even without text conflict.
- **Avoid:** Choosing one side blindly and deleting another feature.
