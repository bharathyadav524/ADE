---
id: c34-t018
title: "Azure Pipelines (YAML)"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, azure-pipelines-yaml]
objectives:
  - "Explain Azure Pipelines (YAML) in an interview."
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

**Azure Pipelines (YAML)**

## Short Interview Definition

Azure Pipelines YAML defines CI/CD stages, jobs, tasks, triggers, variables and artifacts.

## Technical Definition

Pipeline agent executes tasks; templates share logic; service connections authorize deployment to Azure.

## Detailed Explanation

**Meaning:** Azure Pipelines YAML defines CI/CD stages, jobs, tasks, triggers, variables and artifacts.

**Execution details:** Pipeline agent executes tasks; templates share logic; service connections authorize deployment to Azure.

**Production example:** Build and deploy a Python API using a multi-stage azure-pipelines.yml.

**Risk:** Putting environment secrets in YAML source.

## Simple Explanation

Azure Pipelines YAML defines CI/CD stages, jobs, tasks, triggers, variables and artifacts. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Build and deploy a Python API using a multi-stage azure-pipelines.yml. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Pipeline agent executes tasks; templates share logic; service connections authorize deployment to Azure.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

This diagram shows how **Azure Pipelines (YAML)** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  PUSH["push / PR"] --> CI["CI: build, lint, unit tests, scan"]
  CI --> ART[("artifact / image")]
  ART --> DEV["deploy dev"] --> TEST["deploy test + integration tests"]
  TEST --> APR{"approval"}
  APR --> PROD["deploy prod"]
```

## Real-World Example

Build and deploy a Python API using a multi-stage azure-pipelines.yml.

## Platform Syntax Reference

```yaml
trigger: [main]
pool: {vmImage: ubuntu-latest}
stages:
- stage: Build
  jobs:
  - job: Test
    steps:
    - script: python -m pytest -q
```

**Reference only:** Adapt workflow permissions, versions, secrets and environment names.

## Common Mistakes

- Putting environment secrets in YAML source.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Putting environment secrets in YAML source.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Azure Pipelines (YAML)?
> level: Basic | type: Definition

Azure Pipelines YAML defines CI/CD stages, jobs, tasks, triggers, variables and artifacts.

### Q: How does it work?
> level: Intermediate | type: Definition

Pipeline agent executes tasks; templates share logic; service connections authorize deployment to Azure.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Build and deploy a Python API using a multi-stage azure-pipelines.yml. **Risk:** Putting environment secrets in YAML source.

## Check Your Understanding

<details>
<summary>What is a key risk for azure pipelines (yaml)?</summary>

**Answer:** Putting environment secrets in YAML source.

</details>

## Practice

1. Create build and deploy stages with artifact handoff.
2. Define a test, approval and rollback for this change.

## Summary

- Azure Pipelines YAML defines CI/CD stages, jobs, tasks, triggers, variables and artifacts.
- Pipeline agent executes tasks; templates share logic; service connections authorize deployment to Azure.
- **Avoid:** Putting environment secrets in YAML source.
