---
id: c34-t007
title: "Pull requests and code review"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, pull-requests-and-code-review]
objectives:
  - "Explain Pull requests and code review in an interview."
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

**Pull requests and code review**

## Short Interview Definition

Pull requests propose changes for review before merging to protected branches.

## Technical Definition

Reviewers inspect code, tests, security and deployment impact; branch protection requires checks and approvals.

## Detailed Explanation

**Meaning:** Pull requests propose changes for review before merging to protected branches.

**Execution details:** Reviewers inspect code, tests, security and deployment impact; branch protection requires checks and approvals.

**Production example:** Review a new ADF pipeline parameter and test results before merge.

**Risk:** Approving without checking secrets or breaking schema changes.

## Simple Explanation

Pull requests propose changes for review before merging to protected branches. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Review a new ADF pipeline parameter and test results before merge. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Reviewers inspect code, tests, security and deployment impact; branch protection requires checks and approvals.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

This diagram shows how **Pull requests and code review** works, with realistic example values. Follow the arrows and match each box to the explanation above.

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

Review a new ADF pipeline parameter and test results before merge.

## Common Mistakes

- Approving without checking secrets or breaking schema changes.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Approving without checking secrets or breaking schema changes.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Pull requests and code review?
> level: Basic | type: Definition

Pull requests propose changes for review before merging to protected branches.

### Q: How does it work?
> level: Intermediate | type: Definition

Reviewers inspect code, tests, security and deployment impact; branch protection requires checks and approvals.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Review a new ADF pipeline parameter and test results before merge. **Risk:** Approving without checking secrets or breaking schema changes.

## Check Your Understanding

<details>
<summary>What is a key risk for pull requests and code review?</summary>

**Answer:** Approving without checking secrets or breaking schema changes.

</details>

## Practice

1. Create a PR checklist for a data pipeline.
2. Define a test, approval and rollback for this change.

## Summary

- Pull requests propose changes for review before merging to protected branches.
- Reviewers inspect code, tests, security and deployment impact; branch protection requires checks and approvals.
- **Avoid:** Approving without checking secrets or breaking schema changes.
