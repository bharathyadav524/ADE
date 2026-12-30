---
id: c34-t012
title: "Triggers"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, triggers]
objectives:
  - "Explain Triggers in an interview."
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

**Triggers**

## Short Interview Definition

GitHub Actions triggers include push, pull_request, workflow_dispatch, schedule and reusable workflow_call.

## Technical Definition

Event filters restrict branches/paths; manual dispatch can accept inputs; schedule uses cron in UTC.

## Detailed Explanation

**Meaning:** GitHub Actions triggers include push, pull_request, workflow_dispatch, schedule and reusable workflow_call.

**Execution details:** Event filters restrict branches/paths; manual dispatch can accept inputs; schedule uses cron in UTC.

**Production example:** Run tests on PR and deployment only on protected main.

**Risk:** Deploying from every push to any branch.

## Simple Explanation

GitHub Actions triggers include push, pull_request, workflow_dispatch, schedule and reusable workflow_call. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Run tests on PR and deployment only on protected main. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Event filters restrict branches/paths; manual dispatch can accept inputs; schedule uses cron in UTC.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

This diagram shows how **Triggers** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  SRC["Kafka / Event Hubs / files"] --> RS["readStream"] --> TR["transform"] --> WS["writeStream"]
  WS --> SINK[("Delta table")]
  WS --> CP[("checkpoint<br/>offsets + state")]
  T["trigger: every 1 min / availableNow"] -.-> WS
```

## Real-World Example

Run tests on PR and deployment only on protected main.

## Platform Syntax Reference

```yaml
on:
  push:
    branches: [main]
  workflow_dispatch:
```

**Reference only:** Adapt workflow permissions, versions, secrets and environment names.

## Common Mistakes

- Deploying from every push to any branch.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Deploying from every push to any branch.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Triggers?
> level: Basic | type: Definition

GitHub Actions triggers include push, pull_request, workflow_dispatch, schedule and reusable workflow_call.

### Q: How does it work?
> level: Intermediate | type: Definition

Event filters restrict branches/paths; manual dispatch can accept inputs; schedule uses cron in UTC.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Run tests on PR and deployment only on protected main. **Risk:** Deploying from every push to any branch.

## Check Your Understanding

<details>
<summary>What is a key risk for triggers?</summary>

**Answer:** Deploying from every push to any branch.

</details>

## Practice

1. Design separate PR and release triggers.
2. Define a test, approval and rollback for this change.

## Summary

- GitHub Actions triggers include push, pull_request, workflow_dispatch, schedule and reusable workflow_call.
- Event filters restrict branches/paths; manual dispatch can accept inputs; schedule uses cron in UTC.
- **Avoid:** Deploying from every push to any branch.
