---
id: c34-t002
title: "DevOps lifecycle"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, devops-lifecycle]
objectives:
  - "Explain DevOps lifecycle in an interview."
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

**DevOps lifecycle**

## Short Interview Definition

The DevOps lifecycle includes plan, code, build, test, release, deploy, operate and monitor, with feedback loops.

## Technical Definition

Each phase produces evidence/artifacts that feed the next; monitoring and incidents inform backlog and tests.

## Detailed Explanation

**Meaning:** The DevOps lifecycle includes plan, code, build, test, release, deploy, operate and monitor, with feedback loops.

**Execution details:** Each phase produces evidence/artifacts that feed the next; monitoring and incidents inform backlog and tests.

**Production example:** A failed nightly data job becomes a regression test and a corrected release.

**Risk:** No feedback from production failures to development.

## Simple Explanation

The DevOps lifecycle includes plan, code, build, test, release, deploy, operate and monitor, with feedback loops. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

A failed nightly data job becomes a regression test and a corrected release. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Each phase produces evidence/artifacts that feed the next; monitoring and incidents inform backlog and tests.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

This diagram shows how **DevOps lifecycle** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  PL["plan"] --> CO["code"] --> BU["build"] --> TE["test"] --> RE["release"] --> DE["deploy"] --> OP["operate"] --> MO["monitor"]
  MO -->|"feedback"| PL
```

## Real-World Example

A failed nightly data job becomes a regression test and a corrected release.

## Common Mistakes

- No feedback from production failures to development.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** No feedback from production failures to development.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: DevOps lifecycle?
> level: Basic | type: Definition

The DevOps lifecycle includes plan, code, build, test, release, deploy, operate and monitor, with feedback loops.

### Q: How does it work?
> level: Intermediate | type: Definition

Each phase produces evidence/artifacts that feed the next; monitoring and incidents inform backlog and tests.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

A failed nightly data job becomes a regression test and a corrected release. **Risk:** No feedback from production failures to development.

## Check Your Understanding

<details>
<summary>What is a key risk for devops lifecycle?</summary>

**Answer:** No feedback from production failures to development.

</details>

## Practice

1. Draw lifecycle for a Databricks pipeline release.
2. Define a test, approval and rollback for this change.

## Summary

- The DevOps lifecycle includes plan, code, build, test, release, deploy, operate and monitor, with feedback loops.
- Each phase produces evidence/artifacts that feed the next; monitoring and incidents inform backlog and tests.
- **Avoid:** No feedback from production failures to development.
