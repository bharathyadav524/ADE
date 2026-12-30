---
id: c34-t030
title: "Terraform in pipelines"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, terraform-in-pipelines]
objectives:
  - "Explain Terraform in pipelines in an interview."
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

**Terraform in pipelines**

## Short Interview Definition

Terraform in pipelines plans infrastructure changes and applies reviewed plans using secured remote state.

## Technical Definition

terraform fmt/validate/plan in PR; protected apply with state locking, environment-specific variables and OIDC.

## Detailed Explanation

**Meaning:** Terraform in pipelines plans infrastructure changes and applies reviewed plans using secured remote state.

**Execution details:** terraform fmt/validate/plan in PR; protected apply with state locking, environment-specific variables and OIDC.

**Production example:** Provision Azure VNet and AKS with remote state in Azure Storage.

**Risk:** Leaking tfstate secrets or applying an unreviewed plan.

## Simple Explanation

Terraform in pipelines plans infrastructure changes and applies reviewed plans using secured remote state. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Provision Azure VNet and AKS with remote state in Azure Storage. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. terraform fmt/validate/plan in PR; protected apply with state locking, environment-specific variables and OIDC.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

This diagram shows how **Terraform in pipelines** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  CODE["main.bicep / main.tf in Git"] --> PLAN["what-if / terraform plan"]
  PLAN --> REV["PR review"]
  REV --> APPLY["deploy / apply"]
  APPLY --> AZ["Azure resources"]
  STATE[("state / deployment history")] -.-> APPLY
```

## Real-World Example

Provision Azure VNet and AKS with remote state in Azure Storage.

## Platform Syntax Reference

```bash
terraform fmt -check
terraform validate
terraform plan -out=tfplan
terraform apply tfplan
```

**Reference only:** Adapt workflow permissions, versions, secrets and environment names.

## Common Mistakes

- Leaking tfstate secrets or applying an unreviewed plan.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Leaking tfstate secrets or applying an unreviewed plan.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Terraform in pipelines?
> level: Basic | type: Definition

Terraform in pipelines plans infrastructure changes and applies reviewed plans using secured remote state.

### Q: How does it work?
> level: Intermediate | type: Definition

terraform fmt/validate/plan in PR; protected apply with state locking, environment-specific variables and OIDC.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Provision Azure VNet and AKS with remote state in Azure Storage. **Risk:** Leaking tfstate secrets or applying an unreviewed plan.

## Check Your Understanding

<details>
<summary>What is a key risk for terraform in pipelines?</summary>

**Answer:** Leaking tfstate secrets or applying an unreviewed plan.

</details>

## Practice

1. Design plan artifact, approval and apply workflow.
2. Define a test, approval and rollback for this change.

## Summary

- Terraform in pipelines plans infrastructure changes and applies reviewed plans using secured remote state.
- terraform fmt/validate/plan in PR; protected apply with state locking, environment-specific variables and OIDC.
- **Avoid:** Leaking tfstate secrets or applying an unreviewed plan.
