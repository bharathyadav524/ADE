---
id: c34-t001
title: "What is DevOps?"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, what-is-devops]
objectives:
  - "Explain What is DevOps? in an interview."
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

**What is DevOps?**

## Short Interview Definition

DevOps is a culture and engineering practice combining development, operations, automation and feedback to deliver reliable software frequently.

## Technical Definition

Teams version code/config, automate tests/deployments, monitor production and use incidents to improve delivery.

## Detailed Explanation

**Meaning:** DevOps is a culture and engineering practice combining development, operations, automation and feedback to deliver reliable software frequently.

**Execution details:** Teams version code/config, automate tests/deployments, monitor production and use incidents to improve delivery.

**Production example:** A data team deploys a pipeline change with tests, approval and rollback rather than manually editing production.

**Risk:** Treating DevOps as only a CI tool or one person's job.

## Simple Explanation

DevOps is a culture and engineering practice combining development, operations, automation and feedback to deliver reliable software frequently. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

A data team deploys a pipeline change with tests, approval and rollback rather than manually editing production. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Teams version code/config, automate tests/deployments, monitor production and use incidents to improve delivery.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

This diagram shows how **What is DevOps?** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  PL["plan"] --> CO["code"] --> BU["build"] --> TE["test"] --> RE["release"] --> DE["deploy"] --> OP["operate"] --> MO["monitor"]
  MO -->|"feedback"| PL
```

## Real-World Example

A data team deploys a pipeline change with tests, approval and rollback rather than manually editing production.

## Common Mistakes

- Treating DevOps as only a CI tool or one person's job.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Treating DevOps as only a CI tool or one person's job.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: What is DevOps??
> level: Basic | type: Definition

DevOps is a culture and engineering practice combining development, operations, automation and feedback to deliver reliable software frequently.

### Q: How does it work?
> level: Intermediate | type: Definition

Teams version code/config, automate tests/deployments, monitor production and use incidents to improve delivery.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

A data team deploys a pipeline change with tests, approval and rollback rather than manually editing production. **Risk:** Treating DevOps as only a CI tool or one person's job.

## Check Your Understanding

<details>
<summary>What is a key risk for what is devops??</summary>

**Answer:** Treating DevOps as only a CI tool or one person's job.

</details>

## Practice

1. Map owners, deployment steps, telemetry and rollback for one project.
2. Define a test, approval and rollback for this change.

## Summary

- DevOps is a culture and engineering practice combining development, operations, automation and feedback to deliver reliable software frequently.
- Teams version code/config, automate tests/deployments, monitor production and use incidents to improve delivery.
- **Avoid:** Treating DevOps as only a CI tool or one person's job.
