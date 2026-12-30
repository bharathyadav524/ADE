---
id: c34-t024
title: "CI/CD for SQL databases"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, ci-cd-for-sql-databases]
objectives:
  - "Explain CI/CD for SQL databases in an interview."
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

**CI/CD for SQL databases**

## Short Interview Definition

SQL database CI/CD versions schema changes and applies tested migrations with rollback/recovery plans.

## Technical Definition

Tools such as DACPAC/SqlPackage, Flyway or Alembic compare/apply changes; expand-contract handles breaking schema evolution.

## Detailed Explanation

**Meaning:** SQL database CI/CD versions schema changes and applies tested migrations with rollback/recovery plans.

**Execution details:** Tools such as DACPAC/SqlPackage, Flyway or Alembic compare/apply changes; expand-contract handles breaking schema evolution.

**Production example:** Add nullable column before code uses it, then backfill and enforce constraints.

**Risk:** Dropping columns before all clients migrate.

## Simple Explanation

SQL database CI/CD versions schema changes and applies tested migrations with rollback/recovery plans. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Add nullable column before code uses it, then backfill and enforce constraints. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Tools such as DACPAC/SqlPackage, Flyway or Alembic compare/apply changes; expand-contract handles breaking schema evolution.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

This diagram shows how **CI/CD for SQL databases** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  PUSH["push / PR"] --> CI["CI: build, lint, unit tests, scan"]
  CI --> ART[("artifact / image")]
  ART --> DEV["deploy dev"] --> TEST["deploy test + integration tests"]
  TEST --> APR{"approval"}
  APR --> PROD["deploy prod"]
```

## Real-World Example

Add nullable column before code uses it, then backfill and enforce constraints.

## Common Mistakes

- Dropping columns before all clients migrate.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Dropping columns before all clients migrate.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: CI/CD for SQL databases?
> level: Basic | type: Definition

SQL database CI/CD versions schema changes and applies tested migrations with rollback/recovery plans.

### Q: How does it work?
> level: Intermediate | type: Definition

Tools such as DACPAC/SqlPackage, Flyway or Alembic compare/apply changes; expand-contract handles breaking schema evolution.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Add nullable column before code uses it, then backfill and enforce constraints. **Risk:** Dropping columns before all clients migrate.

## Check Your Understanding

<details>
<summary>What is a key risk for ci/cd for sql databases?</summary>

**Answer:** Dropping columns before all clients migrate.

</details>

## Practice

1. Design an expand-contract migration for orders.
2. Define a test, approval and rollback for this change.

## Summary

- SQL database CI/CD versions schema changes and applies tested migrations with rollback/recovery plans.
- Tools such as DACPAC/SqlPackage, Flyway or Alembic compare/apply changes; expand-contract handles breaking schema evolution.
- **Avoid:** Dropping columns before all clients migrate.
