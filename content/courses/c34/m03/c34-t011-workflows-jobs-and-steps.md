---
id: c34-t011
title: "Workflows, jobs and steps"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, workflows-jobs-and-steps]
objectives:
  - "Explain Workflows, jobs and steps in an interview."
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

**Workflows, jobs and steps**

## Short Interview Definition

GitHub Actions workflow YAML defines events, jobs and ordered steps executed on runners.

## Technical Definition

Workflow in .github/workflows; jobs can depend on needs, use matrices, artifacts and environment permissions.

## Detailed Explanation

**Meaning:** GitHub Actions workflow YAML defines events, jobs and ordered steps executed on runners.

**Execution details:** Workflow in .github/workflows; jobs can depend on needs, use matrices, artifacts and environment permissions.

**Production example:** PR workflow installs dependencies, runs pytest and builds Docker image.

**Risk:** Giving every job write permissions or executing untrusted PR code with secrets.

## Simple Explanation

GitHub Actions workflow YAML defines events, jobs and ordered steps executed on runners. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

PR workflow installs dependencies, runs pytest and builds Docker image. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Workflow in .github/workflows; jobs can depend on needs, use matrices, artifacts and environment permissions.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

Concept map for **Workflows, jobs and steps**: where it sits in the course, what it is, why it matters, a real example and the most common mistake.

```mermaid
flowchart TB
  CTX["DevOps & CI/CD for AI/Data<br/>module: GitHub Actions"] --> T(["Workflows, jobs and steps"])
  T --> D["What it is<br/>Workflow in .github/workflows,<br/>jobs can depend on needs, use<br/>matrices, artifacts and<br/>environment permissions."]
  T --> W["Why it matters<br/>PR workflow installs dependencies,<br/>runs pytest and builds Docker<br/>image."]
  D --> E["Real example<br/>PR workflow installs dependencies,<br/>runs pytest and builds Docker<br/>image."]
  D --> M["Watch out<br/>Giving every job write permissions<br/>or executing untrusted PR code<br/>with secrets."]
```

## Real-World Example

PR workflow installs dependencies, runs pytest and builds Docker image.

## Platform Syntax Reference

```yaml
name: CI
on: [pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: {python-version: "3.12"}
      - run: pip install -r requirements.txt && pytest -q
```

**Reference only:** Adapt workflow permissions, versions, secrets and environment names.

## Common Mistakes

- Giving every job write permissions or executing untrusted PR code with secrets.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Giving every job write permissions or executing untrusted PR code with secrets.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Workflows, jobs and steps?
> level: Basic | type: Definition

GitHub Actions workflow YAML defines events, jobs and ordered steps executed on runners.

### Q: How does it work?
> level: Intermediate | type: Definition

Workflow in .github/workflows; jobs can depend on needs, use matrices, artifacts and environment permissions.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

PR workflow installs dependencies, runs pytest and builds Docker image. **Risk:** Giving every job write permissions or executing untrusted PR code with secrets.

## Check Your Understanding

<details>
<summary>What is a key risk for workflows, jobs and steps?</summary>

**Answer:** Giving every job write permissions or executing untrusted PR code with secrets.

</details>

## Practice

1. Write a two-job test-then-build workflow.
2. Define a test, approval and rollback for this change.

## Summary

- GitHub Actions workflow YAML defines events, jobs and ordered steps executed on runners.
- Workflow in .github/workflows; jobs can depend on needs, use matrices, artifacts and environment permissions.
- **Avoid:** Giving every job write permissions or executing untrusted PR code with secrets.
