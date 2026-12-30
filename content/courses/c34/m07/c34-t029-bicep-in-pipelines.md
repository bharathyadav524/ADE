---
id: c34-t029
title: "Bicep in pipelines"
status: review
sample: false
difficulty: Intermediate
version: 0.9.0
updated: 2026-12-30
tags: [devops, cicd, bicep-in-pipelines]
objectives:
  - "Explain Bicep in pipelines in an interview."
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

**Bicep in pipelines**

## Short Interview Definition

Bicep in pipelines automates Azure infrastructure deployment from declarative files.

## Technical Definition

Validate/what-if in PR, deploy via federated identity, use modules and environment parameter files.

## Detailed Explanation

**Meaning:** Bicep in pipelines automates Azure infrastructure deployment from declarative files.

**Execution details:** Validate/what-if in PR, deploy via federated identity, use modules and environment parameter files.

**Production example:** Provision Key Vault, Storage and Container Apps for an AI API.

**Risk:** Applying production changes without preview or approval.

## Simple Explanation

Bicep in pipelines automates Azure infrastructure deployment from declarative files. The goal is to turn a manual, error-prone change into a repeatable, reviewable process.

## Why It Matters

Provision Key Vault, Storage and Container Apps for an AI API. Repeatability and evidence are critical for reliable AI and data systems.

## How It Works Internally

1. Version the source, configuration and required artifacts.
2. Validate/what-if in PR, deploy via federated identity, use modules and environment parameter files.
3. Enforce automated quality and security gates before promotion.
4. Observe deployed behavior and retain rollback capability.

## Visual Explanation

This diagram shows how **Bicep in pipelines** works, with realistic example values. Follow the arrows and match each box to the explanation above.

```mermaid
flowchart LR
  CODE["main.bicep / main.tf in Git"] --> PLAN["what-if / terraform plan"]
  PLAN --> REV["PR review"]
  REV --> APPLY["deploy / apply"]
  APPLY --> AZ["Azure resources"]
  STATE[("state / deployment history")] -.-> APPLY
```

## Real-World Example

Provision Key Vault, Storage and Container Apps for an AI API.

## Platform Syntax Reference

```bash
az bicep build --file main.bicep
az deployment group what-if --resource-group rg-ai-test --template-file main.bicep
```

**Reference only:** Adapt workflow permissions, versions, secrets and environment names.

## Common Mistakes

- Applying production changes without preview or approval.
- Releasing untested artifacts or omitting rollback and audit evidence.

## Troubleshooting

**Specific issue:** Applying production changes without preview or approval.

Inspect commit SHA, workflow logs, permissions, artifact digest, deployment target, test output and environment configuration. Compare what was built with what actually runs in production.

## Interview Questions

### Q: Bicep in pipelines?
> level: Basic | type: Definition

Bicep in pipelines automates Azure infrastructure deployment from declarative files.

### Q: How does it work?
> level: Intermediate | type: Definition

Validate/what-if in PR, deploy via federated identity, use modules and environment parameter files.

### Q: Explain a production scenario and risk.
> level: Advanced | type: Scenario-based

Provision Key Vault, Storage and Container Apps for an AI API. **Risk:** Applying production changes without preview or approval.

## Check Your Understanding

<details>
<summary>What is a key risk for bicep in pipelines?</summary>

**Answer:** Applying production changes without preview or approval.

</details>

## Practice

1. Add bicep build/what-if and deployment steps.
2. Define a test, approval and rollback for this change.

## Summary

- Bicep in pipelines automates Azure infrastructure deployment from declarative files.
- Validate/what-if in PR, deploy via federated identity, use modules and environment parameter files.
- **Avoid:** Applying production changes without preview or approval.
